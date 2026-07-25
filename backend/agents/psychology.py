from backend.database.models import CampaignBrief, ResearchOutput, PsychologyOutput

class PsychologyAgent:
    def run(self, brief: CampaignBrief, research: ResearchOutput) -> PsychologyOutput:
        user_motivations = [
            "Need for instant cognitive validation ('I am smarter than average')",
            "Empathy and urgent rescue instinct driven by visual character distress",
            "Satisfaction of order creation from chaotic or broken states (ASMR puzzle solution)"
        ]

        emotional_triggers = [
            "Frustration turning into triumph",
            "Urgency / Time pressure (Ticking clock)",
            "Curiosity: 'Can I do better than this player?'"
        ]

        recommended_framing = (
            f"Position {brief.game_name} not just as a game, but as an elite brain test where "
            "the viewer feels compelled to correct a blatant error shown on screen within 3 seconds."
        )

        return PsychologyOutput(
            user_motivations=user_motivations,
            emotional_triggers=emotional_triggers,
            recommended_framing=recommended_framing,
            target_psychotype="Achiever & Problem Solver"
        )

psychology_agent = PsychologyAgent()
