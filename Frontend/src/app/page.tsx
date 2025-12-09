'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import InteractiveDemo from '@/components/landing/InteractiveDemo';
import Dashboard from '@/components/dashboard/Dashboard';
import Login from '@/components/auth/Login';
import { Testimonial, PricingTier } from '@/types';

export default function Home() {
  const [view, setView] = useState<'LANDING' | 'LOGIN' | 'DASHBOARD'>('LANDING');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const partners = [
    "TECHDAILY", "GAMER GUILD", "STORYTELLER HQ", "VLOG SQUAD", "STUDIO X",
    "TECHDAILY", "GAMER GUILD", "STORYTELLER HQ", "VLOG SQUAD", "STUDIO X"
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Marcus Tech",
      role: "450k Subscribers",
      quote: "Scriptwin cut my writing time by 70%. I used to spend 6 hours on a tech breakdown, now it takes 20 minutes with the grounding agent.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
    },
    {
      id: 2,
      name: "Sarah Creates",
      role: "120k Subscribers",
      quote: "The voice module is uncanny. My audience didn't even notice I was scripts writing with AI. It keeps my authentic style perfectly.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      id: 3,
      name: "Daily Gamer",
      role: "800k Subscribers",
      quote: "Grounding trends via Google Search is the killer feature. I'm always first to news stories now. My CPM has jumped by 15%.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daily"
    }
  ];

  const pricing: PricingTier[] = [
    {
      name: "Hobbyist",
      price: "$19.99",
      period: "/mo",
      features: ["5 Grounded Trends", "10 AI Scripts", "Standard Image Editor", "Community Support"],
      cta: "Start Basic"
    },
    {
      name: "Professional",
      recommended: true,
      price: "$49.99",
      period: "/mo",
      features: ["Unlimited Trends", "Unlimited Scripts", "Advanced Voice Cloning", "Priority Rendering", "Team Access"],
      cta: "Get Pro Access"
    },
    {
      name: "Agency",
      price: "$149.99",
      period: "/mo",
      features: ["White-label Output", "Multi-channel Management", "Custom Voice Personas", "API Support", "Account Manager"],
      cta: "Contact Sales"
    }
  ];

  const handleSignInClick = () => setView('LOGIN');
  const handleLoginSuccess = () => {
    setView('DASHBOARD');
    window.scrollTo(0, 0);
  };
  const handleBackToLanding = () => setView('LANDING');
  const handleSignOut = () => setView('LANDING');

  if (view === 'DASHBOARD') {
    return <Dashboard onSignOut={handleSignOut} />;
  }

  if (view === 'LOGIN') {
    return <Login onSuccess={handleLoginSuccess} onBack={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white selection:bg-teal-500/30 overflow-x-hidden font-sans">
      <Header onSignIn={handleSignInClick} />

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-teal-500/20 rounded-full blur-[120px] pointer-events-none opacity-40 z-0" />

      <section className="relative pt-40 pb-20 sm:pt-48 sm:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 text-center animate-fade-in-up">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[400px] sm:h-[800px] opacity-10 pointer-events-none z-0 blur-[1px]">
          <svg viewBox="0 0 617 746" className="w-full h-full text-teal-500 fill-current overflow-visible translate-y-[-10%]">
            <g opacity="0.4">
              <path d="M320 5c1-1 3 0 2 1-1 1-3 0-2-1z" />
              <path d="M192 27c1-1 3 0 2 1-1 1-3 0-2-1z" />
              <polygon points="193,28 193,27 321,5 321,6" />
              <polygon points="178,168 193,28 193,28 178,168" />
              <polygon points="414,321 492,203 493,203 414,321" />
              <polygon points="217,286 178,168 178,168 217,286" />
              <polygon points="217,286 312,105 313,105 217,286" />
            </g>
            <g className="font-sans">
              <circle cx="399" cy="97" r="10" />
              <line x1="399" y1="97" x2="519" y2="97" stroke="currentColor" strokeWidth="1" />
              <circle cx="519" cy="97" r="70" className="fill-white/5 stroke-teal-500/20" />
              <text x="475" y="137" fontSize="20" className="fill-teal-500 font-bold uppercase tracking-[0.2em]">Viral</text>
            </g>
            <g className="font-sans">
              <circle cx="107" cy="269" r="10" />
              <line x1="107" y1="269" x2="107" y2="149" stroke="currentColor" strokeWidth="1" />
              <circle cx="107" cy="149" r="70" className="fill-white/5 stroke-teal-500/20" />
              <text x="79" y="179" fontSize="16" className="fill-teal-500 font-bold uppercase tracking-[0.2em]">Trending</text>
            </g>
            <g className="font-sans hidden sm:block">
              <circle cx="414" cy="321" r="10" />
              <line x1="414" y1="321" x2="517" y2="381" stroke="currentColor" strokeWidth="1" />
              <circle cx="517" cy="381" r="70" className="fill-white/5 stroke-teal-500/20" />
              <text x="487" y="411" fontSize="16" className="fill-teal-500 font-bold uppercase tracking-[0.2em]">Hook</text>
            </g>
            <g className="font-sans hidden sm:block">
              <circle cx="234" cy="504" r="10" />
              <line x1="234" y1="504" x2="142" y2="581" stroke="currentColor" strokeWidth="1" />
              <circle cx="142" cy="581" r="70" className="fill-white/5 stroke-teal-500/20" />
              <text x="118" y="629" fontSize="16" className="fill-teal-500 font-bold uppercase tracking-[0.2em]">Retention</text>
            </g>
          </svg>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-teal-400 mb-10 relative z-10 tracking-wide">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse shadow-[0_0_10px_rgba(45,212,191,0.5)]"></span>
          Integrated with Gemini 2.5 Flash
        </div>

        <h1 className="text-5xl sm:text-8xl font-black tracking-tight mb-10 relative z-10 text-white leading-[1.1]">
          Stop Staring at <br/><span className="gradient-text italic">Blank Screens.</span>
        </h1>
        <p className="text-lg sm:text-2xl text-gray-400 mb-14 max-w-2xl mx-auto leading-relaxed relative z-10">
          The AI production stack designed specifically for the YouTube workflow. Trend research, script generation, and thumbnail editing in one tool.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 relative z-10">
          <button
            onClick={handleSignInClick}
            className="px-10 py-5 bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-300 hover:brightness-110 text-black font-black text-xl rounded-full transition shadow-[0_0_40px_rgba(45,212,191,0.3)] uppercase tracking-tight"
          >
            Start Creating Free
          </button>
          <a href="#demo" className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold text-lg border border-white/10 rounded-full transition backdrop-blur-sm flex items-center justify-center gap-2">
            Try Interactive Demo
          </a>
        </div>
      </section>

      <div className="border-y border-white/5 py-12 bg-white/[0.01] overflow-hidden marquee-container relative z-10">
        <div className="flex animate-marquee whitespace-nowrap gap-12 sm:gap-20 items-center">
          {partners.concat(partners).map((partner, i) => (
            <span key={i} className="text-2xl sm:text-3xl font-black opacity-30 tracking-tighter hover:opacity-80 transition cursor-default px-8">
              {partner}
            </span>
          ))}
        </div>
      </div>

      <section className="py-24 sm:py-40 px-4 max-w-7xl mx-auto relative z-10 animate-fade-in-up">
        <div className="grid lg:grid-cols-2 gap-16 sm:gap-24 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-black mb-8 text-white leading-tight">The Creator Burnout Loop <br/><span className="text-red-400 italic">is real.</span></h2>
            <p className="text-gray-400 text-xl mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed">You spend hours researching trends, but by the time you hit record, the moment has passed. Scriptwin kills the burnout cycle.</p>
            <div className="space-y-6 max-w-md mx-auto lg:mx-0">
              {[
                "Writer's block during production phase",
                "Difficulty scaling consistent content",
                "Losing authentic style to generic AI prompts"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 flex-shrink-0 rounded-full bg-red-400/20 flex items-center justify-center text-red-400 text-[10px] font-black">✕</div>
                  <span className="text-gray-300 font-semibold text-lg">{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card p-10 sm:p-14 rounded-[2.5rem] border-white/5 bg-white/[0.02] shadow-2xl relative">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-500/10 blur-[50px] rounded-full pointer-events-none"></div>
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-red-400 animate-pulse"></div>
                <div className="h-5 w-3/4 bg-white/10 rounded-full"></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-red-400 animate-pulse delay-100"></div>
                <div className="h-5 w-1/2 bg-white/10 rounded-full"></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-red-400 animate-pulse delay-200"></div>
                <div className="h-5 w-5/6 bg-white/10 rounded-full"></div>
              </div>
              <div className="mt-12 pt-12 border-t border-white/5 text-center text-gray-400 italic font-semibold leading-relaxed text-lg sm:text-xl">
                &quot;I used to spend 15 hours a week just scripting. Now I produce more and work less.&quot;
              </div>
            </div>
          </div>
        </div>
      </section>

      <InteractiveDemo />

      <section className="py-24 sm:py-40 bg-black relative z-10 border-y border-white/5 animate-fade-in-up">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-black text-center mb-20 text-white tracking-tight">Vetted by <span className="gradient-text italic">Top Creators.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((t) => (
              <div key={t.id} className="glass-card p-8 sm:p-10 rounded-3xl flex flex-col justify-between hover:border-teal-500/30 transition-all duration-300 hover:translate-y-[-4px] shadow-2xl h-full">
                <div>
                  <div className="text-teal-400 text-4xl mb-6 font-serif italic">&quot;</div>
                  <p className="text-gray-300 italic mb-12 text-lg sm:text-xl leading-relaxed">{t.quote}</p>
                </div>
                <div className="flex items-center gap-5 mt-auto">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-teal-500/30 shadow-lg" />
                  <div>
                    <div className="font-bold text-white text-base sm:text-lg">{t.name}</div>
                    <div className="text-[10px] sm:text-xs text-gray-500 tracking-widest font-black uppercase">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 sm:py-40 bg-gray-900 relative z-10 animate-fade-in-up">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 text-white uppercase tracking-tight">Channel <span className="gradient-text italic">Scaling.</span></h2>
          <p className="text-gray-400 mb-20 sm:mb-24 text-xl font-semibold">Clear pricing for creators. No production surcharges.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-left items-stretch">
            {pricing.map((tier, i) => (
              <div key={i} className={`glass-card p-10 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] relative flex flex-col transition-all duration-500 hover:scale-[1.03] ${tier.recommended ? 'border-teal-500/50 shadow-[0_0_80px_rgba(45,212,191,0.1)] bg-teal-500/[0.03]' : 'border-white/5 hover:bg-white/[0.02]'}`}>
                {tier.recommended && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-teal-500 to-cyan-400 text-black text-[10px] font-black px-8 py-3 rounded-full uppercase tracking-[0.2em] whitespace-nowrap shadow-xl">Creator Choice</span>
                )}
                <div className="mb-10 sm:mb-14">
                  <h3 className="text-2xl sm:text-3xl font-black mb-6 text-white tracking-tight">{tier.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-6xl font-black text-white">{tier.price}</span>
                    <span className="text-gray-500 text-lg font-bold">{tier.period}</span>
                  </div>
                </div>
                <ul className="space-y-5 sm:space-y-6 mb-12 sm:mb-16 flex-1">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-base sm:text-lg text-gray-300">
                      <span className="text-teal-400 text-xl font-bold flex-shrink-0">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handleSignInClick}
                  className={`w-full py-5 sm:py-6 rounded-2xl sm:rounded-3xl font-black tracking-widest uppercase text-base transition-all duration-300 ${tier.recommended ? 'bg-gradient-to-r from-teal-500 to-cyan-400 text-black shadow-lg shadow-teal-500/20 hover:brightness-110' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'}`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-16 sm:py-24 bg-black px-4 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-10 sm:gap-14">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center font-black text-black text-2xl shadow-lg shadow-teal-500/10">S</div>
            <span className="font-bold text-2xl tracking-tight text-white">Scriptwin</span>
          </div>
          <div className="flex flex-wrap justify-center gap-10 sm:gap-16 text-sm font-black uppercase tracking-widest text-gray-500">
            <a href="#" className="hover:text-teal-400 transition">Privacy</a>
            <a href="#" className="hover:text-teal-400 transition">Terms</a>
            <a href="#" className="hover:text-teal-400 transition">Twitter</a>
          </div>
          <div className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] text-center">
            © 2025 Scriptwin Studio. All Rights Reserved.
          </div>
        </div>
      </footer>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-full glass-card border border-teal-500/30 flex items-center justify-center text-teal-400 transition-all duration-500 z-[60] shadow-lg shadow-teal-500/20 hover:border-teal-400 hover:scale-110 ${showScrollTop ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-50 pointer-events-none'}`}
      >
        <span className="text-2xl">↑</span>
      </button>
    </div>
  );
}
