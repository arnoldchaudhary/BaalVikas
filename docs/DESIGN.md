# BaalVikas — Design System (`DESIGN.md`)

Calm, trustworthy, warm **Montessori design system for Nepal** — built for busy teachers on phones (one-hand logging), reassuring parents, and clear school administrators. Meets **WCAG 2.2 AA** contrast and readability standards.

## 1. Visual Direction
- **Tone:** Natural wood, calm paper, sprouting growth — warm, grounded, zero noisy preschool clipart or generic neon AI gradients.
- **Brand Mark:** Minimal geometric **B + sprouting leaf** monogram in deep Montessori teal (`#2E7D6B`) with warm marigold/gold accent (`#F4A91F`), crisp down to `16px`.

## 2. Color Tokens (`client/src/index.css`)
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary | `--primary` | `#2E7D6B` | Primary actions, active nav, brand mark |
| Primary Light | `--primary-light` | `#4CAF96` | Progress fills, gradients |
| Primary Pale | `--primary-pale` | `#E8F5F1` | Soft highlights, active hovers, paid/safe surfaces |
| Accent (Marigold) | `--gold` | `#F4A91F` | Brand dot, partial/reminder highlights |
| Semantic Alert | `--coral` | `#E8614A` | Overdue fees, complaints, allergy/safety alerts |
| Semantic Info | `--sky` | `#4A8CC4` | Teacher role tint, pending states |
| Background | `--bg` | `#FAF8F5` | Warm paper canvas |
| Surface | `--surface` | `#FFFFFF` | Cards, sidebar, modals |
| Subtle Surface | `--surface2` | `#F5F3EF` | Inputs, secondary strips |
| Border | `--border` | `#E8E4DC` | Hairline dividers |
| Text Primary | `--text` | `#1E1C19` | Headings & primary copy |
| Text Secondary | `--text2` | `#5C5849` | Supporting descriptions |
| Text Muted | `--text3` | `#6F695B` (target >= 4.5:1) | Meta labels & timestamps |

## 3. Typography (English + नेपाली)
- **UI & Body:** `'Nunito', 'Noto Sans Devanagari', system-ui, sans-serif` — rounded, friendly, readable in both Latin & Devanagari scripts.
- **Brand Wordmark:** `'Playfair Display', 'Noto Sans Devanagari', serif`
- **Minimum Sizes:** `16px` readable body on forms/mobile, `13–14px` dense admin tables, `11px` uppercase chips max.

## 4. Layout & Interaction Standards
- **One-Hand Teacher Test:** Primary action buttons, attendance toggles, and chat inputs target `>= 44–48px` height on mobile.
- **Privacy by Design:** Zero phone numbers/emails shown in parent-facing chat lists; no cross-child ranking podiums for parents.
- **Local Context:** Display **NPR (`Rs.`)** with Nepali comma grouping (`Rs. 12,500`) and **BS / AD** dual dates everywhere fees, attendance, or notices appear.
- **Accessibility:** Visible `:focus-visible` outlines, keyboard `Esc` / backdrop modal dismiss, never rely on color alone for status (pair icon + text label).
