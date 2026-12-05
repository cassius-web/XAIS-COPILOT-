# XAIS-COPILOT-

Powered by CASSIUS TECH PROS.

## Project status

CASSIUS COPILOT is an independent AI-assisted software development platform intended to work with GitHub repositories. The repository now contains an initial Next.js App Router foundation. GitHub authentication, repository access, AI editing, and agent execution remain unimplemented and are not claimed as complete.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The public health endpoint is `http://localhost:3000/api/health`.

## Verification

```bash
npm test
npm run build
```

Configuration examples are in `.env.example`. No credentials are required for the foundation. GitHub and AI provider secrets must be supplied through environment variables and must never be committed.

## Architecture

See [the architecture assessment and implementation plan](docs/architecture.md).
