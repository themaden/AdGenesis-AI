from fastapi import APIRouter, Query
from backend.services.vector_service import vector_service

router = APIRouter(prefix="/api/knowledge", tags=["RAG Knowledge"])

@router.get("/search")
def search_knowledge(q: str = Query(..., description="Query string for Ad Library RAG")):
    results = vector_service.search_similar_ads(q, top_k=5)
    return {"query": q, "results": results}

@router.get("/all")
def get_all_knowledge():
    return {"ad_library": vector_service.knowledge_base}
