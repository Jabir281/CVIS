# 20 — Practical decisions YOU or BRACU/CVIS must fill in

**This is a worksheet, not a demand to answer everything before coding.** Unknown answers block only the dependent features (especially production deploy and personal-data collection). Codex may perform local/site-safe design and coding while these remain unresolved. Keep private credentials OUT of this file/repo.

## Known answer from project owner

- **Website intent:** **Replace** the existing public CVIS website, not run two public sites in parallel.
- **Final public hostname:** `https://cvis.bracu.ac.bd/` (remain the same).
- **Development method:** VS Code + Codex writes implementation code; project owner manually tests and approves each stage.
- **Priority:** premium non-generic interactive aesthetic, layered security, professional modular architecture and CI/CD.
- **Old site protection:** do not modify, delete, scan or stress production during development.

## Questions to fill in (leave UNKNOWN rather than guess)

| ID | Question / decision | Current answer | Needed before |
|---|---|---|---|
| A | Is there a named official CVIS/BRACU project sponsor? Who authorizes public institutional publication and logo usage? | **UNKNOWN — confirm** | Public university-branded deployment |
| B | Who is the official CVIS content reviewer (directors, members, papers, numbers, photos)? | **UNKNOWN — confirm** | Final content approval |
| C | Who is responsible for existing `cvis.bracu.ac.bd` DNS, TLS, hosting and backups? | **UNKNOWN — confirm** | Provider choice / cutover |
| D | Must new website run on existing university infrastructure, or may BRACU authorize another provider? | **UNKNOWN — confirm** | Final hosting / CI/CD |
| E | Where are approved original BRACU/CVIS logos, font guidelines and real lab photos? | **UNKNOWN — confirm** | Final media/branding |
| F | Are there authoritative exports of all publications, people, events, pages and media? | **UNKNOWN — confirm** | Complete migration |
| G | Does **Join Us** need to actually accept applications at launch? If yes, who receives applications, who may view/delete them, retention period, privacy notice and approved system? | **UNKNOWN — default: no online collection** | Form backend and launch |
| H | Does **Contact** require a form, or are approved email/phone links sufficient? | **UNKNOWN — default: links only** | Contact integration |
| I | Are analytics/monitoring services approved under university privacy rules? | **UNKNOWN — default: no user tracking** | Third-party scripts |
| J | Should a nontechnical maintainer edit content in Git-based files or via institutional CMS? | **UNKNOWN — default: reviewed structured files** | CMS decision |
| K | Select final design direction / approved Figma or Penpot reference | **NOT SELECTED** | Production UI implementation |
| L | Are there legal/regulatory, information-security, third-party vendor or accessibility review requirements from university IT? | **UNKNOWN — confirm** | Security sign-off |
| M | Who is on call for launch, monitoring, incident response and rollback? | **UNKNOWN — confirm** | Production release |

## Safe choices while unknown

1. Build with Next.js/TypeScript as a static-first modular application, no CMS admin or public authentication by default.
2. Use sourced/verified public information and **do not pretend old content is necessarily up-to-date**. Use no real user records, applicant data, contact form API or unapproved logos.
3. Render Join Us as an honest informative page until university data approvals and secure backend are defined.
4. Use clear placeholder text-based visual identity during development if rights to official assets remain unconfirmed.
5. Keep hosting portable; do not hardcode vendor-specific production assumptions. Deploy a private preview only after provider/staging approvals.
6. Stop before affecting university infrastructure. An AI agent is not authorized to approve institutional actions.

## How to record a decision

```md
Decision ID:
Answer:
Approved by (role; no personal contact secrets):
Date:
Evidence / policy link:
Design/code implications:
New tests required:
```

Add resolved decisions to `docs/implementation/decisions.md` and, for structural changes, `docs/decisions/NNN-title.md`. Codex must update relevant plans/tests accordingly. The user confirming "this is a replacement" is **not** itself proof of access rights to the existing university DNS or hosting account.
