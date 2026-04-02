# 🌌 NebularStream

**NebularStream** is a high-fidelity, dark-themed live streaming platform prototype built with **React**, **Vite**, and **Tailwind CSS v4**. It features the **Kinetic Nebula** design system—a visual language emphasizing deep tonal depth, editorial precision, and intentional asymmetry.

---

## ✨ Key Features

- **🌐 Discovery Feed**: An asymmetric grid layout for trending streams, categories, and recommended creators.
- **📺 Cinematic Stream View**: Immersive video player with glassmorphic OSD controls and a high-density real-time chat panel.
- **🛰️ Creator Studio**: A dedicated "Go Live" dashboard for setup, hardware monitoring, and stream metadata management.
- **🧬 Followed Dash**: A specialized view for tracking active followed creators with pulsing live indicators.
- **🧭 Category Discovery**: Visual-first browsing with large, hover-elevated category tiles.
- **⚙️ Profile Hub**: Technical settings interface for identity management and stream key security.

## 🎨 Design System: Kinetic Nebula

The platform adheres to a strict design philosophy:
- **No-Line Sectioning**: Traditional 1px borders are replaced by background color shifts (`surface` to `surface-container-low`) or `outline-variant/15` ghost borders.
- **Interstellar Glassmorphism**: Multi-layered surfaces with `backdrop-blur-xl` and 10% white overlays for premium depth.
- **Editorial Typography**: Inter-based UI with strict `-0.02em` tracking for headlines and high-density Monospace data layers.
- **Ionizing Gas Interactions**: Subtle outer glows (`shadow-primary/40`) and pulsing animations for core CTAs.

## 🛠️ Technology Stack

- **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using the new `@theme` engine)
- **Icons**: [Lucide React](https://lucide.dev/) (Professional SVG glyphs)
- **Routing**: [React Router 7](https://reactrouter.com/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd livestream-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── layout/       # Shared Header and Sidebar
│   ├── stream/       # StreamCard, VideoPlayer, ChatPanel
│   └── ui/           # Reusable atomic units (Badge)
├── data/             # Mock streamers, categories, and notifications
├── pages/            # Core views (Home, StreamView, GoLive, etc.)
├── types/            # TypeScript interfaces (Stream, User, ChatMessage)
├── App.tsx           # Global routing and layout composition
└── index.css         # Tailwind v4 theme and global design tokens
```

---

## 📄 License

This project is open-source and available under the **MIT License**.

Designed with ❤️ for the Interstellar Streaming Community.
