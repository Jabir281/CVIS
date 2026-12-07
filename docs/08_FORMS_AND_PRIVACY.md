# 08 — Join/contact forms: privacy, anti-abuse, and blocked integration

## Why this deserves a separate plan
The legacy `/join-us/` form requests first/last name, **student ID**, department, institutional/G Suite address, personal email, preferred topics, experience, and motivation. The legacy contact page has a full-name/email/subject/message form. These involve personal data. Implementing a UI without a safe destination, privacy notice, deletion process and identified controller is **not a finished feature**.

## Human approvals required before transmitting any real data
- Name and role of BRAC University/CVIS data controller and operational contact.
- Field list and explicit purpose for each field; remove any field not necessary. Verify whether student ID and personal email both are required.
- Notice language (purpose, recipients, retention schedule, rights/inquiry channel), institutional privacy/security requirements, applicable Bangladesh law and any cross-border data transfer restrictions with qualified reviewers. Do not invent legal compliance claims.
- Approved storage/provider or university mailbox/secured portal, data residency, DPA/contract if applicable, secret management, role-based access and MFA.
- Whether this is only interest registration or an application requiring workflow, file attachments, review roles, duplicate detection and confirmation; **no attachment support unless separately approved**.
- Retention and deletion timeline, backup retention, processor and access records, incident contact, spam/abuse procedures.

## Safe default while unanswered
Render an **informational Join page**, contact instructions using **approved public** address/link only, and an explicit “Online applications are not currently enabled” note. Do not build a form that pretends to submit, sends to a personal developer email, logs to terminal, stores unencrypted on disk, posts to a spreadsheet/webhook pasted into source, or loses submissions silently.

## Approved integration architecture (once authorizations complete)
Browser accessible form -> HTTPS POST to server route -> schema validate + normalize + max length -> origin/CSRF controls consistent with session model -> rate limiting + bot protection -> provider adapter (server-only secret) -> secure store/delivery -> generic success response + user-visible reference if safely supported. Use try/catch with expected error mapping; provider timeout, retries with idempotency key if appropriate, no duplicate message on retry. No queue until needed and securely provisioned.

## Field/UI requirements
- Explicit `<label>`/help/error association, required markers, input types and autocomplete attributes, accessible error summary at top, focus moved appropriately after submit.
- Validate client side for speed **and revalidate independently on server**. Cap each field and total POST size; reject unexpected fields and invalid encodings. Never reflect untrusted content in HTML emails without escaping.
- Plain textarea for motivation/experience; no freeform HTML. Topic list based on authoritative accepted options; preserve safe values on validation failure without leaking them to logs/URL.
- Status: submitting, success **only after real acknowledged processing**, validation errors, network failure, provider failure, rate-limit cooldown, duplicate/retry condition.
- Privacy notice immediately adjacent to submit, links to actual `/privacy`, no prechecked marketing consent, bot challenges accessible with fallback.
- Do not use external analytics to capture entered values, full URLs containing query PII, session replay on form fields or uploaded documents.
- Consider `mailto:` as a **fallback contact mechanism** only if approved; explain it opens the visitor's email client and is not equivalent to a secure, structured application.

## Server and operational tests
- Valid payload reaches a **sandbox** provider once; no production PII in test fixtures.
- Missing, oversize, malformed, unexpected, malicious-looking data all fail safely; error messages reveal no server details.
- Throttling based on an infrastructure-verified client identity, not blindly trusting attacker-controlled forwarded headers. Ensure cross-region/instance consistency when distributed.
- Requests from unexpected origins and relevant CSRF scenarios are handled; cross-origin resource sharing is restricted, but not considered a substitute for validation.
- Email/provider secrets never appear in browser JS, logs, preview artifact or commit history.
- Approved retention deletion and incident playbooks are tested by the designated data owner before public activation.

## Recommended sequencing
Build beautiful form *mockup states with synthetic data* after the design system, then keep live submission disabled until approval, backend, tests and legal review are complete. An incomplete form is a **release blocker if applications are advertised as available**, not permission to claim a working application portal.
