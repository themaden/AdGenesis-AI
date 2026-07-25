# 🧠 Multi-Agent Marketing Brain (AI Creative Director & Virtual Agency)

> **Senior AI Engineer Level Architecture** • Autonomous Multi-Agent Ensemble built with **LangGraph**, **FastAPI**, **Qdrant Vector RAG**, **Evaluation Matrix**, and a **Next.js 14 Glassmorphism Dashboard**.

---

## 🌟 Executive Overview

**Multi-Agent Marketing Brain** elevates AI application development from basic prompt wrapping to a **production-grade AI Engineering system**. It simulates a full-cycle virtual marketing creative studio composed of **6 specialized AI agents** that autonomously collaborate to analyze market trends, extract human psychological motivators, construct high-converting creative concepts, write copy variations, engineer visual diffusion prompts, and critically score output quality before final delivery.

### Why this architecture matters:
- **LangGraph Multi-Agent Engine**: Replaces simple linear chains with a stateful node graph supporting conditional branching, fallback loops, and step streaming.
- **RAG Vector Memory**: Prevents hallucinated marketing concepts by retrieving top-performing competitor ad teardowns (Candy Crush, Homescapes, Royal Match, Monopoly GO) from Qdrant vector storage.
- **Automated Quality Evaluation**: Employs a Critic Agent that scores campaigns across 4 core metrics (Hook Strength, Creativity, Conversion Potential, Brand Safety) and enforces quality thresholds before approval.
- **Real-Time Interactive UI**: Built with Next.js 14 dark mode glassmorphic design, featuring a live graph state visualizer, streaming log terminal, creative asset cards, and vector database search explorer.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User([User / Performance Marketer]) --> Dashboard[Next.js 14 Dashboard]
    Dashboard -->|REST / SSE Event Stream| Backend[FastAPI Core Backend]
    Backend --> Orchestrator[LangGraph Agent Engine]
    
    subgraph Agent Ensemble
        Orchestrator --> A1[1. Market Research Agent]
        Orchestrator --> A2[2. Psychology & Strategy Agent]
        Orchestrator --> A3[3. Creative Idea Agent]
        Orchestrator --> A4[4. Copywriter Agent]
        Orchestrator --> A5[5. Visual & Media Agent]
        Orchestrator --> A6[6. Critic & Evaluator Agent]
    end
    
    A1 <--> Qdrant[(Qdrant Vector DB / Ad Knowledge Base)]
    Orchestrator <--> Memory[(PostgreSQL / Session Memory)]
    
    A6 -->|Score >= 70 / Approved| Output[Final Creative Package]
    A6 -.->|Score < 70 / Refine Loop| A3
