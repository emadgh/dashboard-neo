# Production boundaries
The starter kit is a frontend/demo system, not a production authentication or authorization implementation. /api/demo/catalog exposes public fixture data only; it is not connected to the mutable browser catalog. Never put customer information or passwords in these fixtures. Authentication pages intentionally do not transmit or store passwords. 
Before deployment with real information:
- Choose an identity provider, database and storage service. Implement server-side sessions, password reset and email verification with that provider, rate limiting, CSRF protections, role-based authorization on every API and server action, server-side validation and migrations.
- Replace local storage data with server repositories; use access-controlled object storage for media and an append-only server audit log.
- Translate the entire UI before claiming language support; the direction toggle currently changes direction only.
- Set required branch checks after CI passes; configure deployment environment and secrets in GitHub settings. CI does not deploy.
- Run accessibility and visual tests in addition to smoke tests; local browser performance and security review are required.
