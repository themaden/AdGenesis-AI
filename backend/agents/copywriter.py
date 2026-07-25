from typing import List
from backend.database.models import CampaignBrief, CreativeIdea, CopywritingOutput

class CopywriterAgent:
    def run(self, brief: CampaignBrief, ideas: List[CreativeIdea]) -> CopywritingOutput:
        headlines = [
            f"Can you beat level 999 in {brief.game_name}?",
            "99% of players fail this puzzle. Can you solve it?",
            "Save the King before time runs out! 👑⚡",
            "The most satisfying puzzle game of 2026!"
        ]

        primary_texts = [
            f"Think you have high IQ? Test your puzzle solving speed in {brief.game_name}. Over 10,000 satisfying levels with zero mandatory ads!",
            "Help King Robert rebuild his glorious kingdom! Solve addicting Match-3 puzzles, unlock royal chambers, and outsmart your friends.",
            "No Wifi? No Problem! Play the world's favorite puzzle adventure completely offline."
        ]

        ctas = [
            "Play Now",
            "Try Level 999 Free",
            "Install & Play Free",
            "Save the King Now!"
        ]

        localized_angles = [
            {"region": "US/UK", "angle": "Direct IQ Challenge & Fast-Paced Action"},
            {"region": "DE/FR", "angle": "Relaxing Brain Exercise & Strategic Mastery"},
            {"region": "JP/KR", "angle": "High Aesthetic Royalty & Cute Character Rescue"}
        ]

        return CopywritingOutput(
            headlines=headlines,
            primary_texts=primary_texts,
            ctas=ctas,
            localized_angles=localized_angles
        )

copywriter_agent = CopywriterAgent()
