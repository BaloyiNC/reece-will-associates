# Historical project report — Reece Will Associates Casework

> This report documents an earlier legal-casework prototype direction. The current preview is for Reece Will Associates' accounting and advisory services; see [PRODUCT.md](PRODUCT.md) and [README.md](README.md) for the current scope.

**Status:** stakeholder-demo MVP  
**Project context:** New project scaffold created in an empty folder; no incumbent website source was available to upgrade.  
**Important:** this prototype is not legally compliant, production-ready, or suitable for real client or privileged information.

## Executive summary

The delivered browser prototype demonstrates a focused legal-practice workflow: staff can scan matters and due work, assign a matter at creation, update status, maintain next steps, and publish an explicitly client-visible progress update. A separate client-preview experience shows the client's matter progress and published updates without exposing staff notes or task lists in the interface.

The first release is intentionally not a complete ERP. Billing, accounting, HR, document storage, e-signatures, and integrations are deferred. The jurisdiction, regulatory framework, retention policy, scale, currency, deployment region, and existing firm workflows are unknown and must be established before production design or cost approval.

## Delivered capabilities

- Staff overview with an actionable due-work queue, matter-stage distribution, recent matters, and notification list.
- Searchable matter register with status filtering, reference, client, practice area, lead lawyer, next milestone, and status.
- Matter detail view with status changes, milestone, progress stage, task checklist, staff-only note, and client-update history.
- Task list with due-date ordering, overdue indication, completion/reopen behavior, and owner/matter context.
- Client updates feed and publishing form. The form warns that the message will be visible to the client and cautions against sharing internal analysis or privileged material.
- Client portal preview, selectable synthetic client, matter progress, next milestone, and published updates. Staff-only notes and tasks are omitted from this view.
- New synthetic matter form and CSV export of visible matter fields.
- Local browser persistence, reset-to-seed control, responsive layouts, keyboard-operable controls, semantic landmarks, focus indicators, skip link, and reduced-motion handling.
- Corrected product branding: **Reece Will Associates**.

All preloaded names and matter descriptions are fabricated for demonstration. The sample is not legal advice, a representation of the firm's case mix, or evidence of any real client outcome.

## Scope decisions and assumptions

1. **Initial audience:** firm lawyers and their clients. A firm-wide operational view may later require distinct roles for assistants, partners, finance staff, and administrators.
2. **Initial product boundary:** matter tracking plus intentionally shared client updates; finance and HR are excluded from this MVP.
3. **Client updates:** staff review and deliberately publish each update. This prototype does not implement a separate approval chain, permissions, audit trail, or delivery channel.
4. **Matter progress:** stage labels and percentages are illustrative UX scaffolding, not legal milestones, service promises, or deadline advice.
5. **Prototype persistence:** local storage makes interactions demonstrable on one browser/device only. It is not a shared system of record.
6. **Locale:** jurisdiction, language, date conventions, timezone, and currency are undecided. The UI currently uses browser date localization with English labels and no financial amounts.

## Discovery questions before production

### Firm and operating model

- Where is the firm established, and which jurisdictions, courts, regulators, and professional rules apply?
- How many lawyers, support users, offices, clients, and active matters are expected in year one and over three years?
- Which matter types and workflows should launch first? What are the approved lifecycle stages and variations by practice area?
- Who can open, assign, close, reassign, or report on a matter? Are access restrictions needed for conflicts, sensitive practices, or ethical walls?
- What are the required client-update review/approval rules, expected communication cadence, escalation, and response-time commitments?
- What operational outcomes should be measured: deadline adherence, update latency, matter age, task completion, write-offs, client satisfaction, or staff capacity?

### Data, privacy, and records

- What personal, special-category, financial, or privileged data will be processed, and what lawful basis/notices/consents are required?
- Which data residency regions are permitted? Are cross-border transfers, subprocessors, or client-specific residency restrictions relevant?
- What are retention schedules, legal holds, deletion rules, access requests, and archival/export obligations?
- Which legacy data sources exist? What identifiers, quality issues, duplicate rules, and migration acceptance criteria apply?
- What records must be discoverable/auditable, including who viewed, changed, approved, exported, or disclosed a record?

### Platform and integrations

