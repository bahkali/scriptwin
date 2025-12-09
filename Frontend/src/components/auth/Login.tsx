'use client';

import { useState } from 'react';

interface LoginProps {
  onSuccess: () => void;
  onBack: () => void;
}

export default function Login({ onSuccess, onBack }: LoginProps) {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none opacity-30" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none opacity-30" />

      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-500 hover:text-white transition group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span className="text-sm font-medium">Back to Home</span>
        </button>

        <div className="glass-card rounded-3xl p-10 border-white/5 relative overflow-hidden">
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-500/20">
              <span className="text-black font-bold text-xl">S</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-gray-400 font-medium">
              {isSignUp ? 'Start your high-fidelity journey.' : 'Create your high-fidelity scripts today.'}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <button
              onClick={onSuccess}
              className="w-full bg-white text-black py-3.5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {isSignUp ? 'Sign up with Google' : 'Continue with Google'}
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-gray-600">
              <span className="bg-gray-900 px-4">Or with Email</span>
            </div>
          </div>

          <form className="space-y-4 mb-8" onSubmit={(e) => { e.preventDefault(); onSuccess(); }}>
            {isSignUp && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Channel Name</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-teal-400 outline-none transition"
                  placeholder="CreativeStudio Vlogs"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
              <input
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-teal-400 outline-none transition"
                placeholder="you@creators.com"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
              <input
                type="password"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-teal-400 outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-xl font-black text-black bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-300 hover:brightness-110 transition shadow-[0_0_30px_rgba(45,212,191,0.3)] uppercase tracking-wider"
            >
              {isSignUp ? 'Create Scriptwin Account' : 'Sign In to Scriptwin'}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm font-medium">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-teal-400 hover:underline ml-1"
            >
              {isSignUp ? 'Sign in instead' : 'Sign up for free'}
            </button>
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-6 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-gray-400 transition">Security</a>
          <a href="#" className="hover:text-gray-400 transition">Terms</a>
          <a href="#" className="hover:text-gray-400 transition">Privacy</a>
        </div>
      </div>
    </div>
  );
}
