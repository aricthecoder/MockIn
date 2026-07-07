import { useUser } from "@clerk/react";
import React, { useEffect, useState } from "react";
import InterviewItemCard from "./InterviewItemCard";
import { toast } from "sonner";
import { ListFilter, Search } from "lucide-react";

const InterviewList = ({ userAnswers }) => {
  const { user } = useUser();
  const [interviewList, setInterviewList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      GetInterviewList();
    }
  }, [user]);

  const GetInterviewList = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/interviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: user?.primaryEmailAddress?.emailAddress
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch previous interviews');
      }

      const result = await response.json();
      setInterviewList(result);
    } catch (error) {
      console.error("Error loading interview list:", error);
      toast.error("Failed to load interview history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-slate-500 my-5 font-inter">Loading previous interviews...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden border border-slate-100 mb-12">
      {/* Header Bar */}
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="font-bold font-outfit text-xl sm:text-2xl text-slate-800">Recent Interviews</h2>
        <div className="flex gap-3 w-full sm:w-auto font-outfit">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-100/80 transition-colors">
            <ListFilter size={18} />
            Filter
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-100/80 transition-colors">
            <Search size={18} />
            Search
          </button>
        </div>
      </div>

      {/* Row Stack with dividers */}
      <div className="divide-y divide-slate-100">
        {interviewList && interviewList.length > 0 ? (
          interviewList.map((interview, index) => {
            const answers = userAnswers?.filter(a => a.mockIdRef === interview.mockId) || [];
            const isCompleted = answers.length >= (interview.totalQuestions || 5);
            return (
              <InterviewItemCard 
                interview={interview} 
                isCompleted={isCompleted}
                key={interview.mockId || index} 
                onDeleteSuccess={GetInterviewList}
              />
            );
          })
        ) : (
          <div className="p-8 text-center text-slate-500 text-sm font-inter">
            No previous interviews found. Create one above to get started!
          </div>
        )}
      </div>

      {interviewList && interviewList.length > 0 && (
        <div className="p-4 bg-slate-50/50 text-center border-t border-slate-100 font-outfit">
          <button className="text-indigo-600 font-bold hover:underline text-sm transition-all duration-200">
            View all interview history
          </button>
        </div>
      )}
    </div>
  );
};

export default InterviewList;