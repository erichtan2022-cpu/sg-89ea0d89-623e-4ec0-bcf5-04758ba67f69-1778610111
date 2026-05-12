---
title: Design System & Bilingual Infrastructure
status: in_progress
priority: urgent
type: feature
tags: [design-system, i18n, setup]
created_by: agent
created_at: 2026-05-12
position: 1
---

## Notes
Setup foundational design system with Ocean Blue + Sunrise Gold palette, Poppins/Inter fonts, and bilingual switching infrastructure. Critical foundation for all pages.

## Checklist
- [x] Setup globals.css with custom CSS variables for Ocean Blue #1E5AA8 and Sunrise Gold #F4B400
- [x] Configure tailwind.config.ts with Poppins (headings) and Inter (body) from Google Fonts
- [ ] Create LanguageContext for bilingual state management (ID/EN toggle with localStorage)
- [ ] Create LanguageSwitch component for header
- [ ] Create translations utility with all static text for 7 pages (ID + EN)
- [ ] Update SEO component for bilingual meta tags

## Acceptance
- Design tokens accessible via Tailwind classes (bg-primary, text-accent, etc.)
- Language toggle persists preference across page reloads
- All static UI text has ID and EN versions ready