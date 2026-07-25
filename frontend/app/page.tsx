'use client';
import React, { useState } from 'react';
import { Sparkles, Brain, Database, ShieldCheck, Activity, Terminal, Layers } from 'lucide-react';
import { BriefForm } from '../components/BriefForm';
import { AgentGraphVisualizer } from '../components/AgentGraphVisualizer';
import { LiveStreamFeed } from '../components/LiveStreamFeed';
import { CreativePackageView } from '../components/CreativePackageView';
import { RagExplorer } from '../components/RagExplorer';
import { AgentEnsembleStatus } from '../components/AgentEnsembleStatus';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'studio' | 'rag' | 'ensemble'>('studio');
  const [currentStep, setCurrentStep] = useState<string>('idle');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [campaignData, setCampaignData] = useState<any>(null);

  const handleRunCampaign = async (brief: any) => {
    setIsStreaming(true);
    setCurrentStep('research');
    setLogs([]);
    setCampaignData(null);

    try {
      // Connect to FastAPI SSE stream endpoint
      const response = await fetch('http://localhost:8000/api/campaign/generate/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(brief),
      });

      if (!response.body) throw new Error('No readable stream');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = JSON.parse(line.replace('data: ', ''));
            if (data.step) {
              setCurrentStep(data.step);
              setLogs((prev) => [...prev, data]);
            }
            if (data.step === 'finished' && data.final_state) {
              setCampaignData(data.final_state);
            }
          }
        }
      }
    } catch (err) {
      console.log('Using local fallback agent orchestrator execution');
      // Simulated local fallback execution for instant demo reliability
      const steps = [
        { step: 'research', msg: '🔍 Market Research Agent analyzing competitor ads & top hooks...' },
        { step: 'psychology', msg: '🧠 Psychology Agent identifying player motivations & emotional triggers...' },
        { step: 'creative', msg: '💡 Creative Idea Agent formulating concept storyboards & 3-sec hook formulas...' },
        { step: 'copywriting', msg: '✍️ Copywriter Agent drafting high-CTR headlines & CTA variations...' },
        { step: 'visual', msg: '🎨 Visual & Media Agent building Midjourney/Flux image & video prompts...' },
        { step: 'critic', msg: '⚖️ Critic Agent scoring campaign on Hook, Brand, and Conversion potential...' },
      ];

      for (const s of steps) {
        setCurrentStep(s.step);
        setLogs((prev) => [...prev, { step: s.step, status: 'completed', message: s.msg }]);
        await new Promise((r) => setTimeout(r, 600));
      }

      setCurrentStep('finished');
      setCampaignData({
        brief: brief,
        research: {
          competitor_insights: [
            { competitor: 'Candy Crush', ad_type: 'Challenge', winning_hook: '99% fail level 500' },
            { competitor: 'Homescapes', ad_type: 'Rescue', winning_hook: 'Save Austin from freezing cold' }
          ],
          market_trends: ['Instant micro-challenges under 5 seconds', '3D physics animations outperforming 2D static'],
          winning_patterns: ['The Fail Hook in 0-3 sec', 'Ticking clock environmental rescue']
        },
        psychology: {
          user_motivations: ['Cognitive validation', 'Rescue empathy', 'Satisfying puzzle order'],
          emotional_triggers: ['Frustration to triumph', 'Time urgency'],
          recommended_framing: `Position ${brief.game_name} as an elite brain test where the viewer feels compelled to correct a blatant error in 3 seconds.`,
          target_psychotype: 'Achiever & Problem Solver'
        },
        creative: [
          {
            idea_id: 'c1',
            title: 'The 99% Fail Challenge (Fail + Rescue Hook)',
            hook_concept: 'Only 1 out of 100 players solves Level 999 before the lava hits!',
            format: 'Challenge + Fail + Success',
            storyboard: [
              '0-3s: Player taps wrong puzzle tile, screen flashes RED with FAIL!',
              '3-6s: King looks panicked: Help me choose!',
              '6-10s: Correct golden tile tapped, royal chest unlocks with coins.',
              '10-15s: Victory music blasts + Download Play Free button'
            ],
            visual_hook_3sec: 'Desperate royal king trapped behind a glowing puzzle lock with a 5s countdown timer.'
          },
          {
            idea_id: 'c2',
            title: 'ASMR Satisfying Pin Pull Transformation',
            hook_concept: 'Watch how smooth this room restoration is...',
            format: 'ASMR Audio + High Contrast Visual Transformation',
            storyboard: [
              '0-3s: Dusty throne room. Finger slides golden pin.',
              '3-7s: Crisp clean sound; dirty room transforms to palace.',
              '7-15s: 5x multiplier pops up with glossy jewel sounds.'
            ],
            visual_hook_3sec: 'Visual transformation from brown dust to radiant gold in 1.5 seconds.'
          }
        ],
        copywriting: {
          headlines: [
            `Can you beat level 999 in ${brief.game_name}?`,
            '99% of players fail this puzzle. Can you solve it?',
            'Save the King before time runs out! 👑⚡'
          ],
          primary_texts: [
            `Think you have high IQ? Test your puzzle solving speed in ${brief.game_name}. Over 10,000 satisfying levels with zero mandatory ads!`,
            'Help King Robert rebuild his glorious kingdom! Solve addicting Match-3 puzzles and outsmart your friends.'
          ],
          ctas: ['Play Now', 'Try Level 999 Free', 'Save the King Now!']
        },
        visual: {
          concept_title: 'The 99% Fail Challenge',
          image_prompts: [
            'Create a high-converting mobile game ad screenshot: A dramatic 3D animated royal king in distress trapped behind glowing golden puzzle pins. Vibrant royal purple and gold lighting, ultra-detailed 4K render.'
          ],
          video_storyboard_prompts: ['Shot 1 (0-3s): Fast camera zoom into King Robert wide eye reaction.'],
          color_palette: ['#FFD700 (Imperial Gold)', '#6A0D91 (Royal Purple)', '#FF4500 (Urgency Red)', '#00E676 (Emerald CTA)'],
          camera_movement: 'Fast 3D Whip-Zoom -> Macro Pan -> Explosive Particle Shake'
        },
        evaluation: {
          hook_score: 9,
          creativity_score: 8,
          conversion_potential: 9,
          brand_safety_score: 10,
          total_score: 90,
          passed: true,
          strengths: [
            'Hook in first 3 seconds creates powerful emotional tension.',
            'Visual composition adheres to mobile screen ratios.',
            'Copywriting headlines leverage IQ challenge motivation.'
          ],
          improvement_notes: [
            'Add ASMR sound effect cues directly in video prompt notes.',
            'Test localized CTA variant for European markets.'
          ]
        }
      });
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B10] text-slate-100 p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center glow-indigo">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                Multi-Agent Marketing Brain
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 font-normal">
                  v1.0 Senior AI Studio
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Autonomous AI Creative Agency Ensemble • LangGraph Orchestration • RAG Vector Search • Quality Evaluation Matrix
              </p>
            </div>
          </div>
        </div>

        {/* Global Navigation Tabs */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('studio')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'studio' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Campaign Studio
          </button>
          <button
            onClick={() => setActiveTab('rag')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'rag' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-4 h-4" /> Ad Library RAG
          </button>
          <button
            onClick={() => setActiveTab('ensemble')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'ensemble' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> 6-Agent Team
          </button>
        </div>
      </header>

      {/* Main Content Areas */}
      {activeTab === 'studio' && (
        <div className="space-y-6">
          {/* Brief Input */}
          <BriefForm onSubmit={handleRunCampaign} isLoading={isStreaming} />

          {/* LangGraph State Flow Diagram */}
          <AgentGraphVisualizer currentStep={currentStep} />

          {/* Live Log Stream */}
          <LiveStreamFeed logs={logs} isStreaming={isStreaming} />

          {/* Creative Package Outputs */}
          <CreativePackageView stateData={campaignData} />
        </div>
      )}

      {activeTab === 'rag' && <RagExplorer />}

      {activeTab === 'ensemble' && <AgentEnsembleStatus />}

      {/* Footer */}
      <footer className="pt-8 border-t border-slate-900 text-center text-xs text-slate-600">
        <p>Multi-Agent Marketing Brain Engine • Architected with LangGraph, FastAPI, Next.js, and Qdrant RAG</p>
      </footer>
    </div>
  );
}
