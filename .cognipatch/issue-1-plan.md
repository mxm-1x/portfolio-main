# CogniPatch issue 1 plan

Issue: change the content on the landing page

Triage: maintenance / medium

Relevant files:
- README.md
- src/components/Projects.tsx
- tailwind.config.js

Implementation plan:
- Confirm scope as maintenance with medium risk.
- Inspect README.md, src/components/Projects.tsx, tailwind.config.js before editing.
- Use the reproduction target: nearest practical regression path.
- Make the smallest behavior change that satisfies the acceptance criteria.
- Verify with npm run lint.
- Acceptance focus: The reported issue is addressed: change the content on the landing page; The change is covered by the nearest practical verification step.

Reproduction:
we have to change tile - "Full-Stack Engineer | SaaS & AI Builder" to "AI System Engineer | ML Engineer"

Patch strategy:
Use Cognee memory first, keep the change small, add or update the nearest regression test, then rerun tests.

LLM extension point:
Replace this deterministic note writer with an LLM-backed code editor using the same AgentWorkflowState input.

Fallback reason:
OpenRouter is not configured.

Generated at: 2026-07-03T10:38:42.983528+00:00