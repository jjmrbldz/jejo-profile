---
title: "Code first, Claude second: checking brand images for about 1.5 cents each"
description: How I check every uploaded post image against a brand's rules with code and Claude vision, under a spending limit that cannot be passed.
date: 2026-12-04
tags: [Claude API, Vision, Structured outputs, Cost control, TypeScript]
highlight: About $15 per 1,000 uploads
status: published
---

Image Optimiser is a studio I built at DAO Labs. Community members use it to make on-brand post images for a consumer brand. It will not export an image until the image passes the brand's rules.

Uploads are the hard part. Most members make images with AI tools, and those tools often draw the brand's logo almost right. The brand's rule is that an AI-made image may show the logo, but only when the logo is correct.

So every upload is checked by code and by Claude vision before it can be exported. The check has been live in production since October 2026 and now serves two community hubs. At the median it costs about 1.5 cents an image.

{{diagram:upload-check | How one upload is checked. Code runs first and decides last. Claude only reports what it sees. Exits marked $0 cost nothing.}}

## Code goes first

The cheapest model call is the one you never make. Before Claude sees anything, code measures the file.

- The browser and then the service check the type, the file size and the pixel size.
- A worker measures brightness, contrast, sharpness, colour cast and blockiness, and computes perceptual hashes.

An image that code turns away never reaches the model. A blurred, black or pixelated upload is rejected right there, with a sentence that says what to do. That costs nothing.

The same file uploaded again costs nothing either. Every model answer is stored on the upload. Its key is the file's SHA-256, the prompt version, the brand kit version and the model. When all four match, the stored answer is reused.

A near-duplicate of another member's picture or a library photo gets a warning, not a rejection.

## Two looks at the image

The first look sends Claude a 1280 px copy of the whole image, with official marks as references. Claude lists every mark it finds: a rough box, where it sits, the lettering as read, and whether it matches.

Code then measures each logo laid over the image against the official files: proportions, colour and shape. The model's box is only a hint. In early tests it was off by 24 px on average, and by up to 87 px.

The second pass is a close look. Code cuts each small, doubtful or unknown mark out of the sharper working copy and enlarges it up to five times. Claude judges each close-up against the references. Here the marks that matter get a careful read: the logo and the year line under the brand name.

Why two passes? In my tests, up to one reading in five of a small mark had a wrong letter. The enlarged reading is the one that counts.

One prompt lesson: put each label before its image. With the label after it, the model attached the label to the next image and described the wrong picture.

## The model reports, code decides

Claude answers through structured outputs, with a Zod schema for each look. The schema holds observations only: boxes, text as read, a match of yes, no or unsure, and differences such as "stretched".

I parse the answer myself with `safeParse`. The SDK's parse helper throws on an answer that does not fit, and the token counts of a paid call went with the exception. My cost records showed that call as free.

The verdict comes from pure functions in a shared core package. They never call a model. A simplified rule for one mark:

```ts
type Match = "yes" | "no" | "unsure"
type Step = "correct" | "incorrect" | "unsure" | "needs-close-look"
interface Mark {
  overlay: boolean
  heightPx: number
  firstLook: Match
  measured?: "pass" | "fail"
  closeLook?: Match
}

const fromMatch: Record<Match, Step> = { yes: "correct", no: "incorrect", unsure: "unsure" }

function judgeMark(mark: Mark): Step {
  if (mark.closeLook) return fromMatch[mark.closeLook]
  if (mark.overlay && mark.measured === "fail") return "incorrect"
  if (mark.overlay && mark.measured === "pass" && mark.firstLook === "yes") return "correct"
  if (mark.firstLook === "unsure" || mark.heightPx < 150) return "needs-close-look"
  return fromMatch[mark.firstLook]
}
```

A status like `needs-close-look` names the next call. The worker makes it and runs the function again with the answer.

A verdict is never the model's word alone. Two findings show why.

- Claude's words on picture quality never decide a verdict. In testing it called normal sunset photos "dark" and a pixelated photo "blurred".
- Brand rules live in code. When the prompt told the close look that a mark without its year line is not the brand's, it turned strict on a genuine small logo. Now the prompt asks what is there, and code applies the rule.

Safety fails closed. A check that cannot run leaves the image "not checked", and the member tries again. An image Claude declines to judge goes to the brand team.

## Reserve, reuse, replay

**Reserve.** Every call is reserved against an approved budget before it is made. The service works out the most the call can cost and writes it as a row under a database lock, only when the limit still holds. After the call, the real cost from the token counts replaces it.

```ts
async function reserve(db: Db, hubId: string, mostUsd: number, limitUsd: number) {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('model-budget'))`)
    const committed = await committedUsd(tx, hubId) // spent plus still reserved
    if (committed + mostUsd > limitUsd) return null // no call is made
    const [row] = await tx
      .insert(modelCall)
      .values({ hubId, status: "reserved", reservedUsd: mostUsd })
      .returning({ id: modelCall.id })
    return row.id
  })
}
```

Rows of model calls are never deleted, because the limit is counted from them. A call whose process died counts at its full reserved amount. So parallel calls cannot pass the limit. During the build, $10 was approved for the upload checks. Development has used $4.83 of it.

**Reuse.** Each prompt carries a version, and the version is part of the answer key. Stored answers of an old version are not reused. The close look has its own version, so changing it does not pay for the first look again.

**Replay.** A recorded-answer mode replays stored model answers, keyed by the file's checksum. The tests run in that mode and spend nothing. Answers are recorded only for pictures the tests draw themselves.

## What 52 labelled images showed

I calibrated the check on 52 labelled images: 42 built for the purpose, 4 genuine photos among them, and 10 real AI-made images from community members.

The first run judged 51 of 52 as labelled. The miss was an AI-drawn image whose brand name lacked its year line. The close look said it matched a genuine print. So I added a rule: the name never stands without its year line. The close look now first says in words what is beneath the name, then whether the line is present, absent or hidden. Only "absent" fails a mark. "Hidden" never does, because genuine photos often hide the line. The next run matched all 52 labels.

I have to be honest about that number. I tuned the rules on the same 52 images. That makes it calibration, not a held-out test. It shows the rules agree with my labels, not an error rate on new uploads. There is a known gap. Each real AI-made image was caught because at least one of its marks was visibly garbled. An image with a single, well-drawn imitation passes.

In that run, the model checked 49 images fresh:

- Cost: about 1.5 cents per image at the median, 3.9 cents at the 95th percentile and 4.3 cents at most. That is about $15 per 1,000 uploads.
- Time: about 18 seconds from upload to verdict at the median, and about 34 seconds at the 95th percentile.

Most of the cost is output. An answer of 1,100 to 1,500 tokens costs 1.1 to 1.5 cents at $10 per million on Claude Sonnet 5. The fixed 4,771 tokens of rubric, brand kit, schema and reference logo are cached. The image plus the instructions cost under half a cent.

## What I'd do next

Three ideas, none measured yet:

- Shorter answers: ask for the description and keywords only when they are used.
- A cheaper model for the first look, such as Claude Haiku 4.5 at half the price.
- Smaller images, though small marks get harder to read.

First, though, I want a held-out set of real uploads. Without it I cannot tell whether a change helps or only fits the 52 images I know.

Read the full case study: [Image Optimiser, an AI-checked brand image studio](https://jejo.stackhaven.tech/work/ai-brand-image-studio).
