/**
 * Single source of truth for the site, the case-study pages, the CV and resume
 * routes, the structured data, the sitemap and llms.txt.
 * Change a fact here and every surface follows.
 */

export const SITE_URL = "https://jejo.stackhaven.tech";

/** Date of the last content change. Feeds the sitemap and the structured data. */
export const LAST_UPDATED = "2026-12-01";

export const person = {
  name: "Jejomar Baldoza",
  shortName: "Jejo Baldoza",
  nickname: "Jejo",
  title: "Full-Stack AI Engineer",
  location: "Taguig City, Philippines",
  locationShort: "Philippines · Remote",
  email: "jejo.baldoza@gmail.com",
  github: "https://github.com/jjmrbldz",
  githubHandle: "jjmrbldz",
  linkedin: "https://www.linkedin.com/in/jjmrbldz/",
  team: "https://www.stackhaven.tech/",
  cvPdf: "/Jejomar_Baldoza_CV_2026.pdf",
  resumePdf: "/Jejomar_Baldoza_Resume_2026.pdf",
  /** One sentence. Used under the name on the home page. */
  lede: "I build LLM-powered products end to end: interface, API, data and deploys. I ship them with an agentic engineering workflow where written specs, typed contracts, tests and CI keep the agents honest.",
  /** Used for the meta description. Keep near 155 characters. */
  metaDescription:
    "Jejomar Baldoza is a full-stack AI engineer in the Philippines building LLM-powered web and mobile products with Next.js, TypeScript, NestJS and Claude Code.",
  /** Used on the CV and in structured data. */
  summary:
    "Full-stack AI engineer with 6+ years building production web and mobile applications in TypeScript (React, Next.js, React Native, NestJS, PostgreSQL). I design and ship LLM features such as vision checks, structured-output pipelines and tool-calling assistants, with spend controls and measured accuracy. I deliver with an agentic engineering workflow built on Claude Code: written specs, parallel agent sessions, typed contracts, and tests and CI as the gate.",
  availability: "For questions about my work, or a project through StackHaven, email me.",
} as const;

export const keywords = [
  "Jejomar Baldoza",
  "Jejo Baldoza",
  "Full-Stack AI Engineer",
  "AI Engineer Philippines",
  "Applied AI Engineer",
  "AI Product Engineer",
  "LLM integration",
  "Agentic engineering",
  "Claude Code",
  "Next.js developer",
  "React developer",
  "React Native developer",
  "NestJS developer",
  "TypeScript",
  "Remote developer Philippines",
];

export type Fact = { value: string; label: string };

export const facts: Fact[] = [
  { value: "6+ yrs", label: "building production web and mobile apps" },
  { value: "52 / 52", label: "labelled calibration images judged correctly by the AI check I built" },
  { value: "1.5¢", label: "median model cost per image check, held by a budget ledger" },
  { value: "5 apps", label: "in a real-money platform I built as the only engineer" },
];

