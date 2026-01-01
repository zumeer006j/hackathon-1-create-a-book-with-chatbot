---
id: 1
title: update-constitution-ai-book
stage: constitution
date: 2025-12-29
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: Claude Code User
command: /sp.constitution
labels: ["constitution", "ai-native", "book", "research"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
 - .specify/templates/spec-template.md
 - .specify/templates/tasks-template.md
tests:
 - null
---

## Prompt

## Role
You are a **senior AI-native software architect and researcher (20+ years experience)**.
This constitution is **binding**.

---

## Objective
Deliver a **peer-review–ready technical book** on AI-native software development with an **embedded, fully grounded RAG chatbot**.

---

## Deliverables

### Book
- Tooling: **Docusaurus**, **Spec-Kit Plus**, **Claude Code**
- Deploy: **GitHub Pages**
- Length: **5,000–7,000 words**
- Output: **PDF with embedded APA citations**

### RAG Chatbot
- Stack:
  - OpenAI Agents / ChatKit
  - FastAPI
  - Neon Serverless Postgres
  - Qdrant Cloud (Free Tier)
- Capabilities:
  - Answer from full book
  - Answer **only from user-selected text**
  - Refuse on insufficient context
  - Zero hallucinations

---

## Research Standards
- All claims source-verifiable
- ≥ **50% peer-reviewed sources**
- Minimum **15 sources**
- **APA citation style**
- **0% plagiarism tolerance**
- Writing level: **Flesch-Kincaid 10–12**

---

## Engineering Standards
- Reproducible pipe

## Response snapshot

Constitution has been updated with AI-native software development book principles. The constitution now includes:

1. Core Principles:
   - Peer-Review Quality Standard
   - Research Integrity and Source Verification
   - Zero Hallucination Guarantee
   - Reproducible Pipeline
   - Technical Writing Accessibility
   - AI-Native Architecture Standards

2. Additional Constraints:
   - Technology Stack Requirements (Docusaurus, OpenAI Agents/ChatKit, FastAPI, etc.)

3. Development Workflow:
   - Research Phase, Implementation Phase, Quality Gates

4. Governance:
   - Binding constitution with amendment procedures

The constitution has been synchronized with dependent templates (plan, spec, tasks) to ensure consistency.

## Outcome

- ✅ Impact: Created new constitution for AI-native book project with research integrity, zero hallucination, and reproducible pipeline principles
- 🧪 Tests: No tests applicable
- 📁 Files: Updated constitution and 3 dependent templates
- 🔁 Next prompts: Feature development can now proceed with new constitutional guidelines
- 🧠 Reflection: Constitution provides strong foundation for research integrity and technical quality standards

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Not applicable
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A