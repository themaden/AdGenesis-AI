import uuid
import time
from typing import Dict, Any, Generator
from backend.database.models import CampaignBrief, MarketingBrainState
from backend.agents.research import research_agent
from backend.agents.psychology import psychology_agent
from backend.agents.creative import creative_agent
from backend.agents.copywriter import copywriter_agent
from backend.agents.visual import visual_agent
from backend.agents.critic import critic_agent
from backend.services.memory_service import memory_service

class LangGraphOrchestrator:
    def __init__(self):
        self.nodes = ["research", "psychology", "creative", "copywriting", "visual", "critic"]

    def run_campaign_pipeline(self, brief: CampaignBrief) -> MarketingBrainState:
        campaign_id = f"cmp_{uuid.uuid4().hex[:8]}"
        state = MarketingBrainState(campaign_id=campaign_id, brief=brief)

        # Step 1: Research Agent
        state.current_agent = "research"
        state.logs.append({"timestamp": time.time(), "agent": "Market Research Agent", "message": f"Querying Ad Library RAG for {brief.game_name} competitors in {brief.market}..."})
        state.research = research_agent.run(brief)

        # Step 2: Psychology Agent
        state.current_agent = "psychology"
        state.logs.append({"timestamp": time.time(), "agent": "Psychology Strategy Agent", "message": "Analyzing psychological triggers, motivation archetypes, and frame control..."})
        state.psychology = psychology_agent.run(brief, state.research)

        # Step 3: Creative Idea Agent
        state.current_agent = "creative"
        state.logs.append({"timestamp": time.time(), "agent": "Creative Idea Agent", "message": "Formulating 3-second visual hooks, storyboards, and challenge mechanics..."})
        state.creative = creative_agent.run(brief, state.research, state.psychology)

        # Step 4: Copywriter Agent
        state.current_agent = "copywriting"
        state.logs.append({"timestamp": time.time(), "agent": "Copywriter Agent", "message": "Crafting high-converting headlines, primary text angles, and localized CTAs..."})
        state.copywriting = copywriter_agent.run(brief, state.creative)

        # Step 5: Visual Agent
        state.current_agent = "visual"
        state.logs.append({"timestamp": time.time(), "agent": "Visual & Media Agent", "message": "Generating diffusion/video prompts, color palettes, and camera movement specs..."})
        state.visual = visual_agent.run(brief, state.creative)

        # Step 6: Critic Agent
        state.current_agent = "critic"
        state.logs.append({"timestamp": time.time(), "agent": "Critic & Evaluator Agent", "message": "Evaluating campaign quality, brand alignment, hook strength, and conversion potential..."})
        state.evaluation = critic_agent.evaluate(
            brief, state.research, state.psychology, state.creative, state.copywriting, state.visual
        )

        state.status = "completed"
        state.current_agent = "finished"
        state.logs.append({"timestamp": time.time(), "agent": "System", "message": f"Campaign generated successfully with Quality Score: {state.evaluation.total_score}/100."})

        # Save to memory
        memory_service.save_session(campaign_id, state.model_dump())

        return state

    def stream_campaign_pipeline(self, brief: CampaignBrief) -> Generator[Dict[str, Any], None, None]:
        """Stream execution events step-by-step for real-time frontend visualization."""
        campaign_id = f"cmp_{uuid.uuid4().hex[:8]}"
        state = MarketingBrainState(campaign_id=campaign_id, brief=brief)

        # Step 1: Research
        yield {"step": "research", "status": "running", "message": "🔍 Market Research Agent analyzing competitor ads & top hooks..."}
        time.sleep(0.4)
        state.research = research_agent.run(brief)
        yield {"step": "research", "status": "completed", "output": state.research.model_dump()}

        # Step 2: Psychology
        yield {"step": "psychology", "status": "running", "message": "🧠 Psychology Agent identifying player motivations & emotional triggers..."}
        time.sleep(0.4)
        state.psychology = psychology_agent.run(brief, state.research)
        yield {"step": "psychology", "status": "completed", "output": state.psychology.model_dump()}

        # Step 3: Creative
        yield {"step": "creative", "status": "running", "message": "💡 Creative Idea Agent formulating concept storyboards & 3-sec hook formulas..."}
        time.sleep(0.4)
        state.creative = creative_agent.run(brief, state.research, state.psychology)
        yield {"step": "creative", "status": "completed", "output": [idea.model_dump() for idea in state.creative]}

        # Step 4: Copywriting
        yield {"step": "copywriting", "status": "running", "message": "✍️ Copywriter Agent drafting high-CTR headlines & CTA variations..."}
        time.sleep(0.4)
        state.copywriting = copywriter_agent.run(brief, state.creative)
        yield {"step": "copywriting", "status": "completed", "output": state.copywriting.model_dump()}

        # Step 5: Visual
        yield {"step": "visual", "status": "running", "message": "🎨 Visual & Media Agent building Midjourney/Flux image & video prompts..."}
        time.sleep(0.4)
        state.visual = visual_agent.run(brief, state.creative)
        yield {"step": "visual", "status": "completed", "output": state.visual.model_dump()}

        # Step 6: Critic
        yield {"step": "critic", "status": "running", "message": "⚖️ Critic Agent scoring campaign on Hook, Brand, and Conversion potential..."}
        time.sleep(0.4)
        state.evaluation = critic_agent.evaluate(
            brief, state.research, state.psychology, state.creative, state.copywriting, state.visual
        )
        yield {"step": "critic", "status": "completed", "output": state.evaluation.model_dump()}

        state.status = "completed"
        memory_service.save_session(campaign_id, state.model_dump())
        yield {"step": "finished", "status": "done", "campaign_id": campaign_id, "final_state": state.model_dump()}

orchestrator = LangGraphOrchestrator()
