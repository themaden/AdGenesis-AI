import json
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from backend.database.models import CampaignBrief, MarketingBrainState
from backend.graph.workflow import orchestrator
from backend.services.memory_service import memory_service

router = APIRouter(prefix="/api/campaign", tags=["Campaign"])

@router.post("/generate", response_model=MarketingBrainState)
def generate_campaign(brief: CampaignBrief):
    try:
        return orchestrator.run_campaign_pipeline(brief)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate/stream")
def stream_campaign(brief: CampaignBrief):
    def event_generator():
        for event in orchestrator.stream_campaign_pipeline(brief):
            yield f"data: {json.dumps(event)}\n\n"
    return StreamingResponse(event_generator(), media_type="text/event-stream")

@router.get("/{campaign_id}")
def get_campaign(campaign_id: str):
    session = memory_service.get_session(campaign_id)
    if not session:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return session
