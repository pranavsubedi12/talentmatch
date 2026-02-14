'use client';

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";

function CandidateLandingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [loginStep, setLoginStep] = useState<'email' | 'verification'>('email');
  const [isLoading, setIsLoading] = useState(false);

  // Check if we need to auto-show login popup
  useEffect(() => {
    const shouldLogin = searchParams.get('login');
    if (shouldLogin === 'true') {
      setShowLoginForm(true);
    }
  }, [searchParams]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // Include cookies
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to send verification code');
        setIsLoading(false);
        return;
      }

      // Show success message
      if (data.devMode) {
        alert('Development mode: Check the terminal console for the verification code');
      }
      
      setLoginStep('verification');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // Important: Include cookies in the request
        body: JSON.stringify({ email, code: verificationCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Invalid verification code');
        setIsLoading(false);
        return;
      }

      // Save verified email to localStorage
      localStorage.setItem('verifiedEmail', email);
      
      // Set a flag to indicate we just verified (bypass auth check temporarily)
      sessionStorage.setItem('justVerified', 'true');
      
      // Wait a moment to ensure cookie is set
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Check if candidate profile already exists
      const profileCheckResponse = await fetch(`http://localhost:3001/api/candidates?email=${encodeURIComponent(email)}`, {
        credentials: 'include',
      });

      if (profileCheckResponse.ok) {
        const profileData = await profileCheckResponse.json();
        
        if (profileData.candidates && profileData.candidates.length > 0) {
          // Profile exists - redirect to Dashboard
          const candidate = profileData.candidates[0];
          localStorage.setItem('currentCandidateId', candidate.id || candidate._id);
          router.push('/candidate/Dashboard');
          return;
        }
      }
      
      // No profile exists - redirect to create profile
      router.push('/candidate/create');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to verify code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setLoginStep('email');
    setVerificationCode('');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="bg-slate-900 shadow-lg border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-white">TalentMatch</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('hero')} className="text-gray-300 hover:text-white transition-colors font-medium">
                Home
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-300 hover:text-white transition-colors font-medium">
                About
              </button>
              <a href="/jobs" className="text-gray-300 hover:text-white transition-colors font-medium">
                Find Job
              </a>
            </div>
            <div className="hidden md:block">
              <button
                onClick={() => setShowLoginForm(true)}
                className="px-4 sm:px-6 py-2.5 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors font-medium text-sm sm:text-base shadow-lg"
              >
                Sign In
              </button>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-2"
                aria-label="Toggle menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700 bg-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => scrollToSection('hero')}
                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-slate-700"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-slate-700"
              >
                About
              </button>
              <a
                href="/jobs"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-slate-700"
              >
                Find Job
              </a>
              <button
                onClick={() => setShowLoginForm(true)}
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium bg-teal-600 text-white hover:bg-teal-700"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Login Form Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <motion.div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close button */}
            <button
              onClick={() => setShowLoginForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {loginStep === 'email' ? 'Welcome Back' : 'Verify Your Email'}
              </h2>
              <p className="text-gray-600">
                {loginStep === 'email' 
                  ? 'Sign in to continue your journey' 
                  : `We sent a verification code to ${email}`}
              </p>
            </div>

            {loginStep === 'email' ? (
              <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-gray-900"
                    placeholder="you@example.com"
                    required
                    disabled={isLoading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending code...
                    </span>
                  ) : (
                    'Next'
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerificationSubmit} className="space-y-6">
                <div>
                  <label htmlFor="verification-code" className="block text-sm font-medium text-gray-700 mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    id="verification-code"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-gray-900 text-center text-2xl tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                    required
                    disabled={isLoading}
                    autoFocus
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Enter the 6-digit code sent to your email
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || verificationCode.length !== 6}
                  className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    'Verify & Continue'
                  )}
                </button>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleBackToEmail}
                    className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                  >
                    ← Back to email
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailSubmit}
                    className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Resend verification code
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="min-h-screen px-4 relative overflow-hidden flex items-center bg-black justify-center">
        {/* Background Image with Transparent Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/team-meeting.jpg')",
          }}
        ></div>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-linear-to-br from-slate-800/80 via-slate-700/85 to-gray-900/90"></div>
        
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl"></div>
        </div>
        
        <motion.div 
          className="max-w-5xl mx-auto text-center relative z-10 px-4"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-tight"
            variants={fadeInUp}
          >
            Find Your Dream Job
          </motion.h1>
          <motion.p 
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            variants={fadeInUp}
          >
            Discover opportunities that match your skills and ambitions. Take the next step in your career with roles designed to help you grow, contribute, and succeed.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            <motion.button
              onClick={() => setShowLoginForm(true)}
              className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-black text-white rounded-md transition-all font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Create Profile
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 sm:py-16 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-center text-gray-600 mb-12 sm:mb-16 max-w-2xl mx-auto text-base sm:text-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our streamlined process connects you with relevant opportunities through data-driven matching and direct employer engagement.
          </motion.p>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y-4 lg:divide-y-0 lg:divide-x-4 divide-teal-500"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div 
              className="pt-8 lg:pt-0 lg:pr-8"
              variants={fadeInUp}
            >
              <div className="flex flex-col items-start">
                <motion.span 
                  className="text-5xl font-bold text-slate-700 mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  1
                </motion.span>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900">
                  Build Your Profile
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Complete your professional profile including work experience, skills, education, and career preferences to enable accurate matching.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="pt-8 lg:pt-0 lg:px-8"
              variants={fadeInUp}
            >
              <div className="flex flex-col items-start">
                <motion.span 
                  className="text-5xl font-bold text-slate-700 mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                >
                  2
                </motion.span>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900">
                  Receive Matches
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our platform analyzes your profile against employer requirements to identify positions aligned with your qualifications and objectives.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="pt-8 lg:pt-0 lg:px-8"
              variants={fadeInUp}
            >
              <div className="flex flex-col items-start">
                <motion.span 
                  className="text-5xl font-bold text-slate-700 mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
                >
                  3
                </motion.span>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900">
                  Submit Applications
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Review matched opportunities and submit applications directly to hiring managers with your complete profile and credentials.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="pt-8 lg:pt-0 lg:pl-8"
              variants={fadeInUp}
            >
              <div className="flex flex-col items-start">
                <motion.span 
                  className="text-5xl font-bold text-slate-700 mb-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                >
                  4
                </motion.span>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900">
                  Interview & Accept
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Engage with employers through our platform, coordinate interviews, and negotiate offers to secure your next role.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-linear-to-br from-slate-50 via-white to-teal-50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why Choose TalentMatch
          </motion.h2>
          <motion.p 
            className="text-center text-gray-600 mb-12 sm:mb-16 max-w-2xl mx-auto text-base sm:text-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A comprehensive platform designed to streamline your job search and connect you with meaningful career opportunities.
          </motion.p>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div 
              className="group relative bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-teal-200"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-teal-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 bg-linear-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900 group-hover:text-teal-700 transition-colors">
                  Intuitive Interface
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Streamlined user experience with clear navigation and efficient workflows to manage your job search effectively.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="group relative bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-700 transition-colors">
                  Secure & Reliable
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Enterprise-grade security protecting your personal information with strict data privacy standards and verified employers.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="group relative bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-200"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-indigo-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 bg-linear-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900 group-hover:text-indigo-700 transition-colors">
                  Fast Results
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Receive relevant job matches within hours of profile completion, accelerating your path to new opportunities.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="group relative bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 bg-linear-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </motion.div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-900 group-hover:text-purple-700 transition-colors">
                  Data-Driven Insights
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Leverage analytics and market intelligence to understand salary trends, demand patterns, and optimize your applications.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 sm:py-10 md:py-12 px-4 bg-linear-to-br from-teal-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-teal-600/10 via-cyan-600/10 to-teal-600/10"></div>
        
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-teal-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        
        <motion.div 
          className="max-w-5xl mx-auto text-center relative z-10"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4"
            variants={fadeInUp}
          >
            Ready to Take the Next Step?
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-gray-200 mb-6 sm:mb-8 font-light"
            variants={fadeInUp}
          >
            Join thousands of candidates who found their dream jobs through TalentMatch.
          </motion.p>
          <motion.button
            onClick={() => setShowLoginForm(true)}
            className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-md transition-all font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Create Your Profile
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 sm:py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6">
            {/* Company Info */}
            <div>
              <h3 className="text-xl font-bold text-white mb-2">TalentMatch</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Connecting talented professionals with their dream careers through innovative matching technology.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-semibold text-white mb-2">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="/candidate/create" className="text-gray-400 hover:text-teal-500 transition-colors text-xs">Create Profile</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors text-xs">About Us</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors text-xs">How It Works</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs">Success Stories</a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-xs font-bold text-white mb-2">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs">Help Center</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs">Privacy Policy</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs">Terms of Service</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs">Cookie Policy</a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-bold text-white mb-2">Contact</h4>
              <ul className="space-y-2">
                <li className="text-gray-400 text-xs">
                  <span className="block">Email:</span>
                  <a href="mailto:info@talentmatch.com" className="hover:text-white transition-colors">info@talentmatch.com</a>
                </li>
                <li className="text-gray-400 text-xs">
                  <span className="block">Phone:</span>
                  <a href="tel:+9771234567890" className="hover:text-white transition-colors">+977-1234567890</a>
                </li>
                <li className="text-gray-400 text-xs">
                  <span className="block">Address:</span>
                  <span>Kapan, Kathmandu</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar - Copyright Centered */}
          <div className="border-t border-gray-800 pt-4">
            <p className="text-gray-500 text-xs text-center">
              © 2025 TalentMatch. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function CandidateLandingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 flex items-center justify-center"><p className="text-white">Loading...</p></div>}>
      <CandidateLandingPageContent />
    </Suspense>
  );
}
