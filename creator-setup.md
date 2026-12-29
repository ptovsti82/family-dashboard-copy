# Creator Academy installation
1. Extract this ZIP and upload create.html, Creator-Backend.gs and creator-setup.md to the root of the existing family-dashboard-copy GitHub repository. Update _data/pages.yml with the included version (or add the Create line to your current menu if it differs).
2. Open the existing Family Dashboard Google Sheet > Extensions > Apps Script. Open Code.gs. Append the full contents of Creator-Backend.gs to the END of that same file, preserving existing code. Do this once.
3. Save. Deploy > Manage deployments > edit the existing dashboard web-app deployment > New version > Deploy. Retain its existing URL and permissions.
4. Refresh https://ptovsti82.github.io/family-dashboard-copy/create/. Safe starter templates are available before backend activation; submissions, parent reviews and publishing fail closed until activation.
5. Submit one harmless sample idea, approve it with Parent PIN, start the 15-minute project-specific session, mark it Testing, approve a preset creation, then remove it from the arcade. Avoid including personal data in test ideas.

Security design: existing server-side Family and Parent PIN validation; Parent PIN must be entered for each approval or privileged change. Temporary session tokens are bound to a project, expire after 15 minutes and can be revoked. No AI requests or automated public publishing. Parent reviews and copies an approved prompt to their own AI session, tests in a separate environment, then approves a preset or explicitly reviewed HTTPS link. Draft projects stay in the private Google Sheet. A limited word filter is only a first-pass screen, not a substitute for parent review. This version does not save arbitrary generated HTML, call an AI provider, or provide a direct code upload feature.

Validation: JavaScript syntax checked; mocked backend tests passed for submission, private draft visibility, parent-only operations, project-specific token and revocation, checklist enforcement, malicious URL rejection, and publication/removal. Live browser and Google Apps Script deployment were not verified.

