import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  LoaderCircle, 
  Sparkles, 
  ChevronDown,
  Briefcase,
  Code,
  BarChart3,
  FileText,
  HelpCircle,
  UploadCloud,
  Rocket,
  ClipboardList
} from "lucide-react";
import { useUser } from "@clerk/react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// Job Role Suggestions
const JOB_ROLE_SUGGESTIONS = [
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Software Engineer',
  'DevOps Engineer',
  'Data Scientist',
  'Machine Learning Engineer',
  'Cloud Engineer',
  'Mobile App Developer',
  'UI/UX Designer'
];

// Tech Stack Suggestions
const TECH_STACK_SUGGESTIONS = {
  'Full Stack Developer': 'React, Node.js, Express, MongoDB, TypeScript',
  'Frontend Developer': 'React, Vue.js, Angular, TypeScript, Tailwind CSS',
  'Backend Developer': 'Python, Django, Flask, Java Spring, PostgreSQL',
  'Software Engineer': 'Java, C++, Python, AWS, Microservices',
  'DevOps Engineer': 'Docker, Kubernetes, Jenkins, AWS, Azure',
  'Data Scientist': 'Python, TensorFlow, PyTorch, Pandas, NumPy',
  'Machine Learning Engineer': 'Python, scikit-learn, Keras, TensorFlow',
  'Cloud Engineer': 'AWS, Azure, GCP, Terraform, Kubernetes',
  'Mobile App Developer': 'React Native, Flutter, Swift, Kotlin',
  'UI/UX Designer': 'Figma, Sketch, Adobe XD, InVision'
};

const QUESTION_OPTIONS = [
  { value: "5", title: "5 Questions", subtitle: "Short" },
  { value: "10", title: "10 Questions", subtitle: "Medium" },
  { value: "15", title: "15 Questions", subtitle: "Long" },
  { value: "custom", title: "Custom", subtitle: "Set your own" }
];

