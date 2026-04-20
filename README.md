# 🧭 Geo-Mind: High-Fidelity Urban Intelligence

[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Gemini](https://img.shields.io/badge/Gemini-AI-orange?logo=google-gemini&logoColor=white)](https://ai.google.dev/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

**Geo-Mind** is a professional-grade urban discovery engine designed to decode complex spatial intent. By synthesizing live environmental telemetry, high-fidelity spatial reasoning, and Google's Gemini Intelligence, it transforms how you interface with your surroundings.

![Geo-Mind Preview](https://via.placeholder.com/1200x600/0c0c0c/d4af37?text=Geo-Mind+Urban+Intelligence+System)

## 💎 Core Pillars

### 🧠 Intent Synthesis
Unlike traditional keyword search, Geo-Mind understands the *why* behind your destination. Powered by **Gemini 2.0 Flash**, it interprets subjective nuances like "study-friendly vibes" or "clandestine late-night architecture."

### 🌪️ Drive Protocol (Aural Tasking)
A specialized, hands-free interface designed for motion. Utilizing high-fidelity Text-to-Speech and Speech-to-Text, Drive Protocol allows for safe, voice-only interaction during transit.

### 🛰️ Spatial Grounding
Leverages Google Maps grounding and `wttr.in` telemetry to factor in real-time context:
- **Weather Awareness**: Prioritizes indoor sanctuaries during rain or garden terraces on sunny days.
- **Geospatial Precision**: Automatically locks context based on your precise urban coordinates.

## 🏗️ Technical Architecture

```text
geo-mind/
├── .github/workflows/  # CI/CD Automation
├── public/             # Static Assets (Favicons, Manifests)
├── src/
│   ├── components/     # Atomic UI Components
│   ├── hooks/          # Spatial & Aural Logic (Speech, Location)
│   ├── services/       # AI Infrastructure (Gemini API)
│   ├── types/          # Strict TypeScript Definitions
│   └── utils/          # Pure Helpers & Formatters
├── Dockerfile          # Containerization Profile
└── vercel.json         # Intelligence-aware Deployment
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Google AI Studio API Key ([Get one here](https://aistudio.google.com/))

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/firaseth/geo-mind.git
   cd geo-mind
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup Environmental Variables:
   ```bash
   cp .env.example .env
   # Add your VITE_GEMINI_API_KEY to .env
   ```
4. Execute:
   ```bash
   npm run dev
   ```

## 📜 License
SPDX-License-Identifier: Apache-2.0

---
*Created by [firaseth] — 2026. For the next generation of urban explorers.*
