# Meeting UI (Lumio-style)

This repository contains a Vite + React prototype of a meeting intelligence UI inspired by the provided mockups.

Quick start

```bash
cd "c:\Users\Lenovo\Desktop\Meeting intellignce\Frontend"
npm install
npm run dev
```

Open http://localhost:5173

What I implemented
- Clean two-column layout: upload + analysis panels
- Drag-and-drop upload with validation (30MB limit, common audio/video types)
- Transcript textarea with reset
- Mock async analysis service and structured UI: Summary, Action Items, Decisions, Risks
- Skeleton and processing states, toasts and error handling
- Accessibility improvements: aria labels and roles

Next steps to make production-ready
- Replace `services/mockApi.js` with a real backend or serverless function that uploads files and runs Whisper/LLM
- Add authentication (SSO, OAuth) + RBAC for enterprise
- Add audit logging, export (CSV/PDF), and integration hooks
- Add e2e tests and unit tests
