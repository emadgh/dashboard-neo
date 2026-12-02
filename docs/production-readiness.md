# Scope — Mock Dashboard only
Dashboard Neo is an interactive frontend starter kit for exploring dashboard UI patterns. It is intentionally not an authentication, financial, or enterprise security application. All credentials, sessions, payments, security controls, reports and business records are fictional demo interactions. No real backend, identity provider, database, RBAC enforcement, email delivery or deployment is required for this project.

## Data and persistence
- Product catalog, media, profile, appearance, categories, coupons, calendar, notifications and local activity log persist in browser local storage. Do not enter real private or confidential data. Browser storage can be edited or cleared by the user.
- Login, registration, password reset, email verification, two-factor and security pages are mockups, not security boundaries. The public fixture API is not the editable browser catalog.
- Some historical demo records and text are seeded fixtures; user-entered content is preserved in its original language.

## Quality gates
CI builds, typechecks and runs Playwright in desktop/mobile Chromium. Screenshot artifacts are for visual review; automatic checks are not a guarantee of visual quality, accessibility compliance or actual security. No deployment occurs in CI.