- What identity provider, MFA policy, device policy, and client identity-verification process are required?
- Which document repository, email/calendar, e-signature, accounting, billing, payments, case-management, or reporting tools are authoritative?
- Which currency/tax rules, accounting basis, invoice approvals, trust-account safeguards, and payment provider obligations apply?
- What accessibility standard and assistive-technology/browser support matrix will be contractual?
- What uptime, support hours, recovery time objective (RTO), recovery point objective (RPO), and business-continuity expectations apply?

## Limitations and non-goals

- There is no backend, API, database, tenant boundary, login, MFA, authorization, or secure client identity.
- The staff/client toggle is a visual preview only. All synthetic records are available to the browser and must be considered public demo content.
- Browser local storage is not encrypted by this app, is not synchronized, can be cleared or modified by the user, and has no managed retention or backup.
- Updates are added immediately to the selected synthetic client's preview. No approval workflow, secure delivery, email/SMS, read receipts, or notification dispatch exists.
- There is no document upload, document repository, version control, e-signature, calendar integration, email integration, time recording, invoice, ledger, payment, HR, trust accounting, conflict check, or legal research capability.
- There is no append-only event/audit history, role administration, matter conflict/ethical-wall control, legal hold, retention automation, workflow configuration, or data export service. CSV download is a local demo utility only.
- Stage names, task timing, percentages, reporting, synthetic user identities, and sample practice areas are placeholders that require firm validation.
- This MVP is not a substitute for legal judgment, compliance review, the firm's official case system, or backup/disaster-recovery controls.

## Production target architecture (proposal)

Use a server-backed, multi-tenant web application with a clearly separated client portal and staff workspace.

1. **Web clients:** accessible responsive staff and client interfaces; role-aware navigation and server-enforced authorization on every read and write. UI hiding is never the security boundary.
2. **Identity:** established OIDC/SAML provider for staff, enforced MFA and conditional access, and a client identity workflow proportionate to risk (e.g. verified invitation and step-up authentication). Short-lived sessions, secure cookies, rate limits, revocation, and recovery procedures.
3. **Application/API:** maintained backend with schema validation, least-privilege service identities, tenant and matter-level policy checks, CSRF protections, secure headers, output encoding, and idempotent audited operations. Client-publication should be a distinct permissioned action.
4. **Data:** managed relational database in an approved region, encryption in transit and at rest with managed key rotation; object storage for documents only after classification, malware scanning, versioning, controlled download links, and retention/legal-hold policy are agreed. Keep secrets in a managed secret store.
5. **Audit and observability:** tamper-resistant business audit events; privacy-minimized application/security logs; alerting for unusual access, exports, authentication failures, and publication events. Avoid logging privileged message bodies unless explicitly justified and approved.
6. **Integrations:** documented adapters, scoped tokens, webhook signature verification, retries/idempotency, reconciliation, and clear source-of-truth ownership. Email/SMS should contain no sensitive case detail; direct users to authenticated portal content.
7. **Operations:** infrastructure-as-code, separate development/staging/production environments, peer-reviewed changes, dependency scanning, SAST/DAST, penetration testing, vulnerability response, incident runbooks, vendor review, and tested release/rollback procedures.
8. **Data lifecycle:** explicit retention schedules and legal holds; controlled import with reconciliation and signoff; export in documented machine-readable formats; verified deletion at contract end including backup expiry.

### Security and privacy controls to validate

- Threat model and data classification, including privilege and confidentiality boundaries.
- Least privilege, staff role separation, matter-level access, ethical walls, joiner/mover/leaver workflows, and periodic access recertification.
- Strong client verification, MFA/step-up for sensitive actions where required, session timeouts, anti-enumeration, rate limiting, and secure account recovery.
- Encryption/key management, secrets management, tenant isolation testing, audit integrity, secure file handling, and safe outbound notification content.
- Privacy notices, data processing agreements, subprocessor list, data minimization, consent/legal basis, access/correction/deletion request handling, breach response, and jurisdiction-specific legal review.
- Secure SDLC, dependency/container scanning, independent penetration test, disaster-recovery exercise, backup restore test, and production change approval.

These are recommended design controls, not controls implemented or independently assessed in this local prototype.

### Accessibility and usability

