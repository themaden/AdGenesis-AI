from typing import List
from backend.database.models import CampaignBrief, ResearchOutput, PsychologyOutput, CreativeIdea

class CreativeAgent:
    def run(self, brief: CampaignBrief, research: ResearchOutput, psychology: PsychologyOutput) -> List[CreativeIdea]:
        ideas = [
            CreativeIdea(
                idea_id="concept_01",
                title="The 99% Fail Challenge (Fail + Rescue Hook)",
                hook_concept="Only 1 out of 100 players solves Level 999 before the lava hits the treasure chamber!",
                format="Challenge + Fail + Instant Success Option",
                storyboard=[
                    "0-3s: Player hands tap wrong puzzle tile, screen flashes RED with 'FAIL!' text.",
                    "3-6s: Character looks directly at camera panicked: 'Help me choose!'",
                    "6-10s: Finger taps correct golden tile, royal chest unlocks with explosive coin animation.",
                    "10-15s: Victory music blasts + Download button bounces with 'Play Free Now!'"
                ],
                visual_hook_3sec="Close-up of a desperate royal character trapped behind a glowing puzzle lock with a 5-second countdown timer."
            ),
            CreativeIdea(
                idea_id="concept_02",
                title="ASMR Satisfying Pin Pull Clean-up",
                hook_concept="Watch how smooth this room restoration is... Can you complete it in 3 moves?",
                format="ASMR Audio + High Contrast Visual Transformation",
                storyboard=[
                    "0-3s: Dusty, ruined royal throne room. Finger slides golden pin, releasing sparkling liquid.",
                    "3-7s: Instant crisp clean-up sound effects; dirty room transforms into glowing palace.",
                    "7-12s: Combo chain reaction 5x multiplier appears with glossy jewel popping sounds.",
                    "12-15s: 'Relax Your Mind - Download Royal Match Today'"
                ],
                visual_hook_3sec="Extreme visual transformation from muddy brown to radiant gold within 1.5 seconds."
            )
        ]
        return ideas

creative_agent = CreativeAgent()
