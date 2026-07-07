import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import QuestionsSection from "../components/dashboard/QuestionsSection";
import RecordAnswerSection from "../components/dashboard/RecordAnswerSection";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const StartInterview = () => {
  const { interviewId } = useParams();
  const [interViewData, setInterviewData] = useState();
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState();
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    GetInterviewDetails();
  }, [interviewId]);

  const GetInterviewDetails = async (isBackground = false) => {
    try {
      if (!isBackground) setIsLoading(true);
      const response = await fetch(`/api/interviews/${interviewId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch interview details");
      }
      const result = await response.json();
      
      const jsonMockResp = JSON.parse(result.jsonMockResp);
      setMockInterviewQuestion(jsonMockResp);
      setInterviewData(result);

      // Fetch saved answers to know which ones are answered
      const answersResponse = await fetch(`/api/feedback/${interviewId}`);
      if (answersResponse.ok) {
        const answers = await answersResponse.json();
        const answeredQTexts = answers.map(a => a.question);
        setAnsweredQuestions(answeredQTexts);
      }

      if (isBackground) {
        // Move to the next question that was just generated
        if (jsonMockResp.length > activeQuestionIndex && jsonMockResp.length <= result.totalQuestions) {
          setActiveQuestionIndex(jsonMockResp.length - 1);
        }
      }
    } catch (error) {
      console.error("Failed to fetch interview details:", error);
      toast.error("Failed to load interview questions");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSave = async (answerRecord) => {
    // Re-fetch in background to load next generated question and answers list
    await GetInterviewDetails(true);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-indigo-600" />
          <p className="mt-4 text-gray-600">Loading interview questions...</p>
        </div>
      </div>
    );
  }

  if (!mockInterviewQuestion || mockInterviewQuestion.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-red-500">No interview questions found.</p>
      </div>
    );
  }

  return (
    <div className="my-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Questions */}
        <QuestionsSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          totalQuestions={interViewData?.totalQuestions || 5}
          answeredQuestions={answeredQuestions}
          setActiveQuestionIndex={setActiveQuestionIndex}
        />
        {/* video or audio recording */}
        <RecordAnswerSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interViewData}
          onAnswerSave={handleAnswerSave}
          answeredQuestions={answeredQuestions}
        />
      </div>
      <div className="flex justify-end gap-6 mt-6">
        {activeQuestionIndex > 0 && (
          <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>
            Previous Question
          </Button>
        )}
        {activeQuestionIndex < mockInterviewQuestion.length - 1 && (
          <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}>
            Next Question
          </Button>
        )}
        {answeredQuestions.length === (interViewData?.totalQuestions || 5) && (
          <Link to={`/dashboard/interview/${interViewData?.mockId}/feedback`}>
            <Button className="bg-green-600 hover:bg-green-700 text-white font-semibold">End Interview</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default StartInterview;
