# My personal portfolio website

Live at [dapid.vercel.app](https://dapid.vercel.app).

Built with Next.js 15, React 19 and Tailwind CSS. It includes an AI assistant that answers questions about my projects and experience: a Next.js route handler sends the question to Gemini with a fixed profile. The page and the assistant read their facts from the same file, `app/data/profile.ts`.

The route accepts one question as plain text, up to 500 characters, and at most four earlier answers. Each answer is signed by the server, so a visitor can't make up an earlier one. A small in-memory limit slows down repeated requests; it counts per server instance.

If the first Gemini model is busy, over its limit or silent for 8 seconds, a second one gets 6 seconds. If that fails too, the visitor is asked to try later or email me.

## Run locally

```bash
npm install
npm run dev
```

The assistant needs a `GEMINI_API_KEY` environment variable.

## Checks

```bash
npm test
npm run build && npm run test:browser
npm run check:facts -- path/to/pairs.json
```

The tests call the chat route with a fake Gemini and look at what would be sent. The browser tests use the installed Chrome and check accessibility, the pause button, the chat with a fake answer and the weight of the first screen. [docs/performance.md](docs/performance.md) has the measurements and the reasons. The fact check looks for a supporting line for every number and date on the site. The list of sources is not in this repository.
