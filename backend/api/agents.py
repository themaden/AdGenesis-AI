from fastapi import APIRouter

router = APIRouter(prefix="/api/agents", tags=["Agents Status"])

@router.get("/status")
def get_agents_status():
    return {
        "status": "healthy",
        "orchestrator": "LangGraph Engine v1.0",
        "agents": [
            {"id": "research", "name": "Market Research Agent", "role": "Competitor & RAG analysis"},
            {"id": "psychology", "name": "Psychology & Strategy Agent", "role": "User motivation & framing"},
            {"id": "creative", "name": "Creative Idea Agent", "role": "Hook & storyboard concepts"},
            {"id": "copywriting", "name": "Copywriter Agent", "role": "Headlines, body text & CTAs"},
            {"id": "visual", "name": "Visual & Media Agent", "role": "Prompt engineering & composition"},
            {"id": "critic", "name": "Critic & Evaluator Agent", "role": "Quality scoring & iteration"}
        ]
    }
