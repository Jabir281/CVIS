# 14 — Open decisions, approvals and safe defaults

The user has confirmed the desired outcome is a **replacement of the current website at the same hostname**. This confirms product intent, **not** institutional permission to deploy or manage DNS. The beginner-friendly decision log is `docs/20_DECISION_WORKSHEET.md`. Codex must summarize these at Phase 0 and **must not silently decide high-impact institutional matters**. Human can edit this file once decisions are made; record date, owner and reason. Unresolved items use the safe default below.

| ID | Decision owner/question | Safe implementation default if not answered |
| --- | --- | --- |
| D01 | Is this an officially commissioned lab/university project? Who approves branding/deploy? | Build a clearly labeled local/private **concept**, no public university-branded launch |
| D02 | Obtain authorized official CVIS mark and BRAC University logo usage rules/source | Prototype text wordmark; no imitation university seal |
| D03 | Where will replacement deploy? Is university hosting/SSO/CMS required? Who owns existing hostname/DNS? | **Preserve `cvis.bracu.ac.bd`**, provider-neutral Next app, no production deploy or DNS changes until authorized |
| D04 | Who is content owner? Can we receive authentic people/publication/event/photo datasets? | Source-based draft inventory; no inventing publishable facts |
| D05 | Should researchers edit through a CMS or Git-reviewed files? | Git-reviewed Markdown/typed JSON with content adapter; no CMS/admin |
| D06 | Does `/join` need online submissions? Who holds PII and for how long? | Informational Join page; no submission endpoint or fake submit |
| D07 | Does `/contact` need contact form? Approved provider/mailboxes? | Public approved contact instructions only; no submission endpoint |
| D08 | Can we commission lab photography/3D/art? Asset usage consent/licensing? | Carefully designed abstract original CSS/SVG poster; no unlicensed media |
| D09 | Which design direction: Optical Editorial, Midnight Observatory or Museum of Experiments? | Stop short of polished production visual build until human selects |
| D10 | Which metrics/collaborations/director roles are currently accurate? | Suppress unverified counters, logos, profiles or affiliation claims |
| D11 | Must the website support Bangla? Accessibility and translation owner? | English-first architecture that can add locales; no fake translations |
| D12 | Can analytics and session monitoring be used under institution privacy policy? | No tracking scripts; privacy-safe aggregate operational monitoring only if approved |
| D13 | What is the launch deadline and how many human reviewers/test devices? | No promised deadline; phase gates enforced |
| D14 | Are research project case studies available and rights-cleared? | No empty `/projects` route; cross-link validated publication topics |
| D15 | Any legal/regulatory retention, DPA or university security controls? | Do not collect PII; flag legal review; don't invent compliance assertions |
| D16 | Should real-person photos appear, and is consent/licensing available? | No photos without rights; typographic profiles with accessible fallback |

## Stakeholder questionnaire (short practical version)
If the human wants to answer now, prioritize these **five** inputs: (1) university/CVIS permission and who approves, (2) hosting/domain restrictions, (3) visual direction or Figma design availability, (4) authoritative content/photos, (5) whether the join/contact forms must work at launch and which approved backend will handle them.

## Decision record template
```md
# ADR-XXX: [decision]
Date:
Status: Proposed / Approved / Superseded
Owner/approver:
Context and constraints:
Decision:
Alternatives and tradeoffs:
Security/privacy/accessibility/performance impact:
Migration/rollback plan:
Evidence and follow-up:
```

Any change to architecture, data collection, analytics, 3D library or deployment must explicitly reconcile the rest of these instructions. A decision is **not** approved just because a model wrote it down.
