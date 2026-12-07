# ADR 001: Approved Stitch direction and implementation boundaries

**Update 2026-10-26:** The reference-file blocker is resolved. The current implementation and CSP/content decisions are in [ADR 002](002-vertical-slice-and-rendering.md). The evidence below describes the earlier initial inspection.

Date: 2026-10-25

Status: Accepted within the project owner's final implementation directive. This is not institutional approval.

## Decision

The latest directive authorizes local implementation, tests, commits and a verified push to `https://github.com/Jabir281/CVIS.git`. It selects the Stitch homepage, goal visualization and brain visualization, superseding the earlier unselected Phase 1 concepts and planning-only stop instructions. Do not repeat design exploration. Preserve all historical documentation as historical evidence.

Implement a single root Next.js App Router application with strict TypeScript, one reviewed content layer, isolated client interactions and three lazy scientific scenes. Follow the existing security, accessibility, provenance and QA gates. The newer request for three scenes supersedes the earlier single-scene preference; their combined performance cost still needs measurement. The illustrative procedural brain is explicitly requested and supersedes the older design document's blanket rejection of synthetic brain decoration. It must retain the prescribed non-diagnostic caption and cannot imply anatomical validation.

Use the supplied concept colors, with navy text on yellow and blue focus on light surfaces. The light decorative border is not sufficient as the only visible boundary of a control; use the secondary blue control-border token. Typography and detailed spacing remain provisional until the complete approved source can be inspected.

## Current implementation increment

Phase: Foundation, limited to source-independent assets while required inputs are blocked.

- Assumptions: user authorization covers routine local engineering; no institutional publication, marks, content or intake approval is inferred.
- Changes: approved CSS tokens, exact proposed goal copy with explicit draft status, source availability checks and focused executable tests.
- Tests: Node's built-in test runner checks missing/empty/alternate reference paths, selected color contrast pairs, and draft-copy status. These tests do not validate a web application or certify accessibility.
- Deferred: Next.js dependencies, full content schema, application shell, page families and scenes until reference and dependency prerequisites can be met. Do not invent dependency versions or a lockfile.

## Evidence and blockers

`design/stitch/` does not exist. All three matching files in `reference/` exist but contain **0 bytes**. There is no HTML, geometry, camera, lighting, animation, interaction logic or referenced asset URL to inspect. The old Phase 1 prototypes are not substitutes for the selected design.

Node is `v22.18.0`; npm.cmd is `10.9.3`. pnpm is unavailable. `npm.cmd view next version --fetch-retries=0 --fetch-timeout=15000 --cache .cache/npm` failed with `EACCES` accessing the package registry. No dependencies were installed or changed. Current versions, advisories, compatibility and licenses remain unverified.

This workspace has no `.git` directory. The requested Git status, remote, branch and log commands reported that it is not a repository. `git ls-remote https://github.com/Jabir281/CVIS.git/` failed to connect. The available GitHub connector also returned `Unknown tool` when repository metadata was requested. Remote history and authentication therefore remain unknown. Do not initialize an unrelated history or push without checking the remote first.

## Approval boundaries that remain

Institutional marks, authoritative content, asset rights, live Join/contact processing, public university-branded deployment, DNS, existing site changes, production cutover and rollback operations remain blocked. Keep any required legacy application workflow as a launch dependency; no replacement intake exists yet.

## Continuation

Supply the complete three exports and associated assets. Restore permitted package-registry and GitHub connectivity in the execution environment. Then inspect the sources, verify dependency versions/advisories, retrieve remote history safely, and continue the already-authorized implementation. No new design selection or ordinary engineering permission is required.
