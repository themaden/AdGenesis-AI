import pytest
from backend.database.models import CampaignBrief
from backend.graph.workflow import orchestrator
from backend.services.vector_service import vector_service

def test_vector_search():
    results = vector_service.search_similar_ads("puzzle game challenge fail", top_k=2)
    assert len(results) > 0
    assert "data" in results[0]

def test_full_campaign_orchestration():
    brief = CampaignBrief(
        game_name="Royal Match",
        market="USA",
        goal="Increase installs",
        target_audience="Puzzle Enthusiasts"
    )
    state = orchestrator.run_campaign_pipeline(brief)
    
    assert state.status == "completed"
    assert state.research is not None
    assert state.psychology is not None
    assert state.creative is not None
    assert len(state.creative) > 0
    assert state.copywriting is not None
    assert state.visual is not None
    assert state.evaluation is not None
    assert state.evaluation.total_score >= 70
