# Design System: Kinetic Nebula (stream-app)

This document outlines the design tokens and system specifications for the **Livestream App**, as defined in the Google Stitch project `stream-app`.

## 🌌 Creative North Star
**"The Kinetic Nebula"**
A high-end, editorial experience moving beyond the generic "gamer" aesthetic. It utilizes intentional asymmetry, tonal depth, and glassmorphism to create a cinematic, immersive interface.

---

## 🎨 Color Palette (Dark Mode)

### Core Brand Colors
| Token | Hex Code | Usage |
| :--- | :--- | :--- |
| **Primary** | `#ba9eff` | Main actions, brand highlights |
| **Primary Dim** | `#8455ef` | Hover states, subtle highlights |
| **Secondary** | `#ec63ff` | Accents, gradients |
| **Tertiary (Live)** | `#ff716a` | "LIVE" indicators, urgent status |

### Surface Hierarchy (Nesting)
| Level | Token | Hex Code | Description |
| :--- | :--- | :--- | :--- |
| **Level 0** | `surface` | `#0e0e10` | Main app background |
| **Level 1** | `surface_container_low` | `#131315` | Sidebars, chat areas |
| **Level 2** | `surface_container` | `#19191c` | Standard cards |
| **Level 3** | `surface_container_high` | `#1f1f22` | Modals, elevated cards |
| **Level 4** | `surface_container_highest`| `#262528` | Active/Interaction highlights |

### Typography Colors
| Token | Hex Code | Usage |
| :--- | :--- | :--- |
| **On Surface** | `#f9f5f8` | Primary text |
| **On Surface Variant** | `#adaaad` | Secondary/Muted metadata |
| **Outline** | `#767577` | Subtle borders/dividers (use sparingly) |

---

## ✍️ Typography
- **Primary Font:** `Inter` (Sans-serif)
- **Headlines:** Semi-bold with `-0.02em` tracking for an authoritative, "locked-in" look.
- **Live Data:** Use `Monospace` variants for viewer counts, timestamps, and bitrates.
- **Hierarchy:** Prefer tonal contrast (`On Surface` vs `On Surface Variant`) over shifting font sizes.

---

## 📏 Spacing & Shape
- **Base Spacing Scale:** `2px` (All gaps and padding should be multiples of this).
- **Corner Radius:** `ROUND_FULL` (Pill-shaped) for buttons; `12px` to `16px` for cards.
- **The "No-Line" Rule:** Strictly no 1px solid borders for sectioning. Use background color shifts to define areas.

---

## 🧩 Component Patterns

### Buttons
- **Primary:** Gradient (`Primary` to `Secondary`), pill-shaped, black text.
- **Secondary:** Ghost style with `outline_variant` at 20% opacity.
- **Hover:** Apply a `primary_dim` outer glow (8px blur).

### Glassmorphism
- **For Floating Panels:** 10% white overlay with `12px` backdrop blur.

### Live Indicator
- **Color:** `#ff716a` (Tertiary).
- **Animation:** 2-second pulse scale (1.0 to 1.05).

---

## 📜 Full Design MD
> [!NOTE]
> The full specification can be found in the original Stitch project design document. Key principles include **Intentional Asymmetry** and **Soft Lift** elevation.
