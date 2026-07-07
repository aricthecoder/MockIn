import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useRef } from "react";
import { Mic, StopCircle, Loader2, Camera, CameraOff, Play, Trash } from "lucide-react";
import { toast } from "sonner";
import { useUser } from "@clerk/react";
import Webcam from "react-webcam";

const RecordAnswerSection = ({ 
  mockInterviewQuestion, 
  activeQuestionIndex, 
  interviewData, 
  onAnswerSave,
  answeredQuestions = []
}) => {
  const [userAnswer, setUserAnswer] = useState("");
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [webcamEnabled, setWebcamEnabled] = useState(false);

  const currentQuestionText = mockInterviewQuestion?.[activeQuestionIndex]?.question;
  const isAlreadyAnswered = currentQuestionText ? answeredQuestions.includes(currentQuestionText) : false;

  useEffect(() => {
    setUserAnswer("");
    setAudioBlob(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  }, [activeQuestionIndex]);

  // Audio Recording States & Refs
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Speech recognition setup (browser native webkitSpeechRecognition)
    if (typeof window !== "undefined" && 'webkitSpeechRecognition' in window) {
      recognitionRef.current = new window.webkitSpeechRecognition();
      const recognition = recognitionRef.current;

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          }
        }

        if (finalTranscript.trim()) {
          setUserAnswer(prev => (prev + ' ' + finalTranscript).trim());
        }
      };

      recognition.onerror = (event) => {
        toast.error(`Speech recognition error: ${event.error}`);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  // Cleanup audio preview URL when component unmounts or answers change
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const StartStopRecording = () => {
    if (isRecording) {
      // 1. Stop Speech recognition
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }

      // 2. Stop audio recording
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }

      setIsRecording(false);
      toast.info("Recording stopped");
    } else {
      // Clear previous recording
      setAudioBlob(null);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }

      // 1. Start Speech recognition
      if (!recognitionRef.current) {
        toast.error("Speech-to-text not supported in this browser. Please type your answer manually.");
        return;
      }
      
      recognitionRef.current.start();
      setIsRecording(true);
      toast.info("Recording started... Speak now.");

      // 2. Start audio media recorder
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then((stream) => {
          const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
          mediaRecorderRef.current = mediaRecorder;
          audioChunksRef.current = [];

          mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
              audioChunksRef.current.push(event.data);
            }
          };

          mediaRecorder.onstop = () => {
            const compiledBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
            setAudioBlob(compiledBlob);
            setAudioUrl(URL.createObjectURL(compiledBlob));
            
            // Release the microphone
            stream.getTracks().forEach(track => track.stop());
          };

          mediaRecorder.start();
        })
        .catch((err) => {
          console.error("Audio recording permission denied or failed:", err);
          toast.error("Failed to access microphone for audio storage.");
          recognitionRef.current.stop();
          setIsRecording(false);
        });
    }
  };

  const clearAudio = () => {
    setAudioBlob(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    toast.info("Audio recording cleared");
  };

  const UpdateUserAnswer = async () => {
    if (!userAnswer.trim()) {
      toast.error("Please provide an answer");
      return;
    }

    setLoading(true);

    try {
      // Build FormData for multipart upload (text data + audio file)
      const formData = new FormData();
      formData.append('mockIdRef', interviewData?.mockId);
      formData.append('question', mockInterviewQuestion[activeQuestionIndex]?.question);
      formData.append('correctAns', mockInterviewQuestion[activeQuestionIndex]?.answer);
      formData.append('userAns', userAnswer);
      formData.append('userEmail', user?.primaryEmailAddress?.emailAddress);

      if (audioBlob) {
        formData.append('audio', audioBlob, `answer_${activeQuestionIndex}.webm`);
      }

      const response = await fetch('/api/answers', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to process answer');
      }

      const answerRecord = await response.json();
      
      onAnswerSave?.(answerRecord);

      toast.success("Answer and audio recorded successfully");
      
      // Reset states
      setUserAnswer("");
      setAudioBlob(null);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
      setIsRecording(false);
    } catch (error) {
      toast.error("Failed to save answer", {
        description: error.message
      });
      console.error("Answer save error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center flex-col relative w-full">
      {loading && (
        <div className="fixed inset-0 bg-black/70 z-[9999] flex flex-col justify-center items-center">
          <Loader2 className="h-16 w-16 animate-spin text-white mb-4" />
          <p className="text-white text-lg font-semibold">Saving your answer & uploading audio to Cloud...</p>
        </div>
      )}
      <div className="flex flex-col my-5 justify-center items-center bg-black rounded-lg p-5 w-full max-w-md">
        {webcamEnabled ? (
          <Webcam
            mirrored={true}
            style={{ height: 200, width: "100%" }}
            className="w-full h-[200px] object-cover rounded-lg"
            onUserMediaError={() => {
              toast.error("Webcam access error. Please check your camera permissions.");
              setWebcamEnabled(false);
            }}
          />
        ) : (
          <div className="w-full h-[200px] flex justify-center items-center bg-gray-800 rounded-lg">
            <p className="text-gray-400">Webcam Disabled</p>
          </div>
        )}
        
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => setWebcamEnabled(!webcamEnabled)}
        >
          {webcamEnabled ? (
            <>
              <CameraOff className="mr-2 h-4 w-4" /> Disable Webcam
            </>
          ) : (
            <>
              <Camera className="mr-2 h-4 w-4" /> Enable Webcam
            </>
          )}
        </Button>
      </div>

      {isAlreadyAnswered ? (
        <div className="w-full max-w-md p-6 text-center border border-green-200 bg-green-50 rounded-lg my-6 shadow-sm">
          <p className="text-green-800 font-bold text-lg mb-2">Answer Recorded ✓</p>
          <p className="text-sm text-green-700">
            You have already saved an answer for this question. Navigate to the next question using the buttons below, or click other questions in the grid to review.
          </p>
        </div>
      ) : (
        <>
          <div className="flex gap-4 items-center">
            <Button
              disabled={loading}
              variant="outline"
              className="my-6"
              onClick={StartStopRecording}
            >
              {isRecording ? (
                <span className="text-red-600 items-center animate-pulse flex gap-2 font-semibold">
                  <StopCircle /> Stop Recording
                </span>
              ) : (
                <span className="text-primary flex gap-2 items-center font-semibold">
                  <Mic /> Record Answer
                </span>
              )}
            </Button>

            {audioUrl && (
              <div className="flex gap-2 items-center bg-gray-100 rounded-full px-3 py-1 text-sm text-gray-700">
                <Play className="h-4 w-4 text-indigo-600" />
                <span>Ready to upload</span>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 rounded-full" onClick={clearAudio}>
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {audioUrl && (
            <div className="w-full max-w-sm mb-4">
              <p className="text-xs text-gray-500 mb-1 font-medium">Listen to your local recording:</p>
              <audio src={audioUrl} controls className="w-full h-8" />
            </div>
          )}

          <textarea
            className="w-full h-32 p-4 border rounded-md text-gray-800 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Your answer will appear here. You can also type/edit it directly..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
          />
        
          <Button
            className="mt-4 w-full md:w-auto"
            onClick={UpdateUserAnswer}
            disabled={loading || !userAnswer.trim()}
          >
            {loading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
            ) : (
              "Save Answer"
            )}
          </Button>
        </>
      )}
    </div>
  );
};

export default RecordAnswerSection;
