from typing import Dict, Any, List, Optional

class MemoryService:
    def __init__(self):
        self.session_memory: Dict[str, Dict[str, Any]] = {}
        self.brand_rules: Dict[str, List[str]] = {
            "default": [
                "Always hook the viewer in the first 3 seconds",
                "Ensure high visual contrast and satisfying game feedback",
                "Maintain clear call to action (CTA) at the end",
                "Avoid negative brand sentiment or misleading hardcore mechanics"
            ]
        }

    def save_session(self, campaign_id: str, state_data: Dict[str, Any]):
        self.session_memory[campaign_id] = state_data

    def get_session(self, campaign_id: str) -> Optional[Dict[str, Any]]:
        return self.session_memory.get(campaign_id)

    def get_brand_rules(self, game_name: str) -> List[str]:
        return self.brand_rules.get(game_name.lower(), self.brand_rules["default"])

memory_service = MemoryService()
