# 🧭 Geo-Mind: Urban Intent Intelligence

[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Gemini](https://img.shields.io/badge/Gemini-AI-orange?logo=google-gemini&logoColor=white)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**Geo-Mind** is a professional-grade urban intent engine designed to decode your environment using high-fidelity spatial reasoning and Google's Gemini Intelligence. It provides a unique "Editorial" UI for urban exploration and a specialized "Drive Protocol" for hands-free interaction.

![Splash Screen](https://via.placeholder.com/1200x600/0c0c0c/d4af37?text=Geo-Mind+Urban+Intelligence)

## ✨ Core Features

- **🧠 Neural Grounding**: Leverages Gemini Flash for real-time local search and recommendation accuracy.
- **🛰️ Spatial Awareness**: Automatically factors in your geolocation and current environmental context (weather, time of day).
- **🌪️ Drive Protocol**: A dedicated high-contrast, voice-first interface optimized for hands-free use.
- **🎙️ Bimodal Interaction**: Seamlessly switch between tactile (text) and aural (voice) communication modes.
- **💎 Editorial Aesthetics**: A premium design system built on glassmorphism, Italian-inspired typography, and fluid motion.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **AI Core**: Google Gemini SDK (`@google/genai`)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion (via `motion/react`)
- **Icons**: Lucide React
- **Context API**: `wttr.in` (Environmental primitives)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A Google AI Studio API Key ([Get one here](https://aistudio.google.com/))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/geo-mind.git
   cd geo-mind
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env and add your VITE_GEMINI_API_KEY
   ```

4. Launch the engine:
   ```bash
   npm run dev
   ```

## 🏗️ Architecture

```text
src/
├── components/     # High-fidelity UI primitives
├── hooks/          # Spatial and aural logic (Speech, Location)
├── services/       # Core business logic (AI communication)
├── types/          # Centralized data structures
└── index.css       # Design system tokens and layout layers
```

## 📜 License

SPDX-License-Identifier: Apache-2.0

--- 
*Created for the next generation of urban explorers.*
Developed by firaseth - 2026
