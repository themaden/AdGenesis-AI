'use client';
import React from 'react';
import { Terminal, ShieldCheck, Database, Cpu } from 'lucide-react';

interface StreamFeedProps {
  logs: { step: string; status: string; message?: string; output?: any }[];
  isStreaming: boolean;
}

export const LiveStreamFeed: React.FC<StreamFeedProps> = ({ logs, isStreaming }) => {
  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col h-[320px]">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Agent Execution & RAG Stream Logs
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <Database className="w-3 h-3 text-indigo-400" /> Vector Memory Online
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <Cpu className="w-3 h-3 text-emerald-400" /> LangGraph Active
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto font-mono text-xs space-y-2 pr-2">
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-600 italic">
            Awaiting campaign brief initiation...
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="flex items-start gap-2 text-slate-300">
              <span className="text-slate-600 select-none">[{index + 1}]</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-indigo-300 border border-slate-700">
                {log.step.toUpperCase()}
              </span>
              <span className="text-slate-200">{log.message || `Processed node: ${log.step}`}</span>
            </div>
          ))
        )}
        {isStreaming && (
          <div className="flex items-center gap-2 text-indigo-400 animate-pulse pt-2">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>Agent working... streaming responses</span>
          </div>
        )}
      </div>
    </div>
  );
};
