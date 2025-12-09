'use client';

import { useState, useRef } from 'react';
import { generateFullVideoPackage } from '@/services/gemini';
import { ToolType, FullVideoPackage } from '@/types';

interface InteractiveDemoProps {
  onPackageGenerated?: (pkg: FullVideoPackage) => void;
}

export default function InteractiveDemo({ onPackageGenerated }: InteractiveDemoProps) {
  const [activeTab, setActiveTab] = useState<ToolType>(ToolType.SCRIPT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [prompt, setPrompt] = useState('');
  const [scriptTone, setScriptTone] = useState('Enthusiastic');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);

  const [trendQuery, setTrendQuery] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const contextInputRef = useRef<HTMLInputElement>(null);

  const handlePackageGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setError(null);
    try {
      const pkg = await generateFullVideoPackage(prompt, scriptTone);
      if (onPackageGenerated) onPackageGenerated(pkg);
    } catch (err) {
      setError("Failed to generate package. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
      setEditedImage(null);
    }
  };

  return (
    <div id="demo" className="py-20 sm:py-32 relative overflow-hidden bg-black font-sans">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl font-black text-white sm:text-6xl tracking-tight uppercase leading-none">AI Creator Studio</h2>
          <p className="mt-6 text-base sm:text-xl text-gray-500 font-semibold max-w-lg mx-auto">Test drive the power of high-fidelity generation with a simple command.</p>
        </div>

        <div className="glass-card rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden border-teal-500/10 shadow-2xl bg-gray-900">
          <div className="flex border-b border-white/5 bg-white/[0.02]">
            {Object.values(ToolType).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-5 text-[11px] font-black tracking-[0.2em] uppercase transition duration-300 ${
                  activeTab === tab ? 'text-teal-400 border-b-2 border-teal-400 bg-teal-400/5' : 'text-gray-500 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-8 sm:p-16 min-h-[450px] flex flex-col items-center justify-center relative">
            {loading && (
              <div className="absolute inset-0 bg-black/80 z-30 flex flex-col items-center justify-center backdrop-blur-md">
                <div className="w-16 h-16 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin mb-6 shadow-[0_0_20px_rgba(45,212,191,0.3)]"></div>
                <span className="text-teal-400 font-black tracking-widest uppercase text-xs">Processing High-Fidelity Package...</span>
              </div>
            )}

            {activeTab === ToolType.SCRIPT && (
              <div className="w-full max-w-4xl animate-fade-in space-y-10">
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-black mb-3 tracking-tight text-white">Generation Engine</h3>
                  <p className="text-base text-gray-400 leading-relaxed">Describe your video idea to generate titles, keywords and script with authentic tone matching.</p>
                </div>

                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
                  <div className="relative bg-gray-800 border border-white/10 rounded-[2.5rem] p-6 sm:p-8 focus-within:border-teal-500/50 focus-within:ring-1 focus-within:ring-teal-500/10 transition-all shadow-2xl">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={4}
                      className="w-full bg-transparent border-none text-white focus:ring-0 resize-none text-lg placeholder:text-gray-600 custom-scrollbar font-medium outline-none"
                      placeholder="e.g. A breakdown of the top 5 emerging tech trends for 2025 in a fun, fast-paced style..."
                    />

                    {attachedFile && (
                      <div className="mt-4 flex items-center gap-3 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 w-fit">
                        <span className="text-xs text-teal-400 font-bold">📄 {attachedFile.name}</span>
                        <button onClick={() => setAttachedFile(null)} className="text-gray-500 hover:text-white font-bold">✕</button>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-5">
                        <button
                          onClick={() => contextInputRef.current?.click()}
                          className="w-12 h-12 rounded-full hover:bg-white/5 flex items-center justify-center transition group/btn relative"
                          title="Attach Context File"
                        >
                          <input type="file" ref={contextInputRef} onChange={(e) => setAttachedFile(e.target.files?.[0] || null)} className="hidden" />
                          <span className="text-2xl group-hover/btn:scale-110 transition">📎</span>
                        </button>

                        <div className="h-8 w-px bg-white/10"></div>

                        <div className="relative">
                          <select
                            value={scriptTone}
                            onChange={(e) => setScriptTone(e.target.value)}
                            className="bg-white/5 text-gray-300 text-[11px] font-black uppercase tracking-widest py-2 px-4 rounded-xl border-none focus:ring-0 cursor-pointer hover:bg-white/10 transition"
                          >
                            <option className="bg-black">Enthusiastic</option>
                            <option className="bg-black">Educational</option>
                            <option className="bg-black">Controversial</option>
                            <option className="bg-black">Dramatic</option>
                          </select>
                        </div>
                      </div>

                      <button
                        disabled={!prompt || loading}
                        onClick={handlePackageGenerate}
                        className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center hover:brightness-110 disabled:opacity-30 transition shadow-[0_0_20px_rgba(45,212,191,0.3)] group/send"
                      >
                        <span className="text-black font-black text-xl group-hover/send:-translate-y-0.5 group-hover/send:translate-x-0.5 transition-transform">↑</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === ToolType.TRENDS && (
              <div className="w-full max-w-4xl space-y-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row gap-5">
                  <input
                    type="text"
                    value={trendQuery}
                    onChange={(e) => setTrendQuery(e.target.value)}
                    placeholder="Search niche (e.g. AI Video Tech)..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-5 text-base outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/10 transition-all h-16"
                  />
                  <button onClick={() => {}} className="px-12 bg-teal-500 text-black font-black rounded-2xl uppercase tracking-[0.2em] h-16 hover:brightness-110 transition shadow-lg shadow-teal-500/10">Scan Trends</button>
                </div>
                <div className="bg-white/[0.03] rounded-3xl p-10 border border-white/10 min-h-[250px] text-gray-500 text-center flex items-center justify-center border-dashed">
                  <span className="opacity-30 italic font-medium text-lg tracking-tight">Enter a topic to scan grounding data via Search API...</span>
                </div>
              </div>
            )}

            {activeTab === ToolType.IMAGE && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl animate-fade-in">
                <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-white/10 rounded-[2.5rem] p-16 text-center hover:bg-white/5 cursor-pointer flex flex-col items-center justify-center transition bg-teal-500/[0.02] group relative overflow-hidden">
                  <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-5xl border border-white/5">📸</div>
                  <span className="font-black text-gray-400 uppercase tracking-[0.3em] text-xs">Upload Creator Frame</span>
                </div>
                <div className="bg-white/[0.03] rounded-[2.5rem] border border-white/10 min-h-[350px] flex items-center justify-center overflow-hidden p-6 shadow-2xl relative">
                  {imagePreview ? (
                    <img src={editedImage || imagePreview} className="max-w-full max-h-[300px] object-contain rounded-2xl shadow-2xl relative z-10" alt="Preview" />
                  ) : (
                    <span className="opacity-20 italic font-medium">Render Preview Area...</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
