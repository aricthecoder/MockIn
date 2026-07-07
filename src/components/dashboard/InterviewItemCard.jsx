import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { Trash, Briefcase, Calendar, Code, Terminal, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const InterviewItemCard = ({ interview, isCompleted, onDeleteSuccess }) => {
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const onStart = () => {
    navigate(`/dashboard/interview/${interview?.mockId}`);
  };

  const onFeedbackPress = () => {
    navigate(`/dashboard/interview/${interview?.mockId}/feedback`);
  };

  const onDelete = async () => {
    try {
      const response = await fetch(`/api/interviews/${interview?.mockId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete interview');
      }
      
      setIsDialogOpen(false);
      toast.success("Interview deleted successfully");
      onDeleteSuccess?.();
    } catch (error) {
      console.error("Error deleting interview:", error);
      toast.error("Failed to delete interview");
    }
  };

  const isDev = /developer|engineer|software|coder|frontend|backend|full stack/i.test(interview?.jobPosition || '');
  const CardIcon = isDev ? Code : Terminal;

  return (
    <div className="relative p-6 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 group">
      {/* Delete button in the top-right corner */}
      <button
        className="absolute top-3 right-3 flex items-center justify-center h-8 w-8 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        onClick={() => setIsDialogOpen(true)}
      >
        <Trash size={14} />
      </button>

      {/* Info Cluster */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10">
          <CardIcon size={24} />
        </div>
        <div>
          <h4 className="font-bold font-outfit text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">
            {interview?.jobPosition}
          </h4>
          <div className="flex items-center gap-3 mt-1 text-slate-400 font-inter text-xs">
            <span className="flex items-center gap-1">
              <Calendar size={13} className="text-slate-300" />
              {interview?.createdAt}
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-200"></span>
            <span className="flex items-center gap-1">
              <Briefcase size={13} className="text-slate-300" />
              {interview?.jobExperience} Year(s)
            </span>
          </div>
        </div>
      </div>

      {/* Status & Actions */}
      <div className="flex flex-wrap items-center gap-3 pr-6">
        {/* Status Badge */}
        {isCompleted ? (
          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[11px] font-bold flex items-center gap-1 font-inter uppercase tracking-wider">
            <CheckCircle size={12} className="fill-emerald-50" />
            Completed
          </span>
        ) : (
          <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[11px] font-bold font-inter uppercase tracking-wider">
            Draft
          </span>
        )}
        
        <div className="flex items-center gap-2 ml-4">
          {isCompleted ? (
            <>
              <button 
                className="px-4 py-2 border border-indigo-600 text-indigo-600 font-outfit font-semibold text-xs rounded-lg hover:bg-indigo-50 transition-colors" 
                onClick={onFeedbackPress}
              >
                Feedback
              </button>
              <button 
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-outfit font-semibold text-xs rounded-lg transition-colors" 
                onClick={onFeedbackPress}
              >
                Review AI
              </button>
            </>
          ) : (
            <>
              <button 
                className="px-4 py-2 border border-slate-200 text-slate-600 font-outfit font-semibold text-xs rounded-lg hover:bg-slate-50 transition-colors" 
                onClick={onStart}
              >
                Edit
              </button>
              <button 
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-outfit font-semibold text-xs rounded-lg transition-colors" 
                onClick={onStart}
              >
                Start Interview
              </button>
            </>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full mx-4 border border-slate-100">
            <h3 className="text-lg font-bold font-outfit text-slate-900 mb-2">Confirm Deletion</h3>
            <p className="mb-4 text-slate-500 text-sm font-inter">Are you sure you want to delete this interview record? This action cannot be undone.</p>
            <div className="flex justify-end gap-3 font-outfit">
              <button 
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition-all duration-200" 
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all duration-200" 
                onClick={onDelete}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewItemCard;