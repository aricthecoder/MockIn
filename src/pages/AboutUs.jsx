import React from 'react'
import { 
  Users, 
  Award, 
  Briefcase
} from 'lucide-react'

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 font-outfit">
            About MockIn AI
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg md:text-xl text-gray-600 px-4 font-inter">
            Empowering professionals to ace interviews through intelligent, personalized AI coaching
          </p>
        </div>

        {/* Simple Description Section */}
        <div className="bg-white shadow-md rounded-2xl p-6 sm:p-10 md:p-12 mb-8 sm:mb-12 md:mb-16 border border-slate-100">
          <div className="space-y-6 text-gray-700 font-inter text-base sm:text-lg leading-relaxed max-w-4xl mx-auto">
            <p>
              <strong>MockIn AI</strong> is an intelligent, personalized interview preparation platform designed to help job seekers build confidence and ace their tech interviews. By leveraging advanced AI, the platform creates a realistic, adaptive mock interview experience tailored specifically for your target career.
            </p>
            <p>
              Based on your specific job role, experience level, tech stack, and uploaded resume, MockIn AI generates contextually relevant questions. As you speak your answers, the system transcribes your voice in real time and evaluates your responses—providing instant ratings, ideal comparison answers, and actionable suggestions for improvement.
            </p>
            <p>
              Whether you are preparing for entry-level engineering roles or senior architectural panels, MockIn AI adapts difficulty on the fly, offering the ultimate stress-free practice ground to refine your skills and double your chances of landing job offers.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 md:p-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-10 md:mb-12 font-outfit">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex justify-center">
                <Award className="w-12 h-12 text-indigo-600 mb-4" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 font-outfit">Continuous Learning</h3>
              <p className="text-sm text-gray-600 font-inter">Always striving to improve and provide better tools for professional growth.</p>
            </div>
            
            <div className="text-center bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex justify-center">
                <Users className="w-12 h-12 text-indigo-600 mb-4" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 font-outfit">Empowerment</h3>
              <p className="text-sm text-gray-600 font-inter">Supporting individuals in building confidence and achieving career success.</p>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex justify-center">
                <Briefcase className="w-12 h-12 text-indigo-600 mb-4" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 font-outfit">Excellence</h3>
              <p className="text-sm text-gray-600 font-inter">Delivering high-quality, impactful features to simplify interview preparation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
