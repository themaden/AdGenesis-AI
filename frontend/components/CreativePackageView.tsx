'use client';
import React, { useState } from 'react';
import { Award, Check, Copy, Sparkles, Layers, Image as ImageIcon, MessageSquare, ShieldCheck, Zap } from 'lucide-react';

interface CreativePackageProps {
  stateData: any;
}

export const CreativePackageView: React.FC<CreativePackageProps> = ({ stateData }) => {
  const [activeTab, setActiveTab] = useState<'concepts' | 'copy' | 'visuals' | 'critic'>('concepts');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!stateData || !stateData.evaluation) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center text-slate-500">
        <Sparkles className="w-8 h-8 text-indigo-400 mx-auto mb-3 animate-pulse" />
        <p className="font-semibold text-slate-300">No active campaign generated yet.</p>
        <p className="text-xs text-slate-500 mt-1">Submit a brief above to orchestrate the 6 AI agents.</p>
      </div>
    );
  }

  const { brief, research, psychology, creative, copywriting, visual, evaluation } = stateData;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      {/* Header Summary Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-5 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {brief?.game_name} • {brief?.market}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              RAG Knowledge Applied
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-white">AI Creative Agency Output Package</h2>
          <p className="text-xs text-slate-400 mt-0.5">{psychology?.recommended_framing}</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase font-semibold">Critic Score</p>
            <p className="text-3xl font-extrabold text-emerald-400 flex items-center gap-1">
              {evaluation?.total_score}
              <span className="text-xs text-slate-400 font-normal">/100</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center glow-emerald">
            <Award className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('concepts')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'concepts'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" /> Creative Concepts ({creative?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('copy')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'copy'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> Copywriter Bank
        </button>
        <button
          onClick={() => setActiveTab('visuals')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'visuals'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200'
          }`}
        >
          <ImageIcon className="w-4 h-4" /> Visual & Video Specs
        </button>
        <button
          onClick={() => setActiveTab('critic')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'critic'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Critic Evaluation
        </button>
      </div>

      {/* Tab 1: Concepts */}
      {activeTab === 'concepts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {creative?.map((item: any, idx: number) => (
            <div key={idx} className="glass-card p-5 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                  Concept {idx + 1}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{item.format}</span>
              </div>

              <h4 className="text-base font-bold text-slate-100">{item.title}</h4>
              <p className="text-xs text-indigo-300 bg-indigo-950/40 p-2.5 rounded-lg border border-indigo-900">
                <strong>3-Sec Hook:</strong> {item.visual_hook_3sec}
              </p>

              <div>
                <p className="text-xs font-semibold text-slate-400 mb-1.5">15-Second Storyboard:</p>
                <div className="space-y-1">
                  {item.storyboard.map((step: string, sIdx: number) => (
                    <div key={sIdx} className="text-xs text-slate-300 flex items-start gap-2">
                      <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Copywriter Bank */}
      {activeTab === 'copy' && (
        <div className="space-y-4">
          <div className="glass-card p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase mb-3">High-CTR Headlines</h4>
            <div className="space-y-2">
              {copywriting?.headlines.map((headline: string, idx: number) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 text-sm font-medium text-slate-100">
                  <span>{headline}</span>
                  <button
                    onClick={() => copyToClipboard(headline)}
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    {copiedText === headline ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase mb-3">Primary Body Text Options</h4>
            <div className="space-y-2">
              {copywriting?.primary_texts.map((text: string, idx: number) => (
                <div key={idx} className="flex items-start justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span>{text}</span>
                  <button
                    onClick={() => copyToClipboard(text)}
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 ml-2"
                  >
                    {copiedText === text ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Visual & Video Specs */}
      {activeTab === 'visuals' && (
        <div className="space-y-4">
          <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase">Midjourney / Flux AI Image Prompts</h4>
            {visual?.image_prompts.map((prompt: string, idx: number) => (
              <div key={idx} className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-indigo-200 font-mono flex items-start justify-between gap-3">
                <p>{prompt}</p>
                <button
                  onClick={() => copyToClipboard(prompt)}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0"
                >
                  {copiedText === prompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}

            <div className="pt-2">
              <h5 className="text-xs font-semibold text-slate-400 mb-2">Recommended Color Palette</h5>
              <div className="flex flex-wrap gap-2">
                {visual?.color_palette.map((color: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-slate-900 text-xs font-mono border border-slate-800 text-slate-300">
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Critic Evaluation */}
      {activeTab === 'critic' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="glass-card p-4 rounded-xl border border-slate-800 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Hook Power</p>
              <p className="text-2xl font-extrabold text-indigo-400">{evaluation?.hook_score}/10</p>
            </div>
            <div className="glass-card p-4 rounded-xl border border-slate-800 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Creativity</p>
              <p className="text-2xl font-extrabold text-amber-400">{evaluation?.creativity_score}/10</p>
            </div>
            <div className="glass-card p-4 rounded-xl border border-slate-800 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Conversion Potential</p>
              <p className="text-2xl font-extrabold text-emerald-400">{evaluation?.conversion_potential}/10</p>
            </div>
            <div className="glass-card p-4 rounded-xl border border-slate-800 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Brand Alignment</p>
              <p className="text-2xl font-extrabold text-indigo-300">{evaluation?.brand_safety_score}/10</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase">Critic Assessment & Feedback</h4>
            <div>
              <p className="text-xs font-semibold text-emerald-400 mb-1">Key Strengths:</p>
              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                {evaluation?.strengths.map((str: string, idx: number) => (
                  <li key={idx}>{str}</li>
                ))}
              </ul>
            </div>
            <div className="pt-2">
              <p className="text-xs font-semibold text-amber-400 mb-1">Actionable Suggestions:</p>
              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                {evaluation?.improvement_notes.map((note: string, idx: number) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
