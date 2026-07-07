import React from 'react'
import { 
  ArrowRight, 
  Brain, 
  ShieldCheck, 
  Briefcase,
  LineChart,
  Target,
  ClipboardCheck,
  Users,
  Code,
  Database,
  BarChart2,
  Cpu,
  Settings,
  Sparkles,
  ChevronRight
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative pb-16">
      {/* Background Subtle Elements */}
      <div className="fixed inset-0 soft-grid pointer-events-none z-0"></div>
      <div className="fixed top-[-5%] right-[-5%] w-[45%] h-[40%] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-5%] left-[-5%] w-[35%] h-[35%] bg-purple-600/5 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 pt-12 sm:pt-16">
        {/* Hero Section */}
        <section className="text-center pb-16 max-w-[1400px] mx-auto px-4">
          {/* Breadcrumb Badge */}
          <button 
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-8 hover:border-slate-300 transition-colors group font-inter"
          >
            <Sparkles size={16} className="text-indigo-600 group-hover:rotate-12 transition-transform" />
            <span className="text-sm text-slate-500 font-medium">New: AI feedback on your interviews</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>

          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-extrabold font-outfit text-slate-900 tracking-tight leading-[1.1] max-w-5xl mx-auto mb-6">
            Everything you need<br />to <span className="text-indigo-600">ace</span> your tech interviews
          </h1>

          <p className="text-lg md:text-xl font-inter text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed">
            Double your chances of landing that job offer with our high-fidelity, AI-powered interview prep platform. Experience real-time stress testing and behavioral feedback.
          </p>

          <div className="flex items-center justify-center mb-16">
            <Link 
              to="/dashboard" 
              className="bg-indigo-600 text-white font-bold px-8 py-4 rounded-xl indigo-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 font-outfit text-base hover:shadow-[0_4px_15px_rgba(79,70,229,0.3)]"
            >
              Get started for free
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Roles Grid */}
          <div className="w-full overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex sm:grid sm:grid-cols-4 lg:flex lg:flex-row justify-start 2xl:justify-center gap-4 min-w-max sm:min-w-0 font-inter">
              {/* Card 1 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <ClipboardCheck size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Product<br />Management</span>
              </Link>
              {/* Card 2 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <Users size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Engineering<br />Management</span>
              </Link>
              {/* Card 3 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <Code size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Software<br />Engineering</span>
              </Link>
              {/* Card 4 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <Database size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Data<br />Engineering</span>
              </Link>
              {/* Card 5 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <BarChart2 size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Data<br />Science</span>
              </Link>
              {/* Card 6 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <Cpu size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">Machine<br />Learning</span>
              </Link>
              {/* Card 7 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-indigo-600/30 hover:shadow-md transition-all group aspect-square lg:w-40 lg:h-40 shrink-0">
                <Settings size={28} className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">TPM</span>
              </Link>
              {/* Card 8 */}
              <Link to="/dashboard" className="w-36 sm:w-auto bg-transparent rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-slate-100 transition-all group aspect-square lg:w-40 lg:h-40 shrink-0 font-bold">
                <ArrowRight size={28} className="text-slate-400 mb-3 group-hover:translate-x-1 transition-transform" />
                <span className="text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">View all roles</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1 */}
            <div className="md:col-span-8 premium-glass p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <LineChart size={120} className="text-indigo-600" />
              </div>
              <span className="font-bold text-indigo-600 px-3 py-1 bg-indigo-50 rounded-full mb-4 inline-block border border-indigo-100/60 font-inter text-xs tracking-wider uppercase">AI Analysis</span>
              <h3 className="text-2xl font-bold font-outfit text-slate-900 mb-2">AI-Powered Interview Feedback</h3>
              <p className="text-slate-500 font-inter leading-relaxed max-w-md">
                Receive detailed feedback on your technical knowledge, communication skills, confidence, and answer quality after every interview session.
              </p>
            </div>

            {/* Card 2 */}
            <div className="md:col-span-4 premium-glass p-8 rounded-3xl group flex flex-col justify-between">
              <div>
                <Target size={36} className="text-teal-600 mb-4" />
                <span className="font-bold text-teal-600 px-2 py-0.5 bg-teal-50 rounded-full mb-3 inline-block border border-teal-100/60 font-inter text-[10px] tracking-wider uppercase">Smart Questions</span>
                <h3 className="text-xl font-bold font-outfit text-slate-900 mb-2">Resume &amp; JD Tailored Interviews</h3>
                <p className="text-slate-500 font-inter leading-relaxed text-sm">
                  Generate personalized interview questions based on your resume and job description to simulate real company interview scenarios.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="md:col-span-4 premium-glass p-8 rounded-3xl group flex flex-col justify-between">
              <div>
                <ShieldCheck size={36} className="text-indigo-600 mb-4" />
                <span className="font-bold text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded-full mb-3 inline-block border border-indigo-100/60 font-inter text-[10px] tracking-wider uppercase">Secure</span>
                <h3 className="text-xl font-bold font-outfit text-slate-900 mb-2">Private &amp; Secure</h3>
                <p className="text-slate-500 font-inter leading-relaxed text-sm">
                  Your resumes, interview sessions, and feedback remain private. All data is securely stored and accessible only to you.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="md:col-span-8 premium-glass p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1">
                <span className="font-bold text-teal-600 px-3 py-1 bg-teal-50 rounded-full mb-4 inline-block border border-teal-100/60 font-inter text-xs tracking-wider uppercase">Industry Ready</span>
                <h3 className="text-2xl font-bold font-outfit text-slate-900 mb-2">Role-Specific Interview Preparation</h3>
                <p className="text-slate-500 font-inter leading-relaxed text-sm">
                  Practice interviews for Software Engineering, Frontend, Backend, Full Stack, Data Science, DevOps, Product Management, and more.
                </p>
              </div>
              <div className="w-full md:w-44 h-44 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                <Briefcase size={70} className="text-indigo-100 group-hover:text-indigo-200 transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="bg-indigo-600 rounded-[2.5rem] p-12 text-center relative overflow-hidden indigo-glow">
            <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white mb-4 tracking-tight leading-none">
                Ready to secure your dream role?
              </h2>
              <p className="text-base md:text-lg font-inter text-indigo-100 max-w-xl mx-auto mb-8 leading-relaxed">
                Join 50,000+ candidates who have landed offers at Tier 1 tech companies using MockIn AI.
              </p>
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-white text-indigo-600 font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-102 active:scale-95 transition-all font-outfit text-sm"
              >
                Start Your First Mock Interview
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
