# Blogy AI Blog Generation Engine - Bizmark'26

Premium AI-powered blog generation pipeline built for the **Bizmark'26 hackathon (Prompt & Profit)**.

## 🚀 Overview

Blogy is a full-stack SEO engine that automates keyword clustering, SERP gap analysis, and multi-stage blog generation (Intent → Outline → SEO → Humanize → GEO).

### Key Features
- **Keyword Engine**: Cluster keywords by intent (Transactional, Informational, etc.)
- **SERP Analyzer**: Identify content gaps and structural opportunities vs. Top 10 rankings.
- **AI Pipeline**: 6-stage generation powered by Claude (Anthropic).
- **SEO Validator**: Real-time scoring for readability, GEO-readiness, and snippet probability.

---

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Environment Configuration
1. Rename `.env.example` to `.env` in the root directory.
2. Add your **Anthropic API Key**:
   ```env
   ANTHROPIC_API_KEY=sk-ant-api03-...
   ```

### 3. Installation
Install dependencies for both frontend and backend:
```bash
npm run install:all
```

### 4. Running the Application
Start both the server and client concurrently:
```bash
npm run dev
```
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

---

## 📂 Project Structure

- `/client`: Vite + React frontend (Premium Glassmorphic Dashboard)
- `/server`: Express.js backend (AI Pipelines & SEO Logic)
- `/server/src/modules`: Core AI logic (blog generation, SEO audit, clustering)

---

## 📊 Deliverables (Part 3)

Two high-quality, SEO-optimized blogs have been pre-generated and published as per the hackathon requirements:
1. **Blog 1**: *Blogy – Best AI Blog Automation Tool in India* (Brand Authority)
2. **Blog 2**: *How Blogy is Disrupting Martech* (Thought Leadership)

Both are available in the **Blog Preview** section of the dashboard with full validation reports.

---

Built with ✨ for Bizmark'26.