Use WCAG 2.2 AA as a proposed target, subject to client and jurisdiction requirements. Validate keyboard-only operation, focus order and trapping in dialogs, screen-reader names and status announcements, contrast, zoom/reflow, touch target size, error messaging, reduced motion, date/time readability, and plain-language client communication. Engage disabled users in acceptance testing; automated checks alone are insufficient.

### Backup and disaster recovery

Select RPO/RTO with firm leadership and legal obligations before sizing the service. Establish encrypted, access-separated backups, point-in-time recovery where appropriate, immutable/offline protection against ransomware, regional-failure strategy where residency permits, retention and deletion alignment, monitoring, and documented incident ownership. Perform scheduled restore tests and record evidence; define recovery communications and manual continuity procedures. Backups must not silently defeat deletion/retention commitments.

## Phased roadmap

| Phase | Outcome | Gate to proceed |
|---|---|---|
| 0. Discovery and risk decisions | Confirm jurisdictions, users, workflows, data classes, integrations, retention, accessibility, RTO/RPO, and success measures. | Product owner, privacy/security counsel, and operational owners sign off the scope and requirements. |
| 1. Production foundation | Identity, authorization, tenant/matter boundaries, API/data model, audit, secure deployment pipeline, monitoring, backup, and threat model. | Independent security review and restore/access-control tests pass. |
| 2. Pilot matter workflow | Configurable matter stages, ownership, tasks, milestones, client publication review, audit history, and migration pilot for a limited practice group. | Data reconciliation, user acceptance, training, and go-live readiness approved. |
| 3. Client portal and communications | Verified client onboarding, scoped portal access, notification preferences, safe messaging, accessibility testing, support operations. | Privacy and communication controls signed off; pilot feedback meets agreed thresholds. |
| 4. Integrations and ERP expansion | Prioritized document, calendar/email, e-signature, finance/accounting, and reporting integrations; later assess HR. | Business case, vendor review, controls, reconciliation, and total cost approved per integration. |
| 5. Optimize and scale | Measure adoption, case visibility, deadline management, client experience, performance, and operating cost; refine workflows. | Quarterly outcome, risk, and cost review. |

## Delivery and operating risks

| Risk | Why it matters | Mitigation / owner |
|---|---|---|
| Incorrect access to privileged or opposing-party information | Could expose confidential material or breach professional duties. | Firm risk owner and security lead: threat model, conflict/ethical-wall rules, server-side authorization tests, audit and incident drills. |
| Client sees an internal or inaccurate update | Publication may disclose privileged analysis or create false expectations. | Practice owners: approval policy, plain-language templates, preview-before-send, audit trail, training, and a reliable correction process. |
| Unclear jurisdiction/retention requirements | Could cause unlawful processing, retention, transfer, or deletion. | Legal/privacy counsel: complete discovery and DPIA/impact review before production data. |
| Migration errors or duplicate matters | A wrong client/matter link can cause severe operational and confidentiality harm. | Data owner: profiling, mapping, dry runs, reconciliation totals, exception review, and signed acceptance. |
| Adoption failure / parallel records | Staff may continue using informal channels and leave the system stale. | Product owner: workflow co-design, clear system of record, staged rollout, training, champion network, and adoption measures. |
| Integration outages or drift | Duplicated or missing tasks, contacts, invoices, or documents undermine trust. | IT owner: explicit source of truth, resilient integration patterns, reconciliation, alerting, and manual fallback. |
| Cost and scope growth | “ERP” breadth can make delivery and ongoing support unbounded. | Sponsor: phased scope, prioritized business case, stage gates, contingency, and named budget owner. |
| Supplier/service interruption or exit friction | Could halt work or make records difficult to retrieve. | Procurement/IT: service due diligence, contract/SLA, tested export, backup ownership, exit plan, and portability checks. |

## Financial implications and estimation model

No vendor quotes, local tax rules, currency, user counts, hosting region, or procurement constraints were provided. **No price is quoted here.** Build a bottom-up estimate with local currency, region, assumptions, tax treatment, and confidence range approved by procurement/finance. Distinguish cash spend, internal opportunity cost, one-time implementation, recurring run cost, variable transaction cost, and exit liability.

### One-time cost categories

