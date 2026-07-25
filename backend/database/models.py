from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field
from datetime import datetime, timezone

class CampaignBrief(BaseModel):
    game_name: str = Field(..., json_schema_extra={"example": "Royal Match"})
    market: str = Field(default="USA", json_schema_extra={"example": "USA"})
    goal: str = Field(default="User Acquisition / High CTR", json_schema_extra={"example": "Increase installs"})
    target_audience: str = Field(default="Casual Gamers, Puzzle Enthusiasts 25-45", json_schema_extra={"example": "Puzzle gamers"})
    competitor_focus: Optional[List[str]] = Field(default=["Candy Crush", "Homescapes", "Monopoly Go"])
    tone: Optional[str] = Field(default="Engaging, High Urgency, Satisfying")

class AdKnowledgeItem(BaseModel):
    id: str
    game: str
    ad_type: str
    hook: str
    format: str
    ctr_performance: str
    analysis: str
    key_takeaway: str

class ResearchOutput(BaseModel):
    competitor_insights: List[Dict[str, Any]]
    market_trends: List[str]
    winning_patterns: List[str]

class PsychologyOutput(BaseModel):
    user_motivations: List[str]
    emotional_triggers: List[str]
    recommended_framing: str
    target_psychotype: str

class CreativeIdea(BaseModel):
    idea_id: str
    title: str
    hook_concept: str
    format: str
    storyboard: List[str]
    visual_hook_3sec: str

class CopywritingOutput(BaseModel):
    headlines: List[str]
    primary_texts: List[str]
    ctas: List[str]
    localized_angles: List[Dict[str, str]]

class VisualPromptOutput(BaseModel):
    concept_title: str
    image_prompts: List[str]
    video_storyboard_prompts: List[str]
    color_palette: List[str]
    camera_movement: str
    composition_rules: str

class CriticEvaluation(BaseModel):
    hook_score: int = Field(ge=0, le=10)
    creativity_score: int = Field(ge=0, le=10)
    conversion_potential: int = Field(ge=0, le=10)
    brand_safety_score: int = Field(ge=0, le=10)
    total_score: int = Field(ge=0, le=100)
    passed: bool
    strengths: List[str]
    improvement_notes: List[str]

class MarketingBrainState(BaseModel):
    campaign_id: str
    brief: CampaignBrief
    current_agent: str = "research"
    status: str = "initialized"
    logs: List[Dict[str, Any]] = []
    research: Optional[ResearchOutput] = None
    psychology: Optional[PsychologyOutput] = None
    creative: Optional[List[CreativeIdea]] = None
    copywriting: Optional[CopywritingOutput] = None
    visual: Optional[VisualPromptOutput] = None
    evaluation: Optional[CriticEvaluation] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