export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "Spec before code",
    body: "Every project carries its context files, written plans and a decision log. Agents and people read the same source, so a session starts from what was decided and not from a guess.",
  },
  {
    title: "Code measures, the model observes",
    body: "Deterministic code gathers the numbers and makes the decision. The model returns structured observations that are validated against a schema. A verdict is never the model's word alone.",
  },
  {
    title: "Model spend has a ceiling",
    body: "Paid model calls are reserved against an approved limit before they are made. Prompts are versioned, answers are cached, scheduled work runs at batch pricing, and tests replay recorded answers at zero cost.",
  },
  {
    title: "Verification is the job",
    body: "Agents write most of the code. I own the architecture, the review and the result: strict types, unit and end-to-end tests, smoke scripts against a live server, and CI that blocks the merge.",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  /** Short label of who it was built for. */
  context: string;
  period: string;
  role: string;
  kind: "AI product" | "Platform" | "Product";
  status: string;
  tagline: string;
  problem: string;
  metrics: Fact[];
  built: string[];
  ai?: string[];
  decisions: { title: string; body: string }[];
  outcome: string;
  stack: string[];
  links?: { label: string; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-brand-image-studio",
    title: "Image Optimiser: an AI-checked brand image studio",
    context: "DAO Labs product",
    period: "2026",
    role: "Sole engineer: architecture, build and launch",
    kind: "AI product",
    status: "Live in production since October 2026, on two hubs",
    tagline:
      "A studio where community members make on-brand post images. Every upload is checked by code and by Claude vision before it can be exported.",
    problem:
      "DAO Labs runs community hubs where brands reward people for posting about them. The first brand on Image Optimiser needed every image to follow its brand kit, and needed to turn away off-brand or AI-made uploads with a wrong logo without a person reviewing each file.",
    metrics: [
      { value: "52 / 52", label: "labelled calibration images judged as labelled" },
      { value: "1.5¢", label: "median model cost per checked image" },
      { value: "18 s", label: "median time from upload to verdict" },
      { value: "v1.14", label: "shipped within a month of launch" },
    ],
    built: [
      "A pnpm monorepo: a NestJS service on Fastify, a Next.js 16 studio on Vercel, and shared packages for Zod contracts and pure layout and gate logic.",
      "Server-side rendering of stills, GIF loops and MP4 clips with sharp and ffmpeg. The service is the only renderer, so a preview and an export always match.",
      "Background removal with a local ONNX model in its own process, so no photo leaves the service.",
      "An upload pipeline on BullMQ and Redis with Drizzle on PostgreSQL and S3-compatible storage.",
      "Post tracking for the brand team: verification that the posted picture is the exported one, engagement numbers, and a report that compares which image choices performed better.",
      "One service for every hub, each with its own brand kit, bucket and studio deployment.",
      "A public API for outside companies, with an OpenAPI document and a company console for keys, usage and limits.",
    ],
    ai: [
      "Two-pass vision check with Claude. A first look reads the whole image. A close look then reads enlarged crops of the marks that matter, such as the logo and its year line.",
      "Structured outputs validated with Zod. The model reports what it sees and code turns that into a verdict.",
      "Code measures first. An image that code turns away, such as a blurred one, never reaches the model, and the same file uploaded again reuses its stored answers, so neither costs anything.",
      "Every check is reserved against an approved budget before it is made. The ledger rows are never deleted, so the limit cannot be passed.",
      "Prompts carry a version. Answers are stored per version and reused when the same file comes back.",
      "A recorded-answer mode replays stored model answers, so unit and end-to-end tests spend nothing.",
    ],
    decisions: [
      {
        title: "The model's answer is an observation",
        body: "Upload and logo verdicts live in pure functions that take measurements and model observations as input. That made accuracy testable: the labelled set runs against the same functions that run in production.",
      },
      {
        title: "A scene stores choices, never coordinates",
        body: "Positions and sizes come from the brand kit. The same gate runs in the studio on every change and again in the service at export, and only the second run counts.",
      },
      {
        title: "Spend is a table, not a setting",
        body: "The budget is counted from the rows of every model call. A setting names the ceiling and the code refuses a call that would pass it.",
      },
    ],
    outcome:
      "The studio went live in October 2026, reached version 1.14 within a month, and has served a second hub since November. After one rule fix found in manual testing, the check judged all 52 labelled calibration images as labelled, the set its rules were tuned on, at about $15 per 1,000 uploads.",
    stack: [
      "TypeScript",
      "NestJS",
      "Fastify",
      "Next.js 16",
      "Claude API",
      "Zod",
      "Drizzle ORM",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "sharp",
      "ffmpeg",
      "ONNX Runtime",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    links: [
      {
        label: "How the upload check works, in detail",
        href: "/writing/claude-vision-brand-image-checks",
      },
    ],
  },
  {
    slug: "alter-ego-studio",
    title: "Alter Ego Studio: AI personas with guardrails",
    context: "DAO Labs product",
    period: "2026",
    role: "Sole engineer",
    kind: "AI product",
    status: "On staging with testers since November 2026",
    tagline:
      "A studio where a person designs an AI alter ego, from their own face or as an invented character, and the studio gets its posts ready. On X the person always presses Post.",
    problem:
      "DAO Labs wanted its community to post more often without handing their accounts to a bot. The product had to make faces, pictures and clips with paid models, keep every likeness consented and safe, and make overspending impossible while it was built and tested.",
    metrics: [
      { value: "< 2 wks", label: "from the first commit to testers on staging" },
      { value: "1,000+", label: "unit tests, plus about 180 integration tests" },
      { value: "6", label: "conditions that must all hold before a paid model is called" },
      { value: "$0", label: "stub engine for every capability, so local runs and tests never spend" },
    ],
    built: [
      "A pnpm and Turborepo monorepo: a Next.js 16 app with a Hono API, a pg-boss job worker, and packages for domain rules, data, model engines, infrastructure and UI. CI checks the boundaries between them.",
      "Drizzle on PostgreSQL 18, Zod at every boundary, and strict TypeScript with Biome and oxlint.",
      "A persona designer that starts from the person's own face or an invented character, then builds a reference sheet of eight views, posts for X and LinkedIn, and short clips.",
      "A Mind step that learns the persona's voice from the person's Grok files and a short interview.",
      "An admin console for engines, allowances, budgets, reviews, jobs, audit and the screening thresholds.",
      "Unit and integration tests with Vitest, end-to-end tests with Playwright and axe, and Lighthouse CI.",
    ],
    ai: [
      "An engine registry with a $0 deterministic stub for every capability and live adapters: Claude for writing, fal.ai models such as Seedream for pictures and clips, and Amazon Rekognition for screening.",
      "Claude's output is parsed against a Zod schema, with fallback models on the server.",
      "A paid vendor is called only when six conditions hold, from an allowlist and a hard spend ceiling to admin caps and a kill switch re-checked on every reservation. A picture or clip engine also needs its screens live.",
      "Every quote is a ceiling and every reservation is row-locked. A bill above its quote pauses the vendor and alerts the admins.",
      "Every picture passes a safety check, and an invented character passes a lookalike check against real people. Borderline scores wait for an admin.",
    ],
    decisions: [
      {
        title: "Privacy by construction",
        body: "Each person's data is sealed with their own AES-256-GCM key. Deleting everything shreds that key, so every copy becomes unreadable at once. A registry lists every column that holds personal data, and a test keeps it complete.",
      },
      {
        title: "A person presses Post on X",
        body: "The studio prepares posts and never posts to X by itself. An invented character's posts always end with a line saying it is an AI character run by that person.",
      },
      {
        title: "Tuned on staging, not guessed",
        body: "The first live lookalike screen refused an invented character at a celebrity score of 0.79. The lines became refuse at 0.95 and clear below 0.8, with the band between held for an admin. Admins can now change those lines in the console.",
      },
    ],
    outcome:
      "The studio has run on staging with testers since November 2026, with real picture and screening vendors switched on under a small approved budget.",
    stack: [
      "TypeScript",
      "Next.js 16",
      "Hono",
      "pg-boss",
      "Drizzle ORM",
      "PostgreSQL 18",
      "Claude API",
      "fal.ai",
      "AWS Rekognition",
      "Zod",
      "Turborepo",
      "pnpm",
      "OpenTelemetry",
      "Biome",
      "Vitest",
      "Playwright",
      "Docker",
    ],
  },
  {
    slug: "streaming-ai-assistant",
    title: "Streaming AI assistant for a real-money platform",
    context: "PlayNeon, via StackHaven",
    period: "2026",
    role: "Sole engineer",
    kind: "AI product",
    status: "Built and deployed with the platform",
    tagline:
      "A tool-calling chat assistant that answers players' account questions from live data, streams its replies, and cannot change anything.",
    problem:
      "Players ask the same account questions again and again: what is my balance, how much wagering is left, where is my deposit. On a real-money platform a wrong answer about money is expensive, so the assistant had to read real data and never invent a number.",
    metrics: [
      { value: "0", label: "write tools. Every tool is read-only and scoped to the player" },
      { value: "4", label: "tool rounds at most, the last one forced to answer in text" },
      { value: "2", label: "channels on one engine: web chat and Telegram support" },
    ],
    built: [
      "A NestJS module on the OpenAI Responses API, streamed to the browser over server-sent events with heartbeats and idle and total watchdogs.",
      "A function-calling loop capped at four rounds. The final round disables tools so the player always gets an answer.",
      "Read-only tools for balances, wagering progress, transactions, bets, level, promotions and game search, each scoped to the signed-in player.",
      "Guest mode with public tools only, nothing stored, and a per-IP daily quota.",
      "An admin conversation log with token usage and estimated cost per conversation.",
      "The same engine reused for Telegram customer support, with hand-off to a human.",
    ],
    ai: [
      "Money is formatted by code before it reaches the model, so the model never does arithmetic.",
      "Prompt caching with a static prefix and a dynamic block. A unit test fails if the cached prefix stops being byte-identical.",
      "A retry happens once and only before the first byte reaches the browser, so a player never sees a reply start twice.",
      "The system prompt carries prompt-injection rules and a no-gambling-advice rule.",
      "Unit specs run against a fake LLM. A separate smoke script exercises the live model.",
    ],
    decisions: [
      {
        title: "Read-only by construction",
        body: "The assistant has no tool that writes. A request to deposit, withdraw or change a setting is answered with where to do it in the product.",
      },
      {
        title: "A short-lived ticket for the stream",
        body: "The browser streams from the API with an assistant ticket minted by the player app, so the long-lived session never travels with the chat request.",
      },
    ],
    outcome:
      "The assistant is deployed in the player site and wired into Telegram support, with its cost visible to the operator per conversation.",
    stack: [
      "TypeScript",
      "NestJS",
      "OpenAI Responses API",
      "Function calling",
      "Server-sent events",
      "Prisma",
      "PostgreSQL",
      "Next.js 16",
      "Jest",
    ],
  },
  {
    slug: "real-money-gaming-platform",
    title: "Real-money gaming platform: five apps, one engineer",
    context: "PlayNeon, via StackHaven",
    period: "2026",
    role: "Sole engineer",
    kind: "Platform",
    status: "In production",
    tagline:
      "A licensed gaming platform for the Philippine market: player site, back office, partner portal, game-vendor gateway and API, with money handled in append-only ledgers.",
    problem:
      "An operator needed a complete platform in months, not years: two languages, two currencies, crypto and peso payment rails, several game vendors with different wallet models, and a distributor and shop hierarchy with weekly settlement.",
    metrics: [
      { value: "5", label: "apps on one PostgreSQL: API, three Next.js fronts and a gateway" },
      { value: "58", label: "Jest spec files across the API and the gateway" },
      { value: "37", label: "smoke scripts and mock vendors, run against a live server" },
    ],
    built: [
      "A NestJS 11 API on Prisma 7 and PostgreSQL 18 with over 100 data models.",
      "Three Next.js 16 apps: a player site, a back office, and a partner portal served on two hosts from one build.",
      "A stateless game-vendor gateway that holds the vendor credentials and has no database, so the API stays the only wallet authority.",
      "Integrations with a teammate's hosted USDT wallet and two peso gateways, a Telegram bot with Mini App sign-in, promotions, levels, jackpots and rankings.",
      "CI on GitHub Actions with a PostgreSQL service container, and deploys of per-commit images from GHCR to EC2 behind Caddy.",
    ],
    decisions: [
      {
        title: "Money is an integer",
        body: "Amounts are BIGINT minor units and percentages are basis points. Money crosses JSON as strings, so no float ever touches a balance.",
      },
      {
        title: "Ledgers are append-only, enforced by the database",
        body: "Database triggers reject UPDATE and DELETE on ledger tables. Every balance change goes through one service: lock the row, insert the entry with the balance before and after, then update the snapshot.",
      },
      {
        title: "Unknown is a state",
        body: "A cash-in or cash-out whose answer never arrived is marked UNKNOWN and reconciled later. It is never sent again blindly.",
      },
      {
        title: "Contracts are checked by CI",
        body: "The wire contract between the API and the gateway is duplicated in both apps on purpose. The build fails when the copies differ, and the gateway is smoke-tested against a mock vendor.",
      },
    ],
    outcome:
      "The platform runs in production with live game vendors and payment rails. New client briefs are mapped to written decisions and shipped behind per-feature smoke scripts.",
    stack: [
      "TypeScript",
      "NestJS 11",
      "Prisma 7",
      "PostgreSQL 18",
      "Next.js 16",
      "React 19",
      "Ant Design",
      "shadcn/ui",
      "Tailwind CSS",
      "TanStack Query",
      "Docker",
      "Caddy",
      "AWS EC2",
      "AWS Amplify",
      "GitHub Actions",
    ],
  },
  {
    slug: "ai-content-report",
    title: "AI content report: measured first, written second",
    context: "DAO Labs hub",
    period: "2026",
    role: "Built the pipeline, the report's Claude calls and the review flow",
    kind: "AI product",
    status: "Built and merged, switched off until launch",
    tagline:
      "A report that tells a creator how their content performs. Code gathers and measures every number, then Claude writes the narrative as structured output.",
    problem:
      "The platform wanted to show creators why some of their posts work. A model asked to analyse an account will happily invent figures, so the numbers had to come from measured sources and the model had to be limited to explaining them.",
    metrics: [
      { value: "0", label: "numbers written by the model. Every figure is measured by code" },
      { value: "50%", label: "lower model cost on scheduled reports through batch pricing" },
    ],
    built: [
      "A NestJS pipeline on BullMQ that collects a creator's posts and search presence from scraper services, measures them, and stores a digest.",
      "A Claude call that explains the measured digest in a narrative. Code sets the ranking signals and the account-health score, and Claude picks the account type where no rule decides it.",
      "An admin review page where a correction becomes an example for later analyses.",
    ],
    ai: [
      "Structured output through a forced tool call, so the report always matches the schema the interface renders.",
      "Prompt caching on the long, stable instructions.",
      "The scheduled path uses the Message Batches API. Only on-demand reports pay the full price.",
      "The size of the digest caps the cost of a report. A model failure returns nothing and never fails the job.",
    ],
    decisions: [
      {
        title: "Sources before sentences",
        body: "The pipeline is ordered so that the model sees only measured values. If a source could not be read the report says so, and the model is not asked to fill the gap.",
      },
      {
        title: "Corrections are data",
        body: "When an admin corrects a classification, the correction is stored, and the latest eight go into every later analysis as worked examples.",
      },
    ],
    outcome:
      "The report lives inside the DAO Labs hub, in its web and admin apps, and stays switched off in its settings until launch.",
    stack: [
      "TypeScript",
      "NestJS 11",
      "Claude API",
      "Tool use",
      "Prompt caching",
      "Message Batches API",
      "BullMQ",
      "Redis",
      "Prisma",
      "PostgreSQL",
      "Jest",
    ],
  },
  {
    slug: "in-home-care-platform",
    title: "In-home care platform: mobile app, admin and API",
    context: "SplenDoor In-Home Care, Los Angeles",
    period: "2025 to present",
    role: "Sole engineer: built the first version in about three months, now maintained on a monthly retainer",
    kind: "Product",
    status: "Live on the App Store and Google Play",
    tagline:
      "A care management system for a US in-home care provider. Clients request, review and pay for care on mobile. Staff manage care requests, schedules, invoices and payments in one dashboard.",
    problem:
      "The provider ran care requests, caregiver schedules, invoices and payments across separate tools. They needed one system their clients could use from a phone, and it had to be fit to hold health information.",
    metrics: [
      { value: "3 months", label: "to build the first version, October to December 2025" },
      { value: "3", label: "codebases: mobile app, admin dashboard and API" },
      { value: "2", label: "stores: published on the App Store and Google Play" },
    ],
    built: [
      "A client mobile app with Expo and React Native: registration, care requests, care plans, invoices, and card payments with Stripe.",
      "A staff admin dashboard with React, Vite and Mantine, hosted on AWS Amplify.",
      "A typed REST API with Fastify, Zod and Drizzle on MariaDB, layered as route, controller, service and repository.",
      "Deploys from GitHub Actions through GHCR to EC2 with Docker, migrations on start, and private uploads in S3 with KMS encryption.",
    ],
    decisions: [
      {
        title: "A hardening track for health data",
        body: "Before real users arrived I moved the platform toward HIPAA readiness: an AWS business associate agreement, encrypted volumes and buckets, and a rule that no patient data travels through chat.",
      },
      {
        title: "A written maintenance runbook",
        body: "After launch the engagement became maintenance with severity levels and a log of every issue, so the client knows what to expect and when.",
      },
    ],
    outcome:
      "I built the first version in about three months, then took it through store release and HIPAA hardening in 2026. It is fully live, and I maintain it for a monthly fee, with a written runbook and a severity-based response plan.",
    stack: [
      "TypeScript",
      "Expo",
      "React Native",
      "NativeWind",
      "React 19",
      "Mantine",
      "Fastify",
      "Zod",
      "Drizzle ORM",
      "MariaDB",
      "Stripe",
      "AWS EC2",
      "AWS S3",
      "AWS SES",
      "Docker",
      "GitHub Actions",
    ],
    links: [{ label: "Mobile app source", href: "https://github.com/jjmrbldz/splendoor-app" }],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "AI product engineering",
    items: [
      "Anthropic Claude API",
      "OpenAI Responses API",
      "xAI Grok",
      "Structured outputs",
      "Tool and function calling",
      "Vision",
      "Streaming (SSE)",
      "Prompt caching",
      "Batch API",
      "Prompt versioning",
      "Spend controls",
      "Labelled-set evaluation",
      "Image and video generation (fal.ai)",
      "Content moderation (AWS Rekognition)",
    ],
  },
  {
    title: "Agentic engineering",
    items: [
      "Claude Code",
      "Context files (CLAUDE.md)",
      "Written plans and decision logs",
      "Parallel sessions in git worktrees",
      "Subagents",
      "Recorded-answer replay tests",
      "CI as the merge gate",
    ],
  },
  {
    title: "Frontend and mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Ant Design",
      "Mantine",
      "Vue 3",
      "TanStack Query",
    ],
  },
  {
    title: "Backend and data",
    items: [
      "Node.js",
      "NestJS",
      "Fastify",
      "PostgreSQL",
      "MySQL / MariaDB",
      "Prisma",
      "Drizzle ORM",
      "Redis",
      "BullMQ",
      "REST APIs",
      "Stripe",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Docker",
      "GitHub Actions",
      "AWS (EC2, S3, SES, Amplify)",
      "Vercel",
      "Jest",
      "Vitest",
      "Playwright",
      "Git",
    ],
  },
];

