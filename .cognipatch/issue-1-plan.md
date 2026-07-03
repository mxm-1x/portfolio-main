# CogniPatch issue 1 plan

Issue: change the content on the landing page

Relevant files:
- README.md
- src/components/Projects.tsx
- tailwind.config.js

Reproduction:
we have to change tile - "Full-Stack Engineer | SaaS & AI Builder" to "AI System Engineer | ML Engineer"

Patch strategy:
Use Cognee memory first, keep the change small, add or update the nearest regression test, then rerun tests.

LLM extension point:
Replace this deterministic note writer with an LLM-backed code editor using the same AgentWorkflowState input.

Fallback reason:
OpenRouter is not configured.

Generated at: 2026-07-03T06:52:13.532208+00:00