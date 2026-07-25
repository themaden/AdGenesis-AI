'use client';
import React from 'react';
import { Search, Brain, Lightbulb, PenTool, Image as ImageIcon, Scale, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';

interface AgentNodeProps {
  currentStep: string;
}

export const AgentGraphVisualizer: React.FC<AgentNodeProps> = ({ currentStep }) => {
  const nodes = [
    { id: 'research', label: '1. Research', sub: 'Market & RAG', icon: Search },
    { id: 'psychology', label: '2. Psychology', sub: 'User Motivation', icon: Brain },
    { id: 'creative', label: '3. Creative', sub: '3s Hook & Angles', icon: Lightbulb },
    { id: 'copywriting', label: '4. Copywriter', sub: 'Headlines & CTAs', icon: PenTool },
    { id: 'visual', label: '5. Visual', sub: 'Prompt Specs', icon: ImageIcon },
    { id: 'critic', label: '6. Critic', sub: 'Score & Feedback', icon: Scale },
  ];

  const getStepIndex = (stepId: string) => {
    if (stepId === 'idle') return -1;
    if (stepId === 'finished' || stepId === 'done') return 99;
    return nodes.findIndex((n) => n.id === stepId);
  };

  const currentIndex = getStepIndex(currentStep);

  return (
    <div className="w-full glass-panel rounded-2xl p-6 border border-slate-800 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500 animate-ping" />
          <h3 className="text-sm font-semibold tracking-wider text-slate-300 uppercase">
            LangGraph Orchestrator Flow State
          </h3>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
          State: {currentStep.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 relative">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isActive = index === currentIndex;
          const isCompleted = currentIndex > index || currentStep === 'finished' || currentStep === 'done';

          let stateStyles = 'border-slate-800 bg-slate-900/50 text-slate-500';
          if (isActive) {
            stateStyles = 'border-indigo-500 bg-indigo-950/60 text-indigo-200 ring-2 ring-indigo-500/50 animate-glow';
          } else if (isCompleted) {
            stateStyles = 'border-emerald-800/80 bg-emerald-950/30 text-emerald-300';
          }

          return (
            <div
              key={node.id}
              className={`flex flex-col items-center p-3.5 rounded-xl border transition-all duration-300 relative ${stateStyles}`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400 animate-bounce' : isCompleted ? 'text-emerald-400' : 'text-slate-600'}`} />
                {isActive && <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />}
                {isCompleted && <CheckCircle className="w-4 h-4 text-emerald-400" />}
              </div>

              <div className="w-full text-left">
                <p className="text-xs font-bold truncate">{node.label}</p>
                <p className="text-[10px] text-slate-400 truncate">{node.sub}</p>
              </div>

              {index < nodes.length - 1 && (
                <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-700" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
