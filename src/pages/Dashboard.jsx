import React, { useEffect, useState } from 'react'
import { useUser } from "@clerk/react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  Bot,
  Plus,
  Zap,
  TrendingUp,
  Brain,
  CheckCircle,
  Info,
  Calendar,
  Briefcase,
  Sparkles
} from "lucide-react";

import AddNewInterview from '../components/dashboard/AddNewInterview'
import InterviewList from '../components/dashboard/InterviewList'

function Dashboard() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [interviewData, setInterviewData] = useState([]);
  const [isNewInterviewModalOpen, setIsNewInterviewModalOpen] = useState(false);

  const fetchInterviews = async () => {
    if (!user?.primaryEmailAddress?.emailAddress) {
      toast.error("User email not found");
      return;
    }

    try {
      const response = await fetch('/api/fetchUserData', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userEmail: user.primaryEmailAddress.emailAddress
        })
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch interview data');
      }
  
      const data = await response.json();
      
      // Filter interviews specific to the current user's email
      const userSpecificInterviews = data.userAnswers.filter(
        interview => interview.userEmail === user.primaryEmailAddress.emailAddress
      );

      setInterviewData(userSpecificInterviews);

      // Calculate and update stats
      const totalInterviews = userSpecificInterviews.length;

      if (totalInterviews > 0) {
        toast.success(`Loaded ${totalInterviews} interview(s)`);
      }

    } catch (error) {
      console.error('Error fetching interviews:', error);
      toast.error(error.message || 'Failed to fetch interviews');
    }
  };

  const calculateImprovementRate = (interviews) => {
    if (interviews.length <= 1) return 0;
    
    const scores = interviews
      .map(interview => parseInt(interview.rating || '0'))
      .sort((a, b) => a - b);
    
    const improvement = ((scores[scores.length - 1] - scores[0]) / scores[0]) * 100;
    return Math.round(improvement);
  };

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
      fetchInterviews();
    }
  }, [user]);

  // Calculate dynamic stats from userAnswers (interviewData)
  const uniqueMockIds = [...new Set(interviewData.map(item => item.mockIdRef))];
  const totalCompleted = uniqueMockIds.length;
  const ratings = interviewData.map(item => parseInt(item.rating || '0')).filter(r => !isNaN(r));
  const bestScore = ratings.length > 0 ? Math.max(...ratings) : 0;
  const readinessScore = bestScore > 0 ? bestScore * 10 : 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Hero Header */}
      <div className="mb-8 pt-8">
        <h1 className="font-display-lg text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight mb-2">
          Welcome back, {user?.firstName || 'Interviewer'}
        </h1>
        <p className="text-slate-500 font-inter text-base md:text-lg">
          {totalCompleted > 0 
            ? `You've completed ${totalCompleted} mock session(s) overall. Ready to level up?` 
            : "Ready to start your interview preparation? Let's practice!"}
        </p>
      </div>

      {/* Bento Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* New Interview Card (4 cols) */}
        <div 
          onClick={() => setIsNewInterviewModalOpen(true)}
          className="lg:col-span-4 bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-indigo-600 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.03)] min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
            <Plus size={32} />
          </div>
          <h3 className="text-lg font-bold font-outfit text-slate-800 mb-2">New Interview</h3>
          <p className="text-slate-500 text-sm mb-6 px-4 font-inter">
            Start a fresh session with AI or invite a peer to practice.
          </p>
          <button className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold font-outfit shadow-md transition-colors active:scale-95">
            Start Now
          </button>
        </div>

        {/* Skill Readiness Card (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-8 flex flex-col justify-between border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full -mr-16 -mt-16"></div>
          <div>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-inter">Skill Readiness</h3>
              <span className="text-teal-600 font-bold text-sm flex items-center gap-1 bg-teal-50 px-2.5 py-1 rounded-lg font-inter">
                <TrendingUp size={14} />
                +12%
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 mb-2">
              <span className="text-5xl font-extrabold text-slate-900 font-outfit leading-none">{readinessScore}</span>
              <span className="text-slate-400 font-bold text-lg font-outfit">/100</span>
            </div>
            <p className="text-slate-400 text-xs font-inter font-medium">vs last week</p>
          </div>
          <div className="mt-8">
            <div className="w-full bg-slate-100 rounded-full h-3">
              <div 
                className="indigo-gradient h-full rounded-full transition-all duration-500" 
                style={{ width: `${readinessScore}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-3 text-xs font-inter text-slate-400 font-semibold">
              <span>Novice</span>
              <span className="text-indigo-600 font-bold">Expert</span>
            </div>
          </div>
        </div>

        {/* AI Insights Card (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-indigo-100/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                <Zap size={20} className="fill-white" />
              </div>
              <h3 className="text-lg font-bold font-outfit text-slate-800">AI Insights</h3>
            </div>
            <div className="space-y-4 font-inter text-xs text-slate-500">
              {totalCompleted > 0 ? (
                <>
                  <div className="flex gap-3">
                    <CheckCircle size={18} className="text-purple-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <span className="font-bold text-slate-800">Technical Articulation:</span> Your STAR method delivery has improved in clarity by 15%.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle size={18} className="text-purple-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <span className="font-bold text-slate-800">Leadership Principles:</span> Try to weave more 'Ownership' examples into your product case studies.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Info size={18} className="text-slate-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Recommended: Review the <span className="text-indigo-600 underline cursor-pointer hover:text-indigo-800" onClick={() => navigate('/how-it-works')}>System Design</span> module.
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex items-start gap-3">
                  <Info size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">Create and complete your first mock interview session to unlock personalized AI feedback and articulation insights.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interview History */}
      <div className="mt-12">
        <InterviewList userAnswers={interviewData} />
      </div>

      {/* Add New Interview Modal */}
      <AddNewInterview 
        isOpen={isNewInterviewModalOpen} 
        onClose={() => setIsNewInterviewModalOpen(false)} 
        onSuccess={fetchInterviews}
      />
    </div>
  );
}

export default Dashboard;
