import React from 'react';
import { SignUp } from '@clerk/react';
import { Brain, Sparkles, MessageSquareCode, Activity, BarChart2 } from 'lucide-react';

export default function SignUpPage() {
  return (
    <section className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] my-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        {/* Left Visual Panel - Desktop Only */}
        <section 
          className="relative hidden lg:flex lg:col-span-6 flex-col justify-between p-12 bg-cover overflow-hidden"
          style={{ 
            backgroundImage: "url('/auth-bg.png')",
            backgroundPosition: "right center" 
          }}
        >
          {/* Subtle dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-transparent pointer-events-none z-0"></div>

          {/* Main Hero & Features */}
          <div className="relative z-10 my-auto pt-4">
            {/* Star/Sparkle Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/80 text-indigo-300 text-xs font-semibold mb-6 w-fit">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>AI-Powered Interview Prep</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-extrabold font-outfit text-white leading-tight mb-4 tracking-tight">
              Ace your tech interviews with <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent font-bold">real-time</span> feedback
            </h2>
            
            <p className="text-slate-300 font-inter text-sm leading-relaxed mb-10 max-w-[270px]">
              Practice smarter with AI-generated questions, real-time evaluation, and personalized insights to help you land your dream job.
            </p>

            <div className="space-y-6 font-inter max-w-[270px] relative z-20">
              <div className="flex gap-4 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-950/80 border border-indigo-800/30 text-indigo-400 shadow-inner">
                  <MessageSquareCode className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">Tailored AI Questioning</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">Questions are dynamically generated based on your tech stack, experience, and resume.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-950/80 border border-indigo-800/30 text-indigo-400 shadow-inner">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">AI Speech Evaluation</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">Transcribe and evaluate your spoken responses to get instant, actionable feedback.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-950/80 border border-indigo-800/30 text-indigo-400 shadow-inner">
                  <BarChart2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">Insightful Analytics</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">Detailed reports highlighting strengths, weaknesses, and improvement areas.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer inside Left Panel */}
          <div className="relative z-10 text-xs text-slate-400 font-inter mt-8">
            © 2026 MockIn AI. Secure authentication powered by Clerk.
          </div>
        </section>

        {/* Right Form Panel */}
        <main className="col-span-1 lg:col-span-6 flex items-center justify-center px-6 py-12 lg:px-12 bg-white">
          <div className="w-full max-w-md flex flex-col items-center">
            {/* Header visible only on mobile/tablet */}
            <div className="lg:hidden text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Brain className="h-8 w-8 text-indigo-600 animate-pulse" />
                <span className="text-3xl font-extrabold font-outfit tracking-tight text-slate-900">
                  MockIn <span className="text-indigo-600">AI</span>
                </span>
              </div>
              <p className="text-slate-500 font-inter text-sm">
                Get started today and prepare for interviews online
              </p>
            </div>

            <SignUp path="/sign-up" signInUrl="/sign-in" />
          </div>
        </main>
      </div>
    </section>
  );
}
