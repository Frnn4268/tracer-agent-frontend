# Packet Tracer Frontend

React + Vite frontend for the Packet Tracer AI workspace. This application provides the chat interface, manages attachments before submission, renders assistant responses as sanitized Markdown, and displays execution metadata returned by the FastAPI backend.

## Responsibilities

- Render the chat layout and message timeline.
- Capture text input, drag-and-drop files, and file picker attachments.
- Enforce frontend-side attachment limits before making API calls.
- Send chat history and per-request web research mode to the backend.
- Render Markdown answers, status indicators, metadata badges, and web sources.
- Provide a static production build served through Nginx.

## Technology Stack

- React 19
- Vite 7
- Vitest + Testing Library
- ESLint 9
- Marked + DOMPurify for safe Markdown rendering
- Nginx for the production container image

## Project Structure

```text
packet_tracer_frontend/
|-- public/
|   |-- Gemini_Generated_Image_yv5z7vyv5z7vyv5z-removebg-preview.png
|   `-- Gemini_Generated_Image_yv5z7vyv5z7vyv5z.png
|-- src/
|   |-- components/
|   |   |-- AttachmentCard.jsx   # Pending or submitted file previews
|   |   |-- ChatHeader.jsx       # Top status area for the chat panel
|   |   |-- Composer.jsx         # Textarea, upload controls, mode selector, send action
|   |   |-- EmptyState.jsx       # Introductory panel when conversation is empty
|   |   |-- MessageBubble.jsx    # Single rendered chat message
|   |   |-- MessageList.jsx      # Conversation timeline container
|   |   |-- MetadataBadges.jsx   # Route, validation, and execution metadata chips
|   |   |-- Sidebar.jsx          # Suggested prompts and contextual shortcuts
|   |   |-- TypingIndicator.jsx  # Loading state while waiting for the API
|   |   `-- WebSources.jsx       # Rendered external sources used during validation
|   |-- hooks/
|   |   |-- useChat.js           # Core chat state, attachment processing, backend requests
|   |   `-- useChatView.js       # Scroll behavior and input focus helpers
|   |-- lib/
|   |   |-- chatConstants.js     # Limits, labels, and suggested prompts
|   |   `-- chatUtils.js         # File helpers, time formatting, and error mapping
|   |-- styles/
|   |   |-- base.css             # Resets, typography, and layout primitives
|   |   |-- chat.css             # Message list and chat panel styles
|   |   |-- composer.css         # Input area and attachment controls
|   |   |-- responsive.css       # Viewport-specific adjustments
|   |   `-- sidebar.css          # Sidebar visual system
|   |-- test/
|   |   `-- setup.js             # Test environment setup for Vitest
|   |-- App.jsx                  # Top-level composition
|   |-- App.test.jsx             # Main UI interaction tests
|   |-- config.js                # API URL resolution
|   |-- main.jsx                 # React bootstrap
|   `-- styles.css               # Style entry point and imports
|-- docker-compose.yml           # Frontend-only compose definition
|-- Dockerfile                   # Multi-stage build with Node and Nginx
|-- eslint.config.js             # Lint configuration
|-- index.html                   # HTML shell, fonts, and favicon
|-- nginx.conf                   # Production static server configuration
|-- package.json                 # Scripts and JavaScript dependencies
|-- vite.config.js               # Vite configuration
`-- README.md
```

Generated folders such as dist/ and node_modules/ are development or build artifacts and are not part of the source architecture.

## User Experience Flow

1. The user types a question or attaches files.
2. The frontend validates file count, extension support, and file size before sending anything.
3. Files are converted to data URLs in the browser.
4. The app sends the conversation history and selected web research mode to the backend.
5. The backend returns a Markdown response plus metadata.
6. The UI renders the answer, route details, validation state, and optional web sources.

## Architecture Diagram

```mermaid
flowchart LR
	USER[User] --> SIDEBAR[Suggested Prompts]
	USER --> COMP[Composer]
	COMP --> CHAT[useChat Hook]
	CHAT --> API[Backend API]
	API --> CHAT
	CHAT --> LIST[MessageList]
	LIST --> BUBBLE[MessageBubble]
	BUBBLE --> META[MetadataBadges]
	BUBBLE --> SOURCES[WebSources]
	CHAT --> HEADER[ChatHeader]
	CHAT --> TYPING[TypingIndicator]
```

## Sequence Diagram

```mermaid
sequenceDiagram
	autonumber
	participant U as User
	participant C as Composer
	participant H as useChat
	participant B as Backend
	participant UI as Message UI

	U->>C: Type prompt or select files
	C->>H: Validate input and attachments
	H->>H: Encode files as data URLs
	H->>B: POST chat payload
	B-->>H: reply + metadata
	H-->>UI: Update timeline and status
	UI-->>U: Render markdown answer and sources
```

