# Future Development Roadmap

The IBRIZ Financial Technology Dashboard is currently an institutional
preview and will be developed further. This roadmap establishes the
future workstreams for iterative development while preserving the current
functionality and visual identity.

This document does not introduce any new financial, legal, banking, or
regulatory claims. It describes engineering direction only. Approved
financial assumptions, institutional claims, and bilingual copy remain
governed by their existing review process and are not changed by this
roadmap.

## Workstream 1 — Frontend Modularisation

- Gradually divide `app/page.tsx` into reusable institutional components.
- Preserve Arabic RTL and English LTR as separate, controlled presentation
  modes.
- Maintain the existing Saudi Institutional Modernism visual system.
- Preserve accessibility and responsive behaviour.

## Workstream 2 — Financial Model Data Layer

- Separate approved financial assumptions from presentation components.
- Introduce typed financial data models.
- Preserve source references and calculation traceability.
- Do not recalculate or replace approved assumptions without CFO-level
  approval.
- Maintain scenario versioning and auditability.

## Workstream 3 — Institutional Content Management

- Separate qualified-investor materials from target-bank materials.
- Introduce document version control and publication status.
- Prepare for controlled access to confidential documents.
- Keep public information separate from restricted institutional
  information.

## Workstream 4 — Bank-Embedded Architecture

- Prepare modular interfaces for future bank-hosted integration.
- Keep custody evidence, allocated-gold records, reconciliation,
  settlement instructions, and reporting as distinct control domains.
- Do not represent future integrations as confirmed bank appointments or
  regulatory approvals.

## Workstream 5 — Security and Access Control

- Prepare for role-based access control.
- Prepare separate qualified-investor and target-bank environments.
- Introduce secure document delivery and audit logging in later phases.
- Keep credentials and sensitive configuration outside the repository.

## Workstream 6 — Quality and Assurance

- Expand automated tests.
- Add Arabic RTL and English LTR regression checks.
- Add accessibility testing.
- Add financial calculation tests when the financial model becomes
  data-driven.
- Maintain CI validation for every Pull Request.

## Workstream 7 — Deployment Readiness

- Keep the application provider-neutral.
- Do not bind the architecture prematurely to a single hosting provider.
- Document environment-variable requirements when external services are
  introduced.
- Separate preview, staging, and production configurations in future
  phases.
