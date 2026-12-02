# shadcn migration — v1.8

## Component ownership
| UI pattern | Implementation |
| --- | --- |
| Exclusive preferences | React Bits JellyRadio, shared OptionRadio adapter |
| Multi-selection | shadcn Checkbox / DropdownMenuCheckboxItem |
| Range values | shadcn Slider |
| Form field labels and validation | shadcn Field, FieldLabel, FieldDescription, FieldError, FieldGroup |
| Search and password actions | shadcn InputGroup |
| Dialog and confirm | shadcn Dialog / AlertDialog |
| Details and navigation overlays | existing shadcn Drawer |
| Feedback | shadcn Alert, Empty, Skeleton, Sonner |
| Disclosure | shadcn Accordion / Collapsible |
| Native folder selection | shadcn NativeSelect |
| Cards, charts, tables | existing shadcn components + React Bits effects |

Domain logic (table sorting/filtering/export/editing, media storage, catalog, mock data, localization, appearance store) is not a primitive and remains in the project. Official React Bits micro interactions are intentionally retained where they are already part of product form design. No global preset overwrite. Local RTL/theme adapters preserve the existing identity.

## Skill installation
The official shadcn skill guide and text references are checked into .agents/skills/shadcn. CLI execution is unavailable in the authoring container due to DNS restrictions; use `npx skills add shadcn/ui` in a local checkout to install all skill assets and agent-specific links. No claim is made that the CLI was executed. Registry sources were imported directly as a fallback and adapted for aliases/theme. This is not a claim of exhaustive design-system compliance; review remaining page-specific composition and visual QA in the browser.
