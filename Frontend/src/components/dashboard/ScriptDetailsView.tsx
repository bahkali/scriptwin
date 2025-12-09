'use client';

import { useState } from 'react';
import { FullVideoPackage, Integrations } from '@/types';

interface ScriptDetailsViewProps {
  packageData: FullVideoPackage;
  onBack: () => void;
  integrations: Integrations;
}

export default function ScriptDetailsView({ packageData, onBack, integrations }: ScriptDetailsViewProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-white transition mb-2">← Back to Studio</button>
          <h2 className="text-3xl font-bold tracking-tight text-white">{packageData.topic}</h2>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition ${integrations.googleDrive ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20' : 'bg-white/5 text-gray-700 opacity-30 cursor-not-allowed'}`}
            disabled={!integrations.googleDrive}
          >
            Push to Drive
          </button>
          <button
            className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition ${integrations.youtube ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-400/20' : 'bg-white/5 text-gray-700 opacity-30 cursor-not-allowed'}`}
            disabled={!integrations.youtube}
          >
            Create Draft
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="glass-card p-6 rounded-[2rem] border-white/5">
            <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-4">A/B Tested AI Titles</h3>
            <div className="space-y-3">
              {packageData.titles.map((title, i) => (
                <div key={i} className="group flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-teal-500/30 transition">
                  <span className="font-bold text-lg text-white group-hover:text-teal-400 transition-colors">{title}</span>
                  <button onClick={() => copyToClipboard(title, `title-${i}`)} className="text-[10px] text-gray-500 font-black uppercase">
                    {copied === `title-${i}` ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-[2rem] border-white/5">
            <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-4">Script Editor</h3>
            <div className="bg-white/[0.03] rounded-2xl p-6 sm:p-10 border border-white/5 leading-relaxed text-gray-300 font-medium whitespace-pre-wrap min-h-[400px]">
              {packageData.script}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-6 rounded-[2rem] border-white/5">
            <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-4">SEO Description</h3>
            <div className="bg-white/5 rounded-2xl p-4 text-xs text-gray-400 font-medium whitespace-pre-wrap leading-relaxed border border-white/5">
              {packageData.description}
            </div>
            <button
              onClick={() => copyToClipboard(packageData.description, 'desc')}
              className="w-full mt-4 py-3 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition"
            >
              {copied === 'desc' ? 'Copied' : 'Copy Description'}
            </button>
          </div>

          <div className="glass-card p-6 rounded-[2rem] border-white/5">
            <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-4">High-Intent Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {packageData.keywords.map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-white/5 rounded-full text-xs text-gray-400 font-medium border border-white/5">#{tag}</span>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-[2rem] border-white/5 bg-gradient-to-br from-teal-500/10 to-transparent">
            <h3 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em] mb-2">Thumbnail Concept</h3>
            <p className="text-xs text-gray-300 italic mb-4">{packageData.thumbnailPrompt}</p>
            <button className="w-full py-3 bg-teal-500 text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-teal-500/20">Design in Studio</button>
          </div>
        </div>
      </div>
    </div>
  );
}