```

---

## 🤖 The 6-Agent Creative Ensemble

| # | Agent Name | Role & Responsibility | Model Stack | Output Key |
|---|------------|------------------------|-------------|------------|
| 1 | **Market Research Agent** | Vector search over competitor ads, winning hooks & market benchmarks | Gemini 1.5 / GPT-4o + Vector RAG | Competitor insights, trend patterns |
| 2 | **Psychology & Strategy Agent** | Extracts core user motivations, emotional triggers & frame control strategy | Claude 3.5 Sonnet | Motivation archetypes, emotional hooks |
| 3 | **Creative Idea Agent** | Formulates 3-second visual hooks, 15s storyboards & challenge mechanics | GPT-4o / Gemini 1.5 | Storyboards, fail-hook formulas |
| 4 | **Copywriter Agent** | Generates headlines, primary body copy, localized variants & CTAs | GPT-4o | Headline bank, localized copy |
| 5 | **Visual & Media Agent** | Engineers Midjourney/Flux/Veo visual prompts, camera motion & color swatches | Gemini Vision / Midjourney | Image & video prompts, camera specs |
| 6 | **Critic & Evaluator Agent** | Evaluates outputs across 4 quality metrics & provides actionable feedback | Evaluation Matrix | Metric scores (0-100), pass/fail signal |

---

## 🧠 Memory & Vector RAG Pipeline

The system incorporates dual-layer memory storage:

1. **Short-Term Session Memory (PostgreSQL / Redis)**:
   - Stores real-time campaign states, brief parameters, and step logs per execution run.
2. **Long-Term Knowledge Memory (Qdrant Vector DB)**:
   - Contains indexed embeddings of winning mobile game creative teardowns.
   - When a brief for *"Royal Match"* is submitted, the **Market Research Agent** executes cosine similarity searches to retrieve competitor winning patterns (e.g. *99% fail hooks*, *ASMR pin pulls*, *character rescue dilemmas*).

```json
{
  "query": "Puzzle challenge fail hook",
  "top_matches": [
    {
      "game": "Royal Match",
      "hook": "Save King Robert before the lava reaches the throne!",
      "ctr": "8.2% Top CTR",
      "takeaway": "Ticking countdown timer maximizes impulse downloads."
    }
  ]
}
```

---

## ⚖️ Evaluation & Quality Loop

The **Critic & Evaluator Agent** acts as an internal quality filter. It evaluates campaign packages on four 10-point scales:
- **Hook Strength (0-10)**: Evaluates 0-3s visual tension & impulse response.
- **Creativity & Novelty (0-10)**: Measures formula freshness vs. overused tropes.
- **Conversion Potential (0-10)**: Assesses clarity of Call to Action (CTA) & IQ validation.
- **Brand Alignment (0-10)**: Ensures visual safety and non-misleading brand representations.

Total Score Formula:
$$\text{Total Score} = \left( \frac{\text{Hook} + \text{Creativity} + \text{Conversion} + \text{Brand}}{40} \right) \times 100$$

If the score falls below **70/100**, the LangGraph state machine automatically triggers a conditional loop back to the **Creative Idea Agent** for refinement.

---

## 💻 Tech Stack & Directory Structure

```text
AdGenesis AI / Multi-Agent Marketing Brain
├── backend/
│   ├── main.py                  # FastAPI Application & SSE Streaming Entrypoint
│   ├── config.py                # Environment & System Settings
│   ├── api/
│   │   ├── campaign.py          # Campaign generation & streaming routes
│   │   ├── knowledge.py         # Vector RAG search endpoints
│   │   └── agents.py            # Agent health & introspection
│   ├── agents/                  # The 6 Specialized Agent Implementations
│   │   ├── research.py
│   │   ├── psychology.py
│   │   ├── creative.py
│   │   ├── copywriter.py
│   │   ├── visual.py
│   │   └── critic.py
│   ├── graph/
│   │   └── workflow.py          # LangGraph State Graph & Orchestrator
│   ├── services/
│   │   ├── vector_service.py    # Qdrant / Cosine Vector RAG Engine
│   │   └── memory_service.py    # Short-term session & brand memory
│   ├── database/
│   │   ├── models.py            # Pydantic Schemas & Domain Models
│   │   └── seed_data.py         # Mobile Ad Knowledge Base Seed Data
│   └── tests/
│       └── test_pipeline.py     # Automated backend pipeline test suite
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx             # Main Next.js Dashboard Page
│   │   ├── layout.tsx           # Dark theme root layout & Outfit typography
│   │   └── globals.css          # Glassmorphic CSS design system
│   ├── components/
│   │   ├── BriefForm.tsx        # Campaign brief configuration form
│   │   ├── AgentGraphVisualizer.tsx # Live LangGraph flow node state visualizer
│   │   ├── LiveStreamFeed.tsx   # Real-time SSE streaming log terminal
│   │   ├── CreativePackageView.tsx # Output package inspector (Copy, Prompts, Storyboards)
│   │   ├── RagExplorer.tsx      # Vector DB similarity search explorer
│   │   └── AgentEnsembleStatus.tsx # Introspection panel for the 6 AI agents
│   └── package.json
│
├── docker-compose.yml           # Fullstack Docker Orchestration
├── requirements.txt
└── README.md
```

---

## 🚀 How to Run Locally

### Option A: Running with Python & Node.js

#### 1. Start FastAPI Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Run FastAPI server
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```
The API documentation will be accessible at `http://localhost:8000/docs`.

#### 2. Start Next.js Frontend
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Next.js dev server
npm run dev
```
Open `http://localhost:3000` in your web browser.

---

### Option B: Running with Docker Compose (Production Setup)

To spin up the entire production stack (FastAPI Backend, Next.js Frontend, Qdrant Vector DB, and Redis Queue):

```bash
docker-compose up --build
```

---

## 🧪 Running Automated Tests

Verify full agent pipeline execution and vector RAG retrieval:

```bash
python -m pytest backend/tests/test_pipeline.py
```

---

## 🚀 Enterprise Scalability Roadmap (Dream Games Blueprint)

For high-scale enterprise deployments handling thousands of ad iterations daily:

1. **Distributed Async Execution**: Integrated **Celery + Redis** worker nodes for long-running multimodal rendering (Stable Diffusion / Sora / Veo video rendering).
2. **Observability & Tracing**: **LangSmith** and **OpenTelemetry** integration for detailed token usage tracking, cost analytics, and latency profiling per agent node.
3. **Multi-Tenant Memory**: Qdrant collection partitioning per game title with strict isolation rules.
4. **Kubernetes Deployment**: Auto-scaling pod groups for heavy agent evaluation loads.

---

## 📜 Modular Commit History

- `init: Project setup and architectural foundation`
- `feat(backend): Implement 6-Agent LangGraph Orchestrator & State Graph`
- `feat(memory): Implement Qdrant RAG vector database & Ad Library knowledge service`
- `feat(evaluator): Implement Critic Agent scoring matrix & quality feedback loop`
- `feat(frontend): Create Next.js Dashboard UI with modern dark mode design system`
- `feat(ui): Implement interactive Agent Workflow visualizer & live stream feed`
- `feat(media): Add multi-modal visual prompt mockups & creative asset generator`
- `docs: Complete comprehensive production README with architecture diagrams and scalability guide`
