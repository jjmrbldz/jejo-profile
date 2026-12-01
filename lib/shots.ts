import type { StaticImageData } from "next/image";
import studioDesktop from "@/assets/work/ai-brand-image-studio/studio-desktop.webp";
import studioPhone from "@/assets/work/ai-brand-image-studio/studio-phone.webp";
import studioReport from "@/assets/work/ai-brand-image-studio/studio-report.webp";
import careHome from "@/assets/work/in-home-care-platform/care-home.webp";
import careProfile from "@/assets/work/in-home-care-platform/care-profile.webp";
import platformJackpot from "@/assets/work/real-money-gaming-platform/platform-jackpot-admin.webp";
import platformHome from "@/assets/work/real-money-gaming-platform/platform-player-home.webp";
import platformSlot from "@/assets/work/real-money-gaming-platform/platform-slot-phone.webp";
import aesNewPost from "@/assets/work/alter-ego-studio/aes-new-post.webp";
import aesOverview from "@/assets/work/alter-ego-studio/aes-overview.webp";
import aesUsage from "@/assets/work/alter-ego-studio/aes-usage.webp";
import assistantConversation from "@/assets/work/streaming-ai-assistant/assistant-conversation.webp";
import assistantUsageKo from "@/assets/work/streaming-ai-assistant/assistant-usage-ko.webp";

/**
 * Screenshots for the case studies. Taken on test and staging servers with test data.
 * The client's logo and name are blurred in the image studio screens.
 * Statically imported, so Next.js knows each size and makes a blur placeholder.
 */
export type Shot = {
  image: StaticImageData;
  alt: string;
  caption: string;
  device: "desktop" | "phone";
};

export const shots: Record<string, Shot[]> = {
  "ai-brand-image-studio": [
    {
      image: studioDesktop,
      device: "desktop",
      alt: "The image studio: the brand's photo library on the left, the post preview in the middle, fit, alt text and compliance checks on the right",
      caption:
        "The studio. A photo picked from the library is named, described and tagged from what Claude sees, and the compliance gate runs on every change.",
    },
    {
      image: studioReport,
      device: "desktop",
      alt: "The image report: images started, handed in and rewarded, and a week-by-week table of where people stop",
      caption: "The brand team's image report, with the funnel from first edit to a verified post. Test data.",
    },
    {
      image: studioPhone,
      device: "phone",
      alt: "The studio on a phone: the photo preview, the Photo, Edit and Post steps, and the logo and callout controls",
      caption: "The same studio on a phone, as a three-step flow.",
    },
  ],
  "alter-ego-studio": [
    {
      image: aesOverview,
      device: "desktop",
      alt: "An alter ego's overview page with the Look, Mind, Create, Clips, Drafts and Posts tabs, and a prompt to continue an unfinished design",
      caption: "An alter ego's home: look, mind, pictures, clips, drafts and posts, one tab each. Test persona.",
    },
    {
      image: aesUsage,
      device: "desktop",
      alt: "The usage page: monthly allowances, setup images used, and a log of every engine call and who paid for it",
      caption:
        "Usage shows the month's allowance, the setup images used and every engine call with who paid for it. Stub engines, so nothing was spent.",
    },
    {
      image: aesNewPost,
      device: "phone",
      alt: "The new post screen on a phone: choose X or LinkedIn, write the words, add pictures, mark it ready now or schedule it",
      caption: "A new post on a phone. An invented character's posts always say they are an AI character run by that person.",
    },
  ],
  "streaming-ai-assistant": [
    {
      image: assistantConversation,
      device: "desktop",
      alt: "The admin conversation log: a player asks why their USDT has not arrived, the assistant answers after a tool call that looked up the player's transactions, with token counts and cost",
      caption:
        "The operator's view of one conversation, with seeded demo data. The grey line is the tool call the answer came from, with cached tokens and the cost of that answer.",
    },
    {
      image: assistantUsageKo,
      device: "phone",
      alt: "The assistant usage page in Korean on a phone: conversations, tokens in, cached and out, and estimated cost today and over seven days",
      caption: "Usage and cost for today and the last seven days, in Korean on a phone.",
    },
  ],
  "real-money-gaming-platform": [
    {
      image: platformHome,
      device: "desktop",
      alt: "The player site home page: featured games, the Neon Jackpot card with the live pool, provider tiles and popular games",
      caption: "The player site, with the live jackpot pool on the home page.",
    },
    {
      image: platformJackpot,
      device: "desktop",
      alt: "The back office jackpot overview: rates in force, tickets by status, and one pool per currency",
      caption: "The back office: jackpot rates, tickets and one pool per currency, with help text on every panel.",
    },
    {
      image: platformSlot,
      device: "phone",
      alt: "The Neon Slot jackpot game on a phone, showing the pool in USDT and a spin button",
      caption: "The jackpot slot, a canvas game with server-rolled spins, shown in its demo preview.",
    },
  ],
  "in-home-care-platform": [
    {
      image: careHome,
      device: "phone",
      alt: "The client app home screen: a banner and the list of caregivers with ratings and hourly rates",
      caption: "Clients browse caregivers with ratings and rates.",
    },
    {
      image: careProfile,
      device: "phone",
      alt: "A caregiver profile in the client app with reviews and a Request Care Plan button",
      caption: "A caregiver's profile, reviews and the care request.",
    },
  ],
};

/** The screenshot shown on the home page card. */
export function coverShot(slug: string) {
  const list = shots[slug];
  return list?.find((shot) => shot.device === "desktop") ?? list?.[0];
}
