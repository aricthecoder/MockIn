import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Show } from '@clerk/react'
import { Toaster } from "@/components/ui/sonner"

// Layout Components
import Header from './components/dashboard/Header'
import Footer from './components/dashboard/Footer'

// Page Components
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import HowItWorks from './pages/HowItWorks'
import Dashboard from './pages/Dashboard'
import InterviewSetup from './pages/InterviewSetup'
import StartInterview from './pages/StartInterview'
import Feedback from './pages/Feedback'
import SignInPage from './pages/SignIn'
import SignUpPage from './pages/SignUp'

function ProtectedRoute({ children }) {
  return (
    <>
      <Show when="signed-in">
        {children}
      </Show>
      <Show when="signed-out">
        <Navigate to="/sign-in" replace />
      </Show>
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="antialiased min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        
        {/* Skip to Main Content link for accessibility */}
        <a 
          href="#main-content" 
          className="
            absolute 
            top-[-999px] 
            left-[-999px] 
            z-[-1] 
            focus:top-0 
            focus:left-0 
            focus:z-50 
            p-4 
            bg-indigo-600 
            text-white
          "
        >
          Skip to main content
        </a>

        <Header />
        <Toaster />

        <main 
          id="main-content" 
          className="
            flex-grow 
            pt-20
            max-w-7xl 
            mx-auto 
            w-full 
            px-4 
            sm:px-6 
            lg:px-8
          "
        >
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/sign-in/*" element={<SignInPage />} />
            <Route path="/sign-up/*" element={<SignUpPage />} />

            {/* Private Routes (Protected) */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/interview/:interviewId" 
              element={
                <ProtectedRoute>
                  <InterviewSetup />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/interview/:interviewId/start" 
              element={
                <ProtectedRoute>
                  <StartInterview />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/interview/:interviewId/feedback" 
              element={
                <ProtectedRoute>
                  <Feedback />
                </ProtectedRoute>
              } 
            />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
