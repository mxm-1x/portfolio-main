# CogniPatch issue 1 plan

Issue: change the content on the landing page

Triage: maintenance / medium

Relevant files:
- README.md
- eslint.config.js
- package-lock.json
- package.json
- postcss.config.js
- src/components/Projects.tsx
- tailwind.config.js
- tsconfig.app.json

Implementation plan:
- Confirm scope as maintenance with medium risk.
- Inspect README.md, eslint.config.js, package-lock.json, package.json before editing.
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

Generated at: 2026-07-03T16:04:53.535580+00:00