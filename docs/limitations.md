# Limitations and unsupported features

- **Security:** browser-visible roles and demo account records are mutable. Any non-empty password passes; the text is discarded. Not production authentication.
- **Data:** LocalStorage is per-browser/device, quota-limited, unencrypted, user-editable, and not synchronized. Clearing site data removes local progress. There is no MySQL or transaction/locking guarantee.
- **Exam integrity:** the timer depends on the device clock; results are client-calculated; no server can enforce duration, answer immutability, score validity, or cross-user result ownership.
- **Content:** 110 synthetic sample questions make the full composition flow runnable. The original source has generated/seeded question content and many learning entities not all ported; sample items, legal references and thresholds need expert verification before official use. No licensed or live user dataset was migrated.
- **AI:** no LLM is connected. The UI explains the unavailable external service and does not send prompts or claim generated text is real AI output.
- **File operations:** whole-database JSON import/export is supported locally. Server uploads, large media storage, XLSX/CSV question import/export and email are not implemented.
- **Back-office parity:** local demo CRUD/status workflows are suitable for UI evaluation, but not a multi-user administration system; some source workflow details (content versioning/approvals and extensive import reports) remain partial.
- **Deployment:** workflow is prepared but not executed; no GitHub repository, remote, Pages setting or deployment permission was available in the workspace.
- **Accessibility:** responsive controls and keyboard focus styles are present; this work has not undergone a formal WCAG 2.1 AA audit or assistive-technology certification.
