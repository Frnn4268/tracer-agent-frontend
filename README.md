# Packet Tracer Frontend

React + Vite frontend for the Cisco Packet Tracer assistance console. This application consumes the FastAPI backend at /api/chat/, preserves the attachment workflow, and renders assistant responses as Markdown.

## Requirements

- Node.js 22 or newer
- npm 10 or newer
- Backend available at http://127.0.0.1:8000 or at the URL configured through VITE_API_URL

## Environment Variables

Example file: [.env.example](.env.example)

Available variable:

- VITE_API_URL: full backend endpoint for chat requests. Default value: http://127.0.0.1:8000/api/chat/

## Local Development

Install:

```bash
npm install
```

Development server:

```bash
npm run dev
```

The application is typically served at:

```text
http://127.0.0.1:5173/
```

## Validation

Tests:

```bash
npm test
```

Lint:

```bash
npm run lint
```

Production build:

```bash
npm run build
```

Local preview of the build:

```bash
npm run preview
```

## Docker

Manual build:

```bash
docker build -t packet-tracer-frontend --build-arg VITE_API_URL=http://127.0.0.1:8000/api/chat/ .
```

Manual run:

```bash
docker run --rm -p 4173:80 packet-tracer-frontend
```

The application will be available at:

```text
http://127.0.0.1:4173/
```

## Docker Compose

Start:

```bash
docker compose up --build
```

You can override the backend URL at build time:

```bash
VITE_API_URL=http://127.0.0.1:8000/api/chat/ docker compose up --build
```

## Main Structure

- [src/App.jsx](src/App.jsx): main UI composition.
- [src/hooks/useChat.js](src/hooks/useChat.js): chat state, backend submission, attachments, and errors.
- [src/hooks/useChatView.js](src/hooks/useChatView.js): timeline scroll and textarea autosize behavior.
- [src/config.js](src/config.js): backend URL resolution.
- [src/styles.css](src/styles.css): modular styles aggregator.
- [src/styles/](src/styles): styles split by base, sidebar, chat, composer, and responsive layers.
- [src/App.test.jsx](src/App.test.jsx): rendering and chat interaction tests.
- [Dockerfile](Dockerfile): multi-stage build and static serving with Nginx.
- [docker-compose.yml](docker-compose.yml): local container startup for the frontend.

## CI

The GitHub Actions workflow is defined in [.github/workflows/frontend-ci.yml](.github/workflows/frontend-ci.yml) and runs npm ci, npm run lint, npm test, npm run build, plus an Nginx container smoke test against /health and /.