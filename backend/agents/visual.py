from typing import List
from backend.database.models import CampaignBrief, CreativeIdea, VisualPromptOutput

class VisualAgent:
    def run(self, brief: CampaignBrief, ideas: List[CreativeIdea]) -> VisualPromptOutput:
        concept_title = ideas[0].title if ideas else "Royal Puzzle Challenge"

        image_prompts = [
            (
                "Create a high-converting mobile game ad screenshot: "
                "A dramatic 3D animated royal king in distress trapped behind glowing golden puzzle pins. "
                "Vibrant royal purple and gold lighting, ultra-detailed 4K render, Unreal Engine 5 style, "
                "floating glowing score multiplier '10x', high visual contrast, hyper-engaging mobile UI overlays."
            ),
            (
                "Close-up mobile game ad graphic: A hands-on finger tapping a glowing ruby jewel on a polished 3D puzzle grid. "
                "Magical particle sparks exploding in mid-air, bright saturated colors, crisp studio lighting, depth of field."
            )
        ]

        video_storyboard_prompts = [
            "Shot 1 (0-3s): Fast camera zoom into King Robert's wide eye reaction. Glowing red countdown timer '00:03'.",
            "Shot 2 (3-7s): 60fps smooth physics simulation of pulling pin #2. Lava turns to solid gold ice.",
            "Shot 3 (7-12s): Victory fireworks shower, golden chest opens, 5000 coins cascade toward the screen.",
            "Shot 4 (12-15s): Sleek endcard with glowing green 'INSTALL FREE' button and 5-star rating badge."
        ]

        color_palette = [
            "#FFD700 (Imperial Gold)",
            "#6A0D91 (Royal Purple)",
            "#FF4500 (Urgency Crimson Red)",
            "#00E676 (High-CTR Emerald Green CTA)"
        ]

        return VisualPromptOutput(
            concept_title=concept_title,
            image_prompts=image_prompts,
            video_storyboard_prompts=video_storyboard_prompts,
            color_palette=color_palette,
            camera_movement="Fast 3D Whip-Zoom (0-3s) -> Smooth Macro Pan (3-10s) -> Explosive Particle Shake (10-15s)",
            composition_rules="Rule of thirds center focus on character distress; top 20% reserved for bold hook headline text."
        )

visual_agent = VisualAgent()
