# Geo-Mind Development Guide

This document provides technical details for developers working on the Geo-Mind Intent Intelligence engine.

## 🏗️ Architecture

Geo-Mind follows a modular React architecture:

- **src/components**: Pure functional UI components using Tailwind CSS 4.0.
- **src/hooks**: Encapsulated state logic for Location and Speech services.
- **src/services**: Bridge layer for Google Gemini AI interaction.
- **src/utils**: Pure helper functions for formatting and URL generation.

## 🤖 AI Logic

The application uses **Gemini 2.0 Flash** for its reasoning. Specifically:
- **Grounding**: Utilizes `googleSearchRetrieval` for accurate local business data.
- **Intent Synthesis**: Decodes subjective user prompts into structured JSON.
- **Modality**: Supports `Modality.AUDIO` for high-fidelity TTS (hands-free mode).

## 🚀 Deployment

The project is configured for seamless deployment on **Vercel**:
- `vercel.json` handles the SPA routing.
- `Dockerfile` is provided for containerized environments.

## 🧪 Testing

While the project is in its early growth phase, all new logic should be added as pure functions in `src/utils` to facilitate future unit testing.

## 🎨 Design System

Geo-Mind uses a custom "Editorial" design system:
- **Primary Color**: `#d4af37` (Editorial Gold)
- **Background**: `#0c0c0c` (Soot Black)
- **Typography**: Libre Baskerville (Serif) & Inter (Sans)

---
*Developed for future-forward urban explorers.*