- Business analysis and discovery workshops; process mapping; regulatory/privacy and data-classification review.
- Service design, accessibility research/testing, visual design, and content/plain-language review.
- Product and engineering implementation, architecture, infrastructure-as-code, CI/CD, environments, automated/manual test development, and project management.
- Security threat modelling, architecture review, privacy impact assessment, legal/professional review, penetration test, remediation, and launch approval.
- Data inventory, cleansing, transformation, deduplication, migration tooling, trial imports, reconciliation, archival, and cutover.
- Integration build and vendor onboarding; identity configuration; data-processing agreements; security/procurement diligence.
- Staff/client onboarding content, role-based training, operational playbooks, change management, and pilot support.
- Initial backup/restore and disaster-recovery design, incident response plan, business-continuity exercise, and vendor exit/export test.
- Contingency sized to unresolved requirements and migration/integration uncertainty.

### Recurring / usage-sensitive cost categories

- Application hosting/compute, database, storage, backup retention, disaster recovery, network/egress, domains, certificates, and environment duplication.
- Monitoring, log retention/search, alerting, incident tooling, vulnerability/dependency scanning, security support, and independent reassessments.
- Staff/client identity seats, MFA, identity verification, support, and account-recovery operations.
- Email/SMS delivery, document storage/processing, malware scanning, e-signature, accounting/payment service fees, and other integration/API usage.
- Managed service, maintenance, patches, upgrades, on-call/support coverage, service desk, account administration, and annual security/privacy/legal reviews.
- Ongoing training, onboarding for new staff/clients, accessibility testing, data governance, retention/legal-hold administration, and audit review.
- Taxes, local duties, data residency/region premiums, currency/FX exposure, and contract indexation.
- Periodic migration/export drills and contract termination, data extraction, independent verification, archival, and verified supplier deletion.

### Estimation worksheet

For each line, collect: `quantity × rate × duration × usage factor`, currency, tax, low/base/high scenario, source/date of rate, owner, and confidence. Key inputs:

| Cost driver | Inputs to collect |
|---|---|
| Discovery/build | Roles and days by discipline; internal vs contracted effort; blended local rates; scope and quality gates. |
| Scale | Staff/client accounts, concurrent users, matters/year, average record size, document volume, retention period, growth, regions, uptime, and environments. |
| Identity/comms | Staff seats, active clients/month, verification/MFA approach, messages by channel, delivery/verification retries, support volume. |
| Migration | Source count, total records/files/GB, data quality, mapping complexity, privileged-data review, and required dual-running period. |
| Integrations | Number/type of systems, vendor/API fees, implementation effort, support contract, and reconciliation requirements. |
| Operations | Support hours, response targets, backup/DR requirements, log retention, security review cadence, and internal service ownership. |
| Risk/exit | Contingency percentage based on uncertainty; contract length/renewal; price indexation; export format/volume; transition and deletion verification. |

Model total cost of ownership by year:

`Year-N TCO = one-time discovery/build/migration + Σ recurring platform, identity, communications, integration, support, training, assurance, tax, and exit-preparation costs for each year`

Create low/base/high scenarios from explicit assumptions, not a single unsupported number. Include contingency as a visible line, not hidden inside vendor estimates. Compare build vs buy only after workflow fit, data residency, audit/export, security, integration, and contractual exit capabilities are scored.

### Break-even and benefit measures

Use a monthly model:

`Net monthly benefit = realizable recovered-capacity value + avoided current spend + evidenced retained/recovered margin − incremental monthly operating cost`

`Break-even when net monthly benefit ≥ 0; indicative payback months = one-time investment ÷ positive net monthly benefit`

Count recovered time as financial benefit only where capacity is actually redeployed or cost is removed; do not assume every saved lawyer hour becomes revenue. Establish a pre-launch baseline and measure matter admin time, update turnaround, time spent finding case status, deadline/task completion, duplicate entry, client inquiries, user adoption, and avoidable existing-system costs. The firm must supply loaded labor costs, billable/redeployed capacity assumptions, current software/vendor costs, transaction volumes, and a decision horizon. Validate benefits after pilot and compare against ongoing support and control costs.

## Handoff and run instructions

See [README.md](README.md) for install, development, build, and demonstration steps. The prototype needs Node.js/npm and is built with React, TypeScript, and Vite. It has no production service or external system integration.
