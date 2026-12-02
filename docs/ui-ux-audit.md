# Dashboard Neo — UI/UX Pro Max source audit (1.4.0)

Baseline: `e3543722f5a91ffe22d06f89faa5d9a7dbf93f8d`. Review of the current Next.js implementation, not the archived standalone index.html. References: installed official [SKILL.md](../.agents/skills/ui-ux-pro-max/SKILL.md), [quick reference](../.agents/skills/ui-ux-pro-max/references/quick-reference.md), [pre-delivery checklist](../.agents/skills/ui-ux-pro-max/references/pro-rules.md), Next.js and shadcn stack CSVs. The skill's Python search CLI was not executed: network DNS in the execution environment prevents cloning the repository. Guidance was applied directly from these source files. No generated design system replaces design.md.

| Area | Finding | Source-level remediation / remaining verification |
|---|---|---|
| Accessibility | Keyboard focus and headings needed consistent semantics, small controls | Skip link, heading roles, explicit focus rings, 44px key controls, semantic status, form ARIA. Browser contrast and keyboard test still required. |
| Touch & responsive | Dense navbar and table controls, long product names, mobile safe areas | Full-width mobile search, wrapping text, bounded scroll regions, safe areas, larger controls. Verify 320/375/768px and landscape, 200% zoom. |
| Navigation | Section state not represented in URL; search ignored on form/account pages | Hash deep links, back/forward via browser history, focus heading on navigation, search only on supported record views. Verify drawer focus return and hash reload. |
| Dashboard | Sample filters could be mistaken for real reporting; low contrast secondary chart line | Explicit sample labels, darker secondary series, textual values and dashed line. Real backend and period aggregation not implemented. |
| Tables | No result recovery, unlimited rows, nonsemantic caption | Shared DataTable caption/column scopes, pagination, reset empty state, larger controls. Verify hide/sort/filter combinations and keyboard horizontal scrolling. |
| Form | Empty fields flagged on first blur, category errors not attached directly, textarea too shallow | Required-field validation on submit, error summary and direct combobox ARIA; taller textarea, 44px options, 16px mobile inputs. Verify keyboard interaction, validation and persistence. |
| Products/inventory | Untracked stock displayed as zero | Distinct untracked status. Verify product creation, duplicate SKU and new record details. |
| Navbar | Unread count and search clearing needed affordances | Contextual status, clear button, count badge expansion, pause/play background control in dashboard and standalone details. Account/logout remain demo without authentication. |
| Cards/motion | Staggered content can be focused while barely visible; continuous background needs user control | Preserve 720ms/160ms requested sequence; complete it immediately when an interactive element receives focus. Official SpotlightCard stays unchanged at restrained v1.3.1 values. Pause via native GradientBlinds prop, persist preference. |
| Drawer/details | Full details already present; focus return needed explicit handling | Preserve one-pass detail structure, focus return to opener, safe-area footer. Verify Vaul focus and Escape in actual browser. |
| Account/placeholder sections | No backend for agents/security/password/payment/reviews/integrations/users | Explicit service status; return action on account placeholders. Do not simulate actual authentication. |
| Style and typography | Maintain existing monochrome glass, Yekan and React Bits | Improve contrast tokens and text size while preserving user-approved style. Do not introduce a second visual theme. |

## QA checklist (not yet executed in a real browser)
- Production build and TypeScript check; verify all runtime imports.
- Desktop, 375px mobile, 320px reflow, landscape and 200% zoom; no whole-page horizontal overflow.
- Keyboard Tab/Shift+Tab, Escape, menu focus return, skip link, back/forward and hash reload.
- Screen reader: title, form errors, unread status, table sorting and chart values.
- Contrast measurement on actual composed glass and all status badges, including Spotlight hover.
- Reduced motion; pause and resume background; ensure no competing timelines and no trapped keyboard focus.
- Product creation and duplicate validation, local-storage failure, pagination and filtering.
- Browser performance profiling (CLS, interaction latency, WebGL) and visual review.
- Draft autosave, actual authentication, real reporting and durable notifications are not implemented. Dark theme is out of current scope.

This is a source review and patch, not a Lighthouse/WCAG certification or a verified visual build.
