'use client';
import React, { useState } from 'react';
import { Sparkles, Play, Target, Globe, Award, Layers } from 'lucide-react';

interface BriefFormProps {
  onSubmit: (brief: any) => void;
  isLoading: boolean;
}

export const BriefForm: React.FC<BriefFormProps> = ({ onSubmit, isLoading }) => {
  const [gameName, setGameName] = useState('Royal Match');
  const [market, setMarket] = useState('USA');
  const [goal, setGoal] = useState('High CTR & Lower CPI');
  const [targetAudience, setTargetAudience] = useState('Puzzle Enthusiasts, Casual Gamers (25-45)');
  const [tone, setTone] = useState('High Urgency, Satisfying, Regal Challenge');

  const handlePresets = (presetGame: string, presetMarket: string, presetGoal: string) => {
    setGameName(presetGame);
    setMarket(presetMarket);
    setGoal(presetGoal);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      game_name: gameName,
      market: market,
      goal: goal,
      target_audience: targetAudience,
      tone: tone,
      competitor_focus: ['Candy Crush', 'Homescapes', 'Monopoly GO']
    });
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Campaign Brief Input
          </h2>
          <p className="text-xs text-slate-400">Configure parameters for the AI Virtual Creative Team</p>
        </div>

        {/* Presets */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-[11px] text-slate-500 font-medium">Quick Presets:</span>
          <button
            type="button"
            onClick={() => handlePresets('Royal Match', 'USA', 'Scale UA Campaign')}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 transition"
          >
            Royal Match USA
          </button>
          <button
            type="button"
            onClick={() => handlePresets('Homescapes', 'Europe', 'Increase Day-1 Retention')}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 transition"
          >
            Homescapes EU
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" /> Game / App Name
            </label>
            <input
              type="text"
              value={gameName}
              onChange={(e) => setGameName(e.target.value)}
              required
              placeholder="e.g. Royal Match"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" /> Target Market / Region
            </label>
            <input
              type="text"
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              required
              placeholder="e.g. USA, Tier 1 Europe, Japan"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-amber-400" /> Primary Campaign Goal
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              required
              placeholder="e.g. High CTR & Installs"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-rose-400" /> Target Audience Persona
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              required
              placeholder="e.g. Casual gamers, puzzle lovers"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Creative Tone & Aesthetic Guidelines
          </label>
          <input
            type="text"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 text-white font-bold text-sm shadow-lg glow-indigo flex items-center justify-center gap-2 transition disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Orchestrating 6 AI Agents...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              Generate Campaign with AI Marketing Brain
            </>
          )}
        </button>
      </form>
    </div>
  );
};