## Frontend State Model

The main chat behavior lives in src/hooks/useChat.js.

Key state areas:

- messages: UI timeline including timestamps and metadata.
- conversationHistory: API payload history without UI-only fields.
- pendingAttachments: files selected but not yet sent.
- webResearchMode: one of auto, force, or off.
- error: user-facing submission or validation errors.
- isSending: pending request state used by the typing indicator.

## Attachment Rules

The frontend mirrors the backend constraints as early validation:

- Maximum 4 attachments per message.
- Maximum 4 MB per file.
- Supported text extensions: .txt, .log, .cfg, .md.
- Images are allowed.
- DOCX files are allowed.

This client-side validation improves usability, but the backend still re-validates every request.

## Request Payload Sent To The Backend

The frontend sends the conversation history in API-friendly format, separate from UI-only state.

```json
{
	"messages": [
		{
			"role": "user",
			"content": "There is no connectivity between VLAN 10 and VLAN 20.",
			"attachments": [
				{
					"name": "capture.png",
					"mime_type": "image/png",
					"data_url": "data:image/png;base64,..."
				}
			]
		}
	],
	"options": {
		"web_research_mode": "force"
	}
}
```

Supported web research modes:

- auto
- force
- off

## Environment Variables

Copy .env.example to .env when you need local customization.

### Available Variables

- VITE_API_URL: full backend endpoint used for chat requests.

Default value:

```text
http://127.0.0.1:8000/api/chat/
```

## Example .env

```dotenv
VITE_API_URL=http://127.0.0.1:8000/api/chat/
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Default development URL:

```text
http://127.0.0.1:5173/
```

Make sure the backend is reachable from the configured API URL before testing end-to-end chat flows.

## Backend Connection Model

```text
Browser UI        -> http://127.0.0.1:5173/
Preview or Nginx  -> http://127.0.0.1:4173/
FastAPI backend   -> http://127.0.0.1:8000/
Chat endpoint     -> http://127.0.0.1:8000/api/chat/
```

The frontend resolves the API endpoint in src/config.js. In local development it falls back to the default URL if VITE_API_URL is not provided.

## Validation

Run tests:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

Build production assets:

```bash
npm run build
```

Preview the built application locally:

```bash
npm run preview
```

## Docker

Build the production image manually:

```bash
docker build -t packet-tracer-frontend --build-arg VITE_API_URL=http://127.0.0.1:8000/api/chat/ .
```

Run the image:

```bash
docker run --rm -p 4173:80 packet-tracer-frontend
```

Default container URL:

```text
http://127.0.0.1:4173/
```

## Docker Compose

Start the frontend container:

```bash
docker compose up --build
```

Override the backend URL at build time:

```bash
VITE_API_URL=http://127.0.0.1:8000/api/chat/ docker compose up --build
```

The frontend image is built first with Node.js and then served statically with Nginx.

Container runtime summary:

- Build stage: node:22-alpine
- Runtime stage: nginx:1.27-alpine
- Exposed port: 80 inside the container, mapped to 4173 locally by default
- Health endpoint: /health

## Important Files

- src/App.jsx: top-level composition of the full UI.
- src/config.js: resolves the backend endpoint from environment variables.
- src/hooks/useChat.js: submission lifecycle, API requests, attachment encoding, and errors.
- src/hooks/useChatView.js: focus and scroll behavior.
- src/lib/chatConstants.js: limits, research mode labels, and suggested prompts.
- src/lib/chatUtils.js: file readers and error-to-message mapping.
- src/styles/: split styling system for layout, sidebar, chat, composer, and responsiveness.
- index.html: base HTML shell, fonts, and favicon configuration.

## Rendered UI Areas

- Sidebar: suggested prompts and quick-start guidance.
- Header: connection state and session framing.
- Message timeline: assistant and user messages.
- Metadata badges: route, validation state, and execution details from the backend.
- Web sources: public references used by backend validation.
- Composer: textarea, upload flow, research mode selector, and send action.

## Operational Notes

- The interface text is currently Spanish, while the documentation is intentionally maintained in English.
- VITE_API_URL is resolved at build time, so containerized deployments should pass the correct backend URL before building the image.
- The favicon is served from public/ through index.html.
- If the UI appears healthy but messages fail, inspect the backend URL first, then CORS settings on the backend.

## CI

The frontend CI workflow validates the same lifecycle expected in local development:

- npm ci
- npm run lint
- npm test
- npm run build
- Static container smoke test against / and /health