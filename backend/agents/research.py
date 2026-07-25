from backend.database.models import CampaignBrief, ResearchOutput
from backend.services.vector_service import vector_service

class ResearchAgent:
    def run(self, brief: CampaignBrief) -> ResearchOutput:
        # Perform Vector RAG lookup for market & competitor intelligence
        query = f"{brief.game_name} {brief.market} {brief.goal} puzzle game creative"
        similar_ads = vector_service.search_similar_ads(query, top_k=3)

        competitor_insights = []
        for match in similar_ads:
            ad = match["data"]
            competitor_insights.append({
                "competitor": ad["game"],
                "ad_type": ad["ad_type"],
                "winning_hook": ad["hook"],
                "ctr": ad["ctr_performance"],
                "key_takeaway": ad["key_takeaway"]
            })

        market_trends = [
            f"High demand in {brief.market} for instant micro-challenges under 5 seconds",
            "3D vibrant physics animations outperforming 2D static renders by 34%",
            "Fail-state visual hooks drive 2.4x higher conversion than standard gameplay"
        ]

        winning_patterns = [
            "Intentional player mistake in first 3 seconds (The 'Fail Hook')",
            "Ticking clock / Environmental threat rescue (King Nightmare mechanic)",
            "ASMR audio cues on piece matching and reward un-lock"
        ]

        return ResearchOutput(
            competitor_insights=competitor_insights,
            market_trends=market_trends,
            winning_patterns=winning_patterns
        )

research_agent = ResearchAgent()
