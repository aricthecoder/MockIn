import React from "react";
import { Link } from "react-router-dom";
import { 
  UserCheck, 
  Sliders, 
  Play, 
  Send, 
  BarChart3, 
  Repeat,
  Sparkles
} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserCheck size={22} />,
      title: "Sign Up or Log In",
      description: "Create your secure account or authenticate via Clerk. Build a neural-mapped profile that adapts to your interview history and stores your career trajectory.",
      num: "01"
    },
    {
      icon: <Sliders size={22} />,
      title: "Choose Your Type",
      description: "Configure your simulation environment. Select from technical deep-dives, behavioral loops, or mixed scenarios. Adjust difficulty matrices to match high-growth firm standards.",
      num: "02"
    },
    {
      icon: <Play size={22} />,
      title: "Start the Mock Interview",
      description: "Engage with dynamic, context-aware queries powered by our proprietary Gemini-tuned engine. One precision question at a time to maintain focus and flow.",
      num: "03"
    },
    {
      icon: <Send size={22} />,
      title: "Submit Your Answers",
      description: "Respond via high-fidelity voice recording or technical text input. Our interface captures intent and syntax with zero-latency processing.",
      num: "04"
    },
    {
      icon: <BarChart3 size={22} />,
      title: "Receive Real-Time Feedback",
      description: "Instant algorithmic analysis of your responses. Visualized breakdown of strengths, growth vectors, and detailed technical scoring based on industry benchmarks.",
      num: "05"
    },
    {
      icon: <Repeat size={22} />,
      title: "Continue Practicing",
      description: "Access your persistence dashboard. Iterate on difficult modules and unlock adaptive challenges as your precision score increases.",
      num: "06"
    }
  ];

  return (
    <div className="relative pb-16">
      {/* Background Subtle Elements */}
      <div className="fixed inset-0 soft-grid pointer-events-none z-0"></div>
      <div className="fixed top-[-5%] right-[-5%] w-[45%] h-[40%] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-5%] left-[-5%] w-[35%] h-[35%] bg-purple-600/5 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 pt-12 sm:pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6 font-inter">
            <Sparkles size={14} className="text-indigo-600" />
            <span className="text-xs font-bold text-slate-500 tracking-wider uppercase">The Process of Precision</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-outfit text-slate-900 tracking-tight leading-none mb-6">
            How <span className="text-indigo-600">MockIn AI</span> Works
          </h1>
          <p className="text-lg md:text-xl font-inter text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Our precision intelligence platform simplifies your interview journey through six streamlined stages, leveraging advanced neural analysis.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div 
              key={step.title} 
              className="premium-glass p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group hover:border-indigo-600/30 transition-all duration-300 min-h-[220px]"
            >
              {/* Corner Number */}
              <span className="absolute top-6 right-8 text-sm font-extrabold text-slate-200 font-inter group-hover:text-indigo-600/20 transition-colors">
                {step.num}
              </span>

              <div>
                {/* Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 border border-indigo-100/10 shrink-0">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold font-outfit text-slate-800 mb-2 leading-tight">
                  {step.title}
                </h3>
                <p className="text-slate-500 font-inter text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Calibration Banner */}
        <div className="bg-white rounded-[2.5rem] p-12 text-center relative overflow-hidden border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] mt-20 max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold font-outfit text-slate-900 mb-8 tracking-tight">
            Ready to calibrate your performance?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-xl indigo-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center font-outfit text-sm"
            >
              Start Prep Now
            </Link>
            <Link 
              to="/" 
              className="w-full sm:w-auto border border-slate-200 bg-white hover:bg-slate-50 text-indigo-600 font-bold px-8 py-3.5 rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center font-outfit text-sm"
            >
              View Demo Simulation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