export type Job = {
  company: string;
  title: string;
  type?: string;
  start: string;
  end: string;
  location: string;
  bullets: string[];
  /** Shown on the one-page resume. */
  resume?: boolean;
  /** How many bullets the one-page resume keeps. */
  resumeBullets?: number;
  /** Slugs of case studies on this site. */
  caseStudies?: string[];
};

export const experience: Job[] = [
  {
    company: "DAO Labs",
    title: "Senior Software Engineer",
    type: "Full-time",
    start: "Mar 2026",
    end: "Present",
    location: "Germany · Remote",
    resume: true,
    resumeBullets: 4,
    caseStudies: ["ai-brand-image-studio", "alter-ego-studio", "ai-content-report"],
    bullets: [
      "Sole developer since August 2026 for a social rewards platform of about 17 repositories: NestJS, Prisma and PostgreSQL API, Next.js web and admin apps, scraper services, and CI/CD to GHCR and virtual machines.",
      "Designed, built and launched Image Optimiser, an AI-checked brand image studio (NestJS, Next.js 16, BullMQ, Drizzle, PostgreSQL). Claude vision checks with structured outputs judged all 52 labelled calibration images correctly at a median model cost of 1.5 cents per image.",
      "Built Alter Ego Studio, where people design AI personas that prepare their posts, from first commit to staging in under two weeks, with spend ceilings, lookalike screening and per-person encryption.",
      "Built an AI content report inside the DAO Labs hub in which code measures every number and Claude writes a structured narrative, using prompt caching and the Message Batches API to halve the cost of scheduled runs.",
      "Engineered spend controls for the model calls of Image Optimiser and Alter Ego Studio: a reservation ledger with hard limits, versioned prompts with cached answers, and a recorded-answer mode so the test suites cost nothing.",
      "Set up and led a per-client fork of the platform (API, web and admin) for a consumer brand.",
    ],
  },
  {
    company: "PlayNeon (via StackHaven)",
    title: "Full-stack Developer",
    type: "Contract",
    start: "Jul 2026",
    end: "Present",
    location: "Remote",
    resume: true,
    resumeBullets: 3,
    caseStudies: ["real-money-gaming-platform", "streaming-ai-assistant"],
    bullets: [
      "Built a licensed real-money gaming platform as the only engineer: NestJS 11, Prisma 7 and PostgreSQL 18 API, three Next.js 16 apps (player site, back office, partner portal) and a game-vendor gateway.",
      "Designed append-only ledgers enforced by database triggers, money as integer minor units, and a cash-in and cash-out state machine that reconciles unknown results.",
      "Shipped a streaming AI assistant on the OpenAI Responses API with read-only function calling scoped to the player, prompt caching, per-IP quotas and cost tracking, reused for Telegram support.",
      "Integrated a teammate's hosted USDT wallet, peso payment gateways, seamless and transfer-wallet game vendors, and Telegram Mini App sign-in.",
      "Set up CI with a PostgreSQL service container, 58 Jest spec files and per-feature smoke scripts, and deploys of per-commit images from GHCR to AWS EC2.",
    ],
  },
  {
    company: "KOSCA Solutions",
    title: "Senior Front-end Developer",
    type: "Part-time",
    start: "Apr 2024",
    end: "Present",
    location: "Vietnam · Remote",
    resume: true,
    resumeBullets: 1,
    bullets: [
      "Build and maintain the front end of four gaming brands, each with a player site (React, Vite, Tailwind, Zustand, socket.io) and a back office (React, Ant Design, SWR, i18next).",
      "Ship features across three or four separate copies of the codebase, and maintain a shared betting module in Vue 3.",
    ],
  },
  {
    company: "SplenDoor In-Home Care, LLC",
    title: "Full-stack Developer",
    type: "Client project, then monthly retainer",
    start: "Sep 2025",
    end: "Present",
    location: "Los Angeles, California · Remote",
    resume: true,
    resumeBullets: 2,
    caseStudies: ["in-home-care-platform"],
    bullets: [
      "Built an in-home care platform as the only engineer, the first version in about three months: an Expo app on the App Store and Google Play, a React admin, and a Fastify, Drizzle and MariaDB API with Stripe payments.",
      "Deployed with Docker and GitHub Actions to AWS (EC2, S3 with KMS encryption, SES, Amplify), and started a HIPAA hardening track before launch.",
      "Maintain the platform for a monthly fee, with a written runbook and severity levels.",
    ],
  },
  {
    company: "Tazza 365",
    title: "Full-stack Developer",
    type: "Contract",
    start: "Jun 2025",
    end: "Dec 2025",
    location: "Pasay, Philippines · Remote",
    resume: true,
    resumeBullets: 1,
    bullets: [
      "Developed a community forum platform for the Korean market with Next.js, TypeScript, Node.js and MySQL, with user posts, moderation, role-based access and a back office.",
      "Implemented authentication and reusable interface components.",
    ],
  },
  {
    company: "NRG IT Solutions",
    title: "Front-end Developer",
    type: "Full-time",
    start: "Nov 2023",
    end: "Jan 2026",
    location: "Pasay, Philippines · Hybrid",
    resume: true,
    resumeBullets: 1,
    bullets: [
      "Developed and maintained web interfaces and apps with React, Next.js, Mantine, React Native and Vue.",
      "Worked with cross-functional teams to implement user requirements and interface improvements.",
    ],
  },
  {
    company: "Dragonfly Chain",
    title: "UI Developer",
    type: "Part-time",
    start: "Feb 2022",
    end: "Apr 2024",
    location: "Ortigas Center, Philippines · Remote",
    bullets: [
      "Designed and built responsive interfaces with HTML, SCSS, JavaScript, React and TypeScript.",
      "Worked with project managers and engineers to turn requirements into interface solutions.",
    ],
  },
  {
    company: "Nipro Medical Philippines Corp.",
    title: "WordPress Developer",
    type: "Full-time",
    start: "Sep 2022",
    end: "Oct 2023",
    location: "Taguig City, Philippines · On-site",
    bullets: [
      "Built and maintained the company website on WordPress with custom HTML, CSS and JavaScript, optimised for search.",
      "Designed digital and print creatives and assisted with IT operations, including Microsoft 365.",
    ],
  },
  {
    company: "Maimai Intech, Inc.",
    title: "UI Developer, earlier Web Designer",
    type: "Full-time",
    start: "Jan 2021",
    end: "Mar 2022",
    location: "Pasay, Philippines · On-site",
    bullets: [
      "Developed responsive interface components with HTML, SCSS, Bootstrap and jQuery, and redesigned admin interfaces.",
      "Created website visuals, layouts and marketing graphics from business requirements.",
    ],
  },
];

