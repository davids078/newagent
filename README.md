# Sovereign Agent Vercel App

A Vercel-ready static web app inspired by the Ritual dApp Skills sovereign-agent flow. The demo runs fully in the browser with deterministic local reasoning, so it does **not** require OpenAI, OpenRouter, Anthropic, Gemini, or any other LLM API call.

## Features

- Browser-only sovereign agent demo with no backend and no secrets.
- MetaMask injected wallet connection through the browser EIP-1193 provider.
- Deterministic local agent output based on the prompt, task, and salt.
- Vercel configuration included for one-click static deployment.
- Clear notes for extending the demo into a real Ritual Chain deployment later.

## Local development

```bash
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
```

The production files are emitted into `public/`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Vercel will use `npm run build` and the `public` output directory from `vercel.json`.
4. No environment variables are required for local/no-API mode.
5. Install MetaMask in your browser if you want to test wallet connection.

## Real Ritual Chain integration later

This app uses MetaMask injection for wallet connection and intentionally keeps private keys and API tokens out of the browser. To connect a real Ritual sovereign agent flow later, add wallet, contract, storage, and transaction relay logic in a serverless function or dedicated backend, then call it from the UI.
