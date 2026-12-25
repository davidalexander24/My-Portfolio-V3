// The facts the page shows. The assistant reads them from here too (see
// assistant.ts), so a change here reaches both.

export const experience = [
  {
    title: "Software Engineer Intern - Frontend",
    institution: "TikTok Shop by Tokopedia",
    duration: "Dec 2026 - Present",
    photo: "/img/TikTok.png",
  },
  {
    title: "Fullstack Developer Intern",
    institution: "PT Capella Multidana",
    duration: "Apr 2026 - Dec 2026",
    photo: "/img/CapellaMultiDana.png",
  },
  {
    title: "Payment Automation Intern",
    institution: "DOPFMA Universitas Indonesia",
    duration: "Jun 2026 - Dec 2026",
    photo: "/img/UI.png",
  },
  {
    title: "Freelance Fullstack Developer",
    institution: "ClariPet",
    duration: "May 2026 - Aug 2026",
    photo: "/img/ClariPet.png",
  },
  {
    title: "Software Engineer",
    institution: "Exercise FTUI",
    duration: "Oct 2024 - Dec 2026",
    photo: "/img/Exercise.png",
  },
];

export const education = [
  {
    institution: "University of Indonesia",
    study: "Bachelor of Engineering in Computer Engineering",
    duration: "2024 - Jun 2028 (expected)",
    photo: "/img/UI.png",
  },
  {
    institution: "SMA Tunas Bangsa",
    study: "Science",
    duration: "2021 - 2024",
    photo: "/img/TB.png",
  },
];

export const projects = {
  goListings: {
    name: "Go Listings API",
    href: "https://github.com/davidalexander24/go-listings-api",
    summary:
      "A marketplace REST API written in Go with the standard library's HTTP server and no web framework. I load-tested it first, then found and removed an N+1 query hidden behind a goroutine pool, which took the list endpoint from 702 to 4,054 requests per second.",
  },
  claripet: {
    name: "ClariPet",
    href: "https://claripetcare.com",
    summary:
      "A paid online store for an Indonesian pet-care brand, built in a team of two and live in production. The server, not the browser, decides when an order is paid. Stock is locked while an order is created, to prevent overselling, and checkout shows live courier rates.",
  },
  primeCapitalLedger: {
    name: "Prime Capital Ledger",
    href: "https://primecapitaledger.site",
    summary:
      "A full-stack portfolio tracker for US and Indonesian stocks. It imports trades from broker statements in PDF, values holdings at market prices, and shows them in dollars or rupiah. I led the build, with friends contributing.",
  },
  aiWorkflow: {
    name: "AI Workflow Automation Tool",
    href: "https://ai-workflow-automation-tool-production.vercel.app/workflows",
    summary:
      "A full-stack tool for writing reusable AI prompt templates, chaining them into steps and running them on any of 16 models from 4 providers, with every run logged.",
  },
  rimulaAgents: {
    name: "Rimula Agents",
    href: "https://github.com/davidalexander24/rimula-agents",
    summary:
      "An AI co-pilot for skincare formulation R&D, built in 24 hours by a team of four and picked in the top 10 of 30 finalists at UI Hackathon Incubate 2026. On a published lab dataset it reached the target in a median of 2.5 batches, versus 6 for random picks. I built the FastAPI backend and a local Qwen3 orchestrator whose numbers are checked against tool outputs.",
  },
  charityRun: {
    name: "Teknik Charity Run",
    href: "https://www.kersosftui.com/",
    summary:
      "The registration and payment platform of a 5 km charity race at Universitas Indonesia, with 1,000+ registered users. Built in a team of five at Exercise FTUI, where I made the landing page.",
  },
  exertion2025: {
    name: "EXERTION 2025",
    href: "https://www.exertionftui.com/",
    summary:
      "The registration platform of my faculty's yearly competition, with 500+ users and 100+ successful Midtrans payments. In a team of seven at Exercise FTUI, I built most of the first version of the registration flow, including the payment integration and its webhook. The website now shows the 2026 edition.",
  },
  microDo: {
    name: "MicroDo",
    href: "https://micro-do.vercel.app/",
    summary:
      "An app where Gemini breaks a big goal into 3 to 6 steps, and any step into smaller ones. AI agents can work on the same list through an MCP server.",
  },
  astroDrill: {
    name: "AstroDrill",
    href: "https://davidalexanderr.itch.io/astrodrill",
    summary:
      "A 2D sandbox factory-automation and mining game, built from scratch in Java with LibGDX on a Spring Boot backend. It runs in the browser.",
  },
};

export const contactEmail = "davidalexander2411@gmail.com";

export const siteDescription =
  "Fullstack engineer building commerce and payment systems that real people use. Computer Engineering at Universitas Indonesia.";