/** Roles before software development. One line each on the CV. */
export const earlierRoles = [
  { title: "Jr. UI/UX Designer", company: "Kairos Cargo Group Inc.", period: "Mar 2020 to Dec 2020" },
  { title: "Graphic Designer", company: "World Class Concepts Corp.", period: "Apr 2019 to Apr 2020" },
  {
    title: "IT Assistant, Digital and Technical Planning Assistant",
    company: "Outcomm, Inc. and Pixel Eye Media Innovation",
    period: "Jul 2017 to Apr 2019",
  },
];

export const education = {
  school: "STI College Global City",
  degree: "Bachelor of Science in Information Technology",
  period: "2013 to 2017",
  note: "Lead programmer of the thesis project, a point-of-sale system with SMS notification.",
};

export type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  href: string;
};

export const otherProjects: Project[] = [
  {
    title: "Tazza 365",
    description:
      "A community forum where users post, review and discuss websites across categorized boards, with administrator scam alerts.",
    image: "/images/tazza/tazza-home.png",
    stack: ["Next.js", "shadcn/ui", "TypeScript", "Drizzle ORM", "MySQL"],
    href: "https://tazza365.com/",
  },
  {
    title: "Avon Pateros",
    description:
      "An e-commerce storefront with AI-powered product search and recommendations, built to improve product discovery.",
    image: "/images/avon/avon-thumb.jpg",
    stack: ["Next.js", "Tailwind CSS", "Mantine", "TypeScript", "MySQL"],
    href: "https://github.com/jjmrbldz/avon-user-nextjs",
  },
  {
    title: "Nipro Philippines website",
    description:
      "A corporate, search-optimised website for Nipro Medical Philippines Corp. with structured product listings and job postings.",
    image: "/images/nipro/nmpc-thumb.png",
    stack: ["WordPress", "SCSS", "jQuery", "Gutenberg"],
    href: "https://nipro.com.ph/",
  },
  {
    title: "SplenDoor In-Home Care website",
    description:
      "A search-optimised marketing website for a US in-home care provider, with clear service pages and a responsive layout.",
    image: "/images/splendoor/sihc-thumb2.png",
    stack: ["WordPress", "SCSS", "jQuery", "Gutenberg"],
    href: "https://splendoorcare.com/",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
