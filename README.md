# Voice-Driven AI Production Stack

Interactive Next.js experience that narrates a curated set of AI tools across every stage of a multimedia production workflow.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` and click **Play Voiceover** to hear the generated script that walks through each category and tool.

## Available Scripts

- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm start` – run the production build locally
- `npm run lint` – lint the project with Next.js defaults

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Web Speech API for in-browser text-to-speech
- CSS custom properties for theming

## Deployment

Deploy instantly to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-b0b50ee5
```

After deployment, verify the live voiceover at `https://agentic-b0b50ee5.vercel.app`.
