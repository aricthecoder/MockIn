"use client"
import { Lightbulb, Volume2 } from 'lucide-react'
import React from 'react'

const QuestionsSection = ({
  mockInterviewQuestion,
  activeQuestionIndex,
  totalQuestions = 5,
  answeredQuestions = [],
  setActiveQuestionIndex
}) => {
  console.log("🚀 ~ file: QuestionsSection.jsx:4 ~ QuestionsSection ~ mockInterviewQuestion:", mockInterviewQuestion);
  const textToSpeach=(text)=>{
    if('speechSynthesis' in window){
        const speech = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(speech)
    }else{
        alert("Sorry, your browser does not support text to speech")
    }
  }

  return mockInterviewQuestion && (
    <div className='p-5 border rounded-lg my-10'>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {Array.from({ length: totalQuestions }).map((_, index) => {
                const isGenerated = index < mockInterviewQuestion.length;
                const questionText = mockInterviewQuestion[index]?.question;
                const isAnswered = questionText ? answeredQuestions.includes(questionText) : false;
                const isActive = activeQuestionIndex === index;

                return (
                    <h2
                      key={index}
                      onClick={() => {
                        if (isGenerated) {
                          setActiveQuestionIndex(index);
                        }
                      }}
                      className={`p-2 rounded-full text-xs md:text-sm text-center select-none transition-all duration-200 ${
                        isActive
                          ? 'bg-indigo-600 text-white font-semibold shadow-md'
                          : isAnswered
                          ? 'bg-green-100 text-green-800 border border-green-300 cursor-pointer hover:bg-green-200'
                          : isGenerated
                          ? 'bg-blue-100 text-blue-800 border border-blue-200 cursor-pointer hover:bg-blue-200'
                          : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
                      }`}
                    >
                      Question #{index + 1}
                      {isAnswered && " ✓"}
                    </h2>
                );
            })}
        </div>
            <h2 className='my-5 text-md md:text-lg'>
                {mockInterviewQuestion[activeQuestionIndex]?.question}
            </h2>
            <Volume2 className='cursor-pointer' onClick={()=>textToSpeach(mockInterviewQuestion[activeQuestionIndex]?.question)}/>
            <div className='border rounded-lg p-5 bg-blue-100 mt-20'>
                <h2 className='flex gap-2 items-center text-primary'>
                    <Lightbulb/>
                    <strong>Note:</strong>
                </h2>
                <h2 className='text-sm text-primary my-2'>
                  Enable Video Web Cam and Microphone to Start your AI Generated Mock Interview. It Has {totalQuestions} questions which you can answer one by one. The AI adapts difficulty based on your performance! At last you will get the report on the basis of your answers. NOTE: We never record your video, Web cam access can be disabled at any time.
                </h2>
            </div>
    </div>
  )
}

export default QuestionsSection