function AddNewInterview({ isOpen, onClose, onSuccess }) {
  const [jobPosition, setJobPosition] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [totalQuestions, setTotalQuestions] = useState("5");
  const [customQuestions, setCustomQuestions] = useState("7");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const navigate = useNavigate();

  // Auto-suggest tech stack based on job role
  const autoSuggestTechStack = (role) => {
    const suggestion = TECH_STACK_SUGGESTIONS[role];
    if (suggestion) {
      setJobDescription(suggestion);
      toast.info(`Auto-filled tech stack for ${role}`);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const formData = new FormData();
      formData.append('jobPosition', jobPosition);
      formData.append('jobDesc', jobDescription);
      formData.append('jobExperience', jobExperience);
      formData.append('totalQuestions', totalQuestions);
      formData.append('createdBy', user?.primaryEmailAddress?.emailAddress);
      
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      const response = await fetch('/api/interviews/create', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create mock interview');
      }

      const res = await response.json();
      
      toast.success('Interview questions generated successfully!');
      onClose();
      onSuccess?.();
      navigate(`/dashboard/interview/${res[0]?.mockId}`);
    } catch (error) {
      console.error("Error generating interview:", error);
      toast.error(error.message || 'Failed to generate interview questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-[700px] bg-white text-slate-800 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto">
          {/* Header Layout */}
          <div className="flex justify-between items-start gap-5 mb-6 pb-4 border-b border-slate-100/80">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10">
                <ClipboardList size={24} />
              </div>
              <div>
                <DialogTitle className="font-extrabold font-outfit text-2xl text-slate-900 leading-tight">
                  Create Your Interview Preparation
                </DialogTitle>
                <DialogDescription className="text-slate-500 font-inter text-xs pt-1.5 max-w-md leading-relaxed">
                  Provide details about the job role, description, and experience level to generate targeted interview questions.
                </DialogDescription>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-6 font-inter">
            {/* Row 1: Job Role */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10 mt-1">
                <Briefcase size={22} />
              </div>
              <div className="flex-1">
                <label className="text-sm font-bold text-slate-800 block mb-1.5">
                  Job Role / Position <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Ex. Full Stack Developer"
                    value={jobPosition}
                    required
                    onChange={(e) => setJobPosition(e.target.value)}
                    list="jobRoles"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all font-medium pr-12"
                  />
                  <datalist id="jobRoles">
                    {JOB_ROLE_SUGGESTIONS.map(role => (
                      <option key={role} value={role} />
                    ))}
                  </datalist>
                  <button 
                    type="button" 
                    onClick={() => autoSuggestTechStack(jobPosition)}
                    disabled={!jobPosition}
                    title="Auto-fill Tech Stack"
                    className="absolute right-3 text-indigo-600 hover:text-indigo-800 disabled:opacity-40 p-1 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 font-medium">Enter the job role you are preparing for</p>
              </div>
            </div>

            {/* Row 2: Tech Stack */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10 mt-1">
                <Code size={22} />
              </div>
              <div className="flex-1">
                <label className="text-sm font-bold text-slate-800 block mb-1.5">
                  Job Description / Tech Stack <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Ex. React, Angular, Node.js, MySQL, AWS, Docker etc."
                  value={jobDescription}
                  required
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full min-h-[80px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all font-medium resize-none leading-relaxed"
                />
                <p className="text-[11px] text-slate-400 mt-1.5 font-medium">Mention key skills, technologies or tools required</p>
              </div>
            </div>

            {/* Row 3: Experience */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10 mt-1">
                <BarChart3 size={22} />
              </div>
              <div className="flex-1">
                <label className="text-sm font-bold text-slate-800 block mb-1.5">
                  Years of Experience <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <select
                    value={jobExperience}
                    required
                    onChange={(e) => setJobExperience(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all font-medium appearance-none pr-10"
                  >
                    <option value="" disabled>Select your experience</option>
                    <option value="0">Fresh Grad / Intern</option>
                    <option value="1">1 Year</option>
                    <option value="2">2 Years</option>
                    <option value="3">3 Years</option>
                    <option value="5">5 Years</option>
                    <option value="7">7 Years</option>
                    <option value="10">10+ Years</option>
                  </select>
                  <ChevronDown size={16} className="text-slate-400 absolute right-4 pointer-events-none" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 font-medium">Choose the years of relevant experience</p>
              </div>
            </div>

            {/* Row 4: File Upload Zone */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10 mt-1">
                <FileText size={22} />
              </div>
              <div className="flex-1">
                <label className="text-sm font-bold text-slate-800 block mb-1.5">
                  Upload Resume (Optional)
                </label>
                <div className="border-2 border-dashed border-slate-200 hover:border-indigo-600/50 hover:bg-slate-50/50 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all relative">
                  {resumeFile ? (
                    <div className="text-center">
                      <FileText className="text-indigo-600 mx-auto mb-2" size={28} />
                      <p className="text-xs font-semibold text-slate-700">{resumeFile.name}</p>
                      <button 
                        type="button" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setResumeFile(null);
                        }}
                        className="text-[10px] text-red-500 hover:underline mt-1 cursor-pointer font-bold"
                      >
                        Remove file
                      </button>
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="text-slate-400 mb-2 animate-bounce" size={28} style={{ animationDuration: '3s' }} />
                      <p className="text-xs font-semibold text-slate-700">Click to upload or drag and drop</p>
                      <p className="text-[10px] text-slate-400 mt-1">PDF format, up to 5MB</p>
                    </>
                  )}
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file && file.type !== 'application/pdf') {
                        toast.error('Only PDF files are supported for resume upload.');
                        e.target.value = null;
                        setResumeFile(null);
                      } else {
                        setResumeFile(file);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 font-medium">Uploading your resume helps us personalize questions better</p>
              </div>
            </div>

            {/* Row 5: Number of Questions Grid */}
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/10 mt-1">
                <HelpCircle size={22} />
              </div>
              <div className="flex-1">
                <label className="text-sm font-bold text-slate-800 block mb-3">
                  Number of Questions
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-outfit">
                  {QUESTION_OPTIONS.map((opt) => {
                    const isSelected = totalQuestions === opt.value;
                    return (
                      <div
                        key={opt.value}
                        onClick={() => setTotalQuestions(opt.value)}
                        className={`border rounded-xl p-3.5 flex items-center gap-3 cursor-pointer transition-all duration-200 ${
                          isSelected 
                            ? "border-indigo-600 bg-indigo-50/20 shadow-[0_2px_10px_rgba(79,70,229,0.05)]" 
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        {/* Custom Radio Bubble */}
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? "border-indigo-600" : "border-slate-300"
                        }`}>
                          {isSelected && (
                            <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                          )}
                        </div>
                        <div className="leading-tight">
                          <p className={`text-sm font-bold ${isSelected ? "text-slate-800" : "text-slate-600"}`}>
                            {opt.title}
                          </p>
                          <p className="text-[11px] text-slate-400 font-medium">
                            {opt.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Custom Questions Input overlay */}
                {totalQuestions === 'custom' && (
                  <div className="mt-4 animate-fade-in">
                    <label className="text-xs font-semibold text-slate-500 block mb-1">Enter custom count</label>
                    <input
                      type="number"
                      min="2"
                      max="30"
                      value={customQuestions}
                      required
                      onChange={(e) => setCustomQuestions(e.target.value)}
                      className="w-32 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all font-medium"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end pt-5 border-t border-slate-100 font-outfit">
              <button 
                type="button" 
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-sm transition-all duration-200 active:scale-95"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={loading} 
                className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-[0_4px_12px_rgba(79,70,229,0.25)] hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin" size={16} /> Generating
                  </>
                ) : (
                  <>
                    <Rocket size={16} />
                    Start Interview
                  </>
                )}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewInterview;