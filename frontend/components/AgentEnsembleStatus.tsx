'use client';
import React from 'react';
import { Search, Brain, Lightbulb, PenTool, Image as ImageIcon, Scale, CheckCircle2, Shield } from 'lucide-react';

export const AgentEnsembleStatus: React.FC = () => {
  const agents = [
    { name: 'Market Research Agent', role: 'Competitor teardowns & RAG queries', model: 'Gemini 1.5 Pro / GPT-4o', icon: Search, color: 'text-indigo-400' },
    { name: 'Psychology Strategy Agent', role: 'Motivation archetypes & emotional framing', model: 'Claude 3.5 Sonnet', icon: Brain, color: 'text-emerald-400' },
    { name: 'Creative Idea Agent', role: '3s hook formulas & challenge mechanics', model: 'GPT-4o / Gemini 1.5', icon: Lightbulb, color: 'text-amber-400' },
    { name: 'Copywriter Agent', role: 'Headlines, primary text & localized CTAs', model: 'GPT-4o', icon: PenTool, color: 'text-rose-400' },
    { name: 'Visual & Media Agent', role: 'Midjourney/Flux prompts & camera motion', model: 'Gemini Vision / Midjourney v6', icon: ImageIcon, color: 'text-purple-400' },
    { name: 'Critic & Evaluator Agent', role: 'Multi-metric quality evaluation matrix', model: 'Evaluation Engine v1.0', icon: Scale, color: 'text-indigo-300' }
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            AI Virtual Agency Ensemble (6 Agents)
          </h3>
          <p className="text-xs text-slate-400">Autonomous LLM nodes orchestrated via LangGraph state engine</p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
          6/6 Nodes Operational
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent, idx) => {
          const Icon = agent.icon;
          return (
            <div key={idx} className="glass-card p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${agent.color}`} />
                  <h4 className="text-xs font-bold text-slate-200">{agent.name}</h4>
                </div>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="text-[11px] text-slate-400">{agent.role}</p>
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Model: {agent.model}</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
