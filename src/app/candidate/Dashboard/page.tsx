'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { mockCandidates, Candidate } from '@/data/mockCandidates';
import { mockRecruiterRequests, RecruiterRequest } from '@/data/mockRecruiterRequests';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { fetchApplications, createApplication, type JobApplication } from '@/lib/api/applications';

type SidebarOption = 'dashboard' | 'view-cv' | 'request' | 'applied' | 'settings';

function CandidateDashboardContent() {
  
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<SidebarOption>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const cvRef = useRef<HTMLDivElement>(null);
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOpenToWork, setIsOpenToWork] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  
  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [jobRecommendations, setJobRecommendations] = useState(true);
  const [marketingUpdates, setMarketingUpdates] = useState(false);
  const [profileVisibility, setProfileVisibility] = useState(true);
  
  // Recruiter requests state
  const [requests, setRequests] = useState<RecruiterRequest[]>(mockRecruiterRequests);
  const [appliedJobs, setAppliedJobs] = useState<JobApplication[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  
  // Search and filter state for job requests
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJobType, setFilterJobType] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  
  // Toast notification state
  const [toast, setToast] = useState<{show: boolean; message: string; type: 'success' | 'error' | 'info'}>({show: false, message: '', type: 'success'});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Mock notifications data - Job requests only
  const notifications = [
    {
      id: 1,
      type: 'job_request',
      title: 'New Job Request',
      message: 'Tech Corp is interested in your profile for Senior Developer',
      timestamp: '2 hours ago',
      read: false,
      icon: '💼'
    },
    {
      id: 2,
      type: 'job_request',
      title: 'New Job Opportunity',
      message: 'InnovateLabs wants to interview you for Full Stack Engineer position',
      timestamp: '5 hours ago',
      read: false,
      icon: '💼'
    },
    {
      id: 3,
      type: 'job_request',
      title: 'Job Request Received',
      message: 'StartupX is interested in your profile for Lead Developer role',
      timestamp: '1 day ago',
      read: true,
      icon: '💼'
    },
    {
      id: 4,
      type: 'job_request',
      title: 'New Position Available',
      message: 'CloudTech Solutions sent you a job opportunity for DevOps Engineer',
      timestamp: '2 days ago',
      read: true,
      icon: '💼'
    },
    {
      id: 5,
      type: 'job_request',
      title: 'Exclusive Job Offer',
      message: 'FinTech Pro invited you to apply for Senior Backend Developer',
      timestamp: '3 days ago',
      read: true,
      icon: '💼'
    },
  ];
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  // Show toast notification
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({show: true, message, type});
    setTimeout(() => setToast({show: false, message: '', type: 'success'}), 3000);
  };

  // Check if profile exists in localStorage
  useEffect(() => {
    const fetchProfile = async () => {
      // Get verified email from localStorage
      const verifiedEmail = localStorage.getItem('verifiedEmail');
      
      if (!verifiedEmail) {
        setLoading(false);
        return;
      }

      try {
        // Fetch candidate data from MongoDB by email
        const response = await fetch(`http://localhost:3001/api/candidates?email=${encodeURIComponent(verifiedEmail)}`, {
          credentials: 'include',
        });

        if (response.ok) {
          const data = await response.json();
          if (data.candidates && data.candidates.length > 0) {
            const foundCandidate = data.candidates[0];
            setCandidate(foundCandidate);
            // Store the ID for future use (MongoDB _id is also available as id now)
            localStorage.setItem('currentCandidateId', foundCandidate.id || foundCandidate._id);
          }
        }
      } catch (error) {
        console.error('Error fetching candidate profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Refresh candidate data when returning from edit
  useEffect(() => {
    const refreshProfile = async () => {
      const verifiedEmail = localStorage.getItem('verifiedEmail');
      if (!verifiedEmail) return;

      try {
        const response = await fetch(`http://localhost:3001/api/candidates?email=${encodeURIComponent(verifiedEmail)}`, {
          credentials: 'include',
        });

        if (response.ok) {
          const data = await response.json();
          if (data.candidates && data.candidates.length > 0) {
            const foundCandidate = data.candidates[0];
            setCandidate(foundCandidate);
            localStorage.setItem('currentCandidateId', foundCandidate.id || foundCandidate._id);
          }
        }
      } catch (error) {
        console.error('Error refreshing candidate profile:', error);
      }
    };

    // Check if profile was recently updated
    const checkForUpdates = () => {
      const profileUpdated = localStorage.getItem('profileUpdated');
      if (profileUpdated) {
        refreshProfile();
        localStorage.removeItem('profileUpdated');
      }
    };

    // Listen for when the page becomes visible (user returns from edit page)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkForUpdates();
        refreshProfile();
      }
    };

    // Listen for focus events (when user returns to tab/window)
    const handleFocus = () => {
      checkForUpdates();
      refreshProfile();
    };

    // Check immediately when component mounts
    checkForUpdates();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);

    // Listen for popstate (browser back/forward)
    const handlePopstate = () => {
      checkForUpdates();
      refreshProfile();
    };
    
    window.addEventListener('popstate', handlePopstate);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('popstate', handlePopstate);
    };
  }, []);

  // Fetch applied jobs from database
  useEffect(() => {
    const loadApplications = async () => {
      try {
        const applications = await fetchApplications();
        setAppliedJobs(applications);
      } catch (error) {
        console.error('Error fetching applications:', error);
        showToast('Failed to load applied jobs', 'error');
      }
    };

    loadApplications();
  }, []);

  // Handle scroll to hide hamburger button when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down
        setIsScrolling(true);
      } else {
        // Scrolling up or at top
        setIsScrolling(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);
  
  // Handle click outside notification dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);


  // Check profile completion
  const checkProfileCompletion = () => {
    if (!candidate) {
      return {
        isComplete: false,
        missingFields: [],
        completionPercentage: 0,
      };
    }

    const requiredFields = {
      'Skills (minimum 1)': candidate.skills.length >= 1,
      'Education': candidate.education.length > 0,
      'Profile Picture': !!candidate.profilePicture
      
    };

    const missing = Object.entries(requiredFields)
      .filter(([_, value]) => !value)
      .map(([key]) => key);

    return {
      isComplete: missing.length === 0,
      missingFields: missing,
      completionPercentage: Math.round(
        ((Object.keys(requiredFields).length - missing.length) / Object.keys(requiredFields).length) * 100
      ),
    };
  };

  const profileStatus = candidate ? checkProfileCompletion() : { isComplete: false, missingFields: [], completionPercentage: 0 };

  // Download CV as PDF (using print functionality)
  const handleDownloadCV = () => {
    window.print();
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      // Even if the server response fails, still clear local data and redirect
      // Clear any local storage data
      localStorage.removeItem('currentCandidateId');
      localStorage.removeItem('verifiedEmail');
      
      // Force a hard redirect to ensure middleware runs and cookies are cleared
      window.location.href = '/candidate';
    } catch (error) {
      console.error('Error during logout:', error);
      // Still logout on client side even if API fails
      localStorage.removeItem('currentCandidateId');
      localStorage.removeItem('verifiedEmail');
      window.location.href = '/candidate';
    }
  };

  // Render empty state when no profile exists
  const renderEmptyState = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md mx-auto p-8">
        <svg
          className="mx-auto h-24 w-24 text-gray-400 mb-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <h2 className="text-2xl font-bold text-white mb-3">Create Your Profile</h2>
        <p className="text-gray-300 mb-6">
          You haven't created your profile yet. Get started by creating your candidate profile to access all dashboard features.
        </p>
        <button
          onClick={() => router.push('/candidate/create')}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <svg
            className="mr-2 h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Create Profile Now
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const renderDashboard = () => {
    if (!candidate) return renderEmptyState();
    
    const pendingRequests = requests.filter((req) => req.status === 'pending');
    const statusCounts = appliedJobs.reduce(
      (acc, job) => {
        acc[job.status] += 1;
        return acc;
      },
      {
        interested: 0,
        applied: 0,
        'not-interested': 0,
        accepted: 0,
        rejected: 0,
      } as Record<JobApplication['status'], number>
    );
    const totalApplications = appliedJobs.length;
    const responseRate = totalApplications
      ? Math.round(((statusCounts.accepted + statusCounts.rejected) / totalApplications) * 100)
      : 0;
    const recentActivity = [
      ...appliedJobs.map((job) => ({
        id: job._id,
        title: `${job.companyName} • ${job.jobTitle}`,
        subtitle: `Status: ${job.status.replace('-', ' ')}`,
        date: job.appliedDate,
        type: 'application' as const,
      })),
      ...pendingRequests.map((req) => ({
        id: req.id,
        title: `Recruiter request from ${req.companyName}`,
        subtitle: req.jobTitle,
        date: req.sentDate,
        type: 'request' as const,
      })),
    ]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4);
    
    return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="ml-16">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            Welcome back, {candidate.fullName.split(' ')[0]}!
          </h1>
          <p className="text-gray-300 mt-1">Manage your profile and track your career journey</p>
        </div>
        <div className="flex items-center space-x-3">
          {candidate.profilePicture && (
            <img
              src={candidate.profilePicture}
              alt={candidate.fullName}
              className="w-16 h-16 rounded-full object-cover border-2 border-blue-400 shadow-lg shadow-blue-500/50"
            />
          )}
        </div>
      </div>

      {/* Profile Completion Warning */}
      {!profileStatus.isComplete && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-500/20 backdrop-blur-sm border-l-4 border-amber-400 p-4 rounded-r-lg shadow-xl"
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg
                className="h-6 w-6 text-amber-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-sm font-medium text-amber-100">
                Complete Your Profile
              </h3>
              <div className="mt-2 text-sm text-amber-50">
                <p className="mb-2">
                  Your profile is {profileStatus.completionPercentage}% complete. Please add the
                  following information to maximize your visibility:
                </p>
                <ul className="list-disc list-inside space-y-1">
                  {profileStatus.missingFields.map((field) => (
                    <li key={field}>{field}</li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => router.push('/candidate/edit')}
                className="mt-3 text-sm font-medium text-amber-200 hover:text-amber-100 underline"
              >
                Complete your profile now →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Profile Completion Progress - Only show if not complete */}
      {profileStatus.completionPercentage < 100 && (
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-white">Profile Completion</h2>
            <span className="text-2xl font-bold text-indigo-600">
              {profileStatus.completionPercentage}%
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${profileStatus.completionPercentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-3 rounded-full ${
                profileStatus.completionPercentage === 100
                  ? 'bg-green-500'
                  : profileStatus.completionPercentage >= 70
                  ? 'bg-indigo-600'
                  : profileStatus.completionPercentage >= 40
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }`}
            />
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-lg shadow-xl border border-blue-500/30 p-6 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 bg-indigo-100 rounded-lg">
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm text-blue-300">Experience</p>
              <p className="text-xl font-bold text-white">
                {candidate.experienceYears} Years
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-lg shadow-xl border border-green-500/30 p-6 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm text-green-300">Skills</p>
              <p className="text-xl font-bold text-white">{candidate.skills.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md rounded-lg shadow-xl border border-purple-500/30 p-6 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm text-purple-300">Education</p>
              <p className="text-xl font-bold text-white">{candidate.education.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Opportunity Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Applications Snapshot</h2>
              <p className="text-sm text-gray-400">Status breakdown and response rate</p>
            </div>
            <button
              onClick={() => setActiveSection('applied')}
              className="text-sm text-indigo-300 hover:text-indigo-200 transition-colors"
            >
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900/40 border border-slate-700/50 rounded-lg p-4">
              <p className="text-xs text-gray-400">Total Applications</p>
              <p className="text-2xl font-bold text-white mt-1">{totalApplications}</p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>Response rate</span>
                  <span>{responseRate}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500"
                    style={{ width: `${responseRate}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="bg-slate-900/40 border border-slate-700/50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-3">Status Breakdown</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center justify-between bg-slate-800/60 rounded-md px-3 py-2">
                  <span className="text-gray-300">Interested</span>
                  <span className="text-white font-semibold">{statusCounts.interested}</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/60 rounded-md px-3 py-2">
                  <span className="text-gray-300">Applied</span>
                  <span className="text-white font-semibold">{statusCounts.applied}</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/60 rounded-md px-3 py-2">
                  <span className="text-gray-300">Accepted</span>
                  <span className="text-white font-semibold">{statusCounts.accepted}</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/60 rounded-md px-3 py-2">
                  <span className="text-gray-300">Rejected</span>
                  <span className="text-white font-semibold">{statusCounts.rejected}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Action Center</h2>
            <span className="text-xs text-emerald-300 bg-emerald-500/10 px-2 py-1 rounded-full">Live</span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between bg-slate-900/40 rounded-md p-3 border border-slate-700/40">
              <div>
                <p className="text-sm font-medium text-white">Open to work</p>
                <p className="text-xs text-gray-400">Show recruiters you are available</p>
              </div>
              <button
                onClick={() => setIsOpenToWork(!isOpenToWork)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isOpenToWork ? 'bg-emerald-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isOpenToWork ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between bg-slate-900/40 rounded-md p-3 border border-slate-700/40">
              <div>
                <p className="text-sm font-medium text-white">Profile visibility</p>
                <p className="text-xs text-gray-400">Control who can see you</p>
              </div>
              <button
                onClick={() => setProfileVisibility(!profileVisibility)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  profileVisibility ? 'bg-indigo-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    profileVisibility ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            {!profileStatus.isComplete && (
              <button
                onClick={() => router.push('/candidate/edit')}
                className="w-full text-left px-3 py-2 rounded-md bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20 transition-colors"
              >
                Complete your profile (+{profileStatus.missingFields.length} tasks)
              </button>
            )}
            {pendingRequests.length > 0 && (
              <button
                onClick={() => setActiveSection('request')}
                className="w-full text-left px-3 py-2 rounded-md bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                Respond to {pendingRequests.length} recruiter request{pendingRequests.length > 1 ? 's' : ''}
              </button>
            )}
            {pendingRequests.length === 0 && profileStatus.isComplete && (
              <div className="px-3 py-2 rounded-md bg-slate-900/40 text-gray-300">
                You are all caught up. Keep your profile fresh!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Overview */}
      <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
        <h2 className="text-xl font-bold text-white mb-4">Profile Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-400">Desired Role</p>
              <p className="text-base font-medium text-white">{candidate.primaryRole}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Experience Level</p>
              <p className="text-base font-medium text-white">{candidate.experienceLevel}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Location</p>
              <p className="text-base font-medium text-white">
                {candidate.city}, {candidate.country}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-400">Location Preference</p>
              <p className="text-base font-medium text-white">
                {candidate.locationPreference}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Job Types</p>
              <p className="text-base font-medium text-white">
                {candidate.jobTypes.join(', ')}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-base font-medium text-white">{candidate.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Overview and Analytics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills Overview */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-bold text-white mb-4">Top Skills</h2>
          <div className="flex flex-wrap gap-3">
            {candidate.skills.slice(0, 6).map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/30 text-blue-100 border border-blue-400/50 hover:bg-blue-500/40 transition-all duration-200"
              >
                {skill.name} • {skill.level}
              </span>
            ))}
          </div>
        </div>

        {/* Analytics - Profile Views */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-bold text-white mb-4">Profile Views (Last 7 Days)</h2>
          <div className="flex items-end justify-between h-40 gap-2">
            {[0, 0, 0, 0, 0, 0, 0].map((views, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(views / 35) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-md relative group cursor-pointer hover:from-indigo-500 hover:to-indigo-300 transition-all"
                >
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 px-2 py-1 rounded">
                    {views}
                  </span>
                </motion.div>
                <span className="text-xs text-gray-400 mt-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-400">Total Views:</span>
            <span className="text-white font-bold text-lg">0</span>
          </div>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Share Profile Link */}
        <div className="bg-gradient-to-br from-teal-900/40 to-teal-800/40 backdrop-blur-md rounded-lg shadow-xl border border-teal-600/50 p-6 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">Share Your Profile</h3>
              <p className="text-teal-100 text-sm mb-4">
                Share your profile link with recruiters and potential employers
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={`talentmatch.com/profile/${candidate.id}`}
                  className="flex-1 px-3 py-2 bg-slate-900/50 border border-teal-600/30 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`talentmatch.com/profile/${candidate.id}`);
                    showToast('Profile link copied to clipboard!', 'success');
                  }}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-600/50 p-6 hover:shadow-2xl hover:shadow-slate-500/20 transition-all duration-300">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">Recent Activity</h3>
              <p className="text-slate-100 text-sm mb-4">
                Track your latest profile updates and interactions
              </p>
              <div className="space-y-2">
                {recentActivity.length === 0 ? (
                  <div className="flex items-center text-sm text-slate-200">
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    No recent activity
                  </div>
                ) : (
                  recentActivity.map((item) => (
                    <div key={`${item.type}-${item.id}`} className="flex items-start gap-3 text-sm text-slate-100">
                      <div className={`mt-1 h-2 w-2 rounded-full ${item.type === 'application' ? 'bg-indigo-400' : 'bg-emerald-400'}`} />
                      <div className="flex-1">
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="text-xs text-slate-300">{item.subtitle}</p>
                      </div>
                      <span className="text-xs text-slate-400 whitespace-nowrap">
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
  };

  const renderRequest = () => {
    if (!candidate) return renderEmptyState();
    
    // Filter pending requests
    let filteredRequests = requests.filter(req => req.status === 'pending');
    
    // Apply search filter
    if (searchTerm) {
      filteredRequests = filteredRequests.filter(req =>
        req.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.requiredSkills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply job type filter
    if (filterJobType !== 'all') {
      filteredRequests = filteredRequests.filter(req => req.jobType === filterJobType);
    }
    
    // Apply location filter
    if (filterLocation !== 'all') {
      filteredRequests = filteredRequests.filter(req => req.location.includes(filterLocation));
    }
    
    const pendingRequests = filteredRequests;
    
    // Get unique job types and locations for filter dropdowns
    const allJobTypes = [...new Set(requests.filter(req => req.status === 'pending').map(req => req.jobType))];
    const allLocations = [...new Set(requests.filter(req => req.status === 'pending').map(req => req.location.split(',')[0].trim()))];
    
    // Handle clear filters
    const handleClearFilters = () => {
      setSearchTerm('');
      setFilterJobType('all');
      setFilterLocation('all');
    };
    
    // Handle interested action
    const handleInterested = async (requestId: string) => {
      const interestedRequest = requests.find(req => req.id === requestId);
      if (!interestedRequest) return;

      try {
        // Save to database via API
        const application = await createApplication({
          jobRequestId: interestedRequest.id,
          companyName: interestedRequest.companyName,
          companyLogo: interestedRequest.companyLogo,
          recruiterName: interestedRequest.recruiterName,
          jobTitle: interestedRequest.jobTitle,
          location: interestedRequest.location,
          jobType: interestedRequest.jobType,
          salary: interestedRequest.salary,
          description: interestedRequest.description,
          requiredSkills: interestedRequest.requiredSkills,
          status: 'interested',
        });

        // Add to applied jobs state
        setAppliedJobs(prev => [application, ...prev]);
        
        // Remove from pending requests
        setRequests(prevRequests => prevRequests.filter(req => req.id !== requestId));
        
        showToast('Successfully marked as interested!', 'success');
      } catch (error: any) {
        console.error('Error creating application:', error);
        showToast(error.message || 'Failed to save application', 'error');
      }
    };
    
    // Handle not interested action
    const handleNotInterested = (requestId: string) => {
      setRequests(prevRequests => 
        prevRequests.map(req => 
          req.id === requestId ? { ...req, status: 'not-interested' as const } : req
        )
      );
    };
    
    return (
    <div className="space-y-6">
      {/* Header with gradient */}
      <div className="ml-16">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-indigo-500/20 rounded-lg">
            <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">Job Requests</h1>
            <p className="text-gray-300 mt-1">Companies interested in your profile</p>
          </div>
        </div>
        {pendingRequests.length > 0 && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="text-blue-200 font-medium text-sm">{pendingRequests.length} new {pendingRequests.length === 1 ? 'request' : 'requests'}</span>
          </div>
        )}
      </div>
      
      {/* Search and Filter Section */}
      <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by job title, company, skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
          
          {/* Job Type Filter */}
          <div className="w-full md:w-48">
            <select
              value={filterJobType}
              onChange={(e) => setFilterJobType(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer"
            >
              <option value="all">All Job Types</option>
              {allJobTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          {/* Location Filter */}
          <div className="w-full md:w-48">
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer"
            >
              <option value="all">All Locations</option>
              {allLocations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
          
          {/* Clear Filters Button */}
          {(searchTerm || filterJobType !== 'all' || filterLocation !== 'all') && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleClearFilters}
              className="px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 rounded-lg transition-all font-medium whitespace-nowrap"
            >
              Clear Filters
            </motion.button>
          )}
        </div>
        
        {/* Active Filters Display */}
        {(searchTerm || filterJobType !== 'all' || filterLocation !== 'all') && (
          <div className="mt-4 flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-full text-sm">
                Search: {searchTerm}
                <button onClick={() => setSearchTerm('')} className="hover:text-indigo-100">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {filterJobType !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500/20 border border-green-500/30 text-green-300 rounded-full text-sm">
                Type: {filterJobType}
                <button onClick={() => setFilterJobType('all')} className="hover:text-green-100">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            {filterLocation !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full text-sm">
                Location: {filterLocation}
                <button onClick={() => setFilterLocation('all')} className="hover:text-purple-100">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {pendingRequests.length === 0 ? (
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-8">
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 bg-indigo-500/20 rounded-full flex items-center justify-center mb-6">
              <svg
                className="h-12 w-12 text-indigo-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">No Pending Requests</h3>
            <p className="mt-2 text-base text-gray-400">
              You have responded to all requests or there are no new requests at this time.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {pendingRequests.map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-lg shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  {/* Company Info */}
                  <div className="flex items-start space-x-4 flex-1">
                    <img
                      src={request.companyLogo}
                      alt={request.companyName}
                      className="w-16 h-16 rounded-lg object-cover border-2 border-blue-400 shadow-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-gray-900">{request.jobTitle}</h3>
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full border border-indigo-200">
                          {request.jobType}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium">{request.companyName}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {request.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {request.salary}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Date Badge */}
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {new Date(request.sentDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                {/* Job Description */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-700 text-sm leading-relaxed">{request.description}</p>
                </div>

                {/* Required Skills */}
                <div className="mt-4">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Required Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {request.requiredSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full border border-indigo-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recruiter Info */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Recruiter:</span> <span className="text-indigo-600">{request.recruiterName}</span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => handleInterested(request.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Interested
                  </button>
                  <button
                    onClick={() => handleNotInterested(request.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Not Interested
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
    );
  };

  const renderApplied = () => {
    if (!candidate) return renderEmptyState();
    
    return (
    <div className="space-y-6">
      <div className="ml-16">
        <h1 className="text-3xl font-bold text-white drop-shadow-lg">Applied Jobs</h1>
        <p className="text-gray-300 mt-1">Track your job applications and their status</p>
      </div>

      {/* Stage Pipeline */}
      <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Applied */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                Applied
              </h3>
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">{appliedJobs.length}</span>
            </div>
            <div className="space-y-2 min-h-[200px]">
              {appliedJobs.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-8">No applications</p>
              ) : (
                appliedJobs.map((job) => (
                  <div key={job._id} className="bg-slate-800/50 rounded p-3 border border-blue-500/30">
                    <p className="text-xs font-semibold text-white truncate">{job.jobTitle}</p>
                    <p className="text-xs text-gray-300 truncate">{job.companyName}</p>
                    <p className="text-xs text-gray-400 mt-1">{job.location}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Under Review */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                Under Review
              </h3>
              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full">0</span>
            </div>
            <div className="space-y-2 min-h-[200px]">
              <p className="text-xs text-gray-400 text-center py-8">No applications</p>
            </div>
          </div>

          {/* Interviewing */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Interviewing
              </h3>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">0</span>
            </div>
            <div className="space-y-2 min-h-[200px]">
              <p className="text-xs text-gray-400 text-center py-8">No applications</p>
            </div>
          </div>

          {/* Offer/Rejected */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                Final
              </h3>
              <span className="text-xs bg-gray-500/20 text-gray-300 px-2 py-1 rounded-full">0</span>
            </div>
            <div className="space-y-2 min-h-[200px]">
              <p className="text-xs text-gray-400 text-center py-8">No applications</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-slate-700/50">
          <div className="flex items-center justify-center gap-6 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Offer</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Rejected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
  };

  const renderSettings = () => {
    return (
      <div className="space-y-6">
        <div className="ml-16">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">Settings</h1>
          <p className="text-gray-300 mt-1">Manage your account preferences and privacy</p>
        </div>

        {/* Account Settings */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="h-6 w-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Account Settings
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                value={candidate?.email || ''}
                disabled
                className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-gray-400 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="h-6 w-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Notification Preferences
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-700/50">
              <div>
                <h3 className="text-sm font-medium text-white">Email Notifications</h3>
                <p className="text-xs text-gray-400 mt-1">Receive updates about job applications</p>
              </div>
              <button 
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  emailNotifications ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  emailNotifications ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-slate-700/50">
              <div>
                <h3 className="text-sm font-medium text-white">Job Recommendations</h3>
                <p className="text-xs text-gray-400 mt-1">Get personalized job suggestions</p>
              </div>
              <button 
                onClick={() => setJobRecommendations(!jobRecommendations)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  jobRecommendations ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  jobRecommendations ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="text-sm font-medium text-white">Marketing Updates</h3>
                <p className="text-xs text-gray-400 mt-1">Receive news and product updates</p>
              </div>
              <button 
                onClick={() => setMarketingUpdates(!marketingUpdates)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  marketingUpdates ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  marketingUpdates ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-slate-800/60 backdrop-blur-md rounded-lg shadow-xl border border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="h-6 w-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Privacy & Data
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-700/50">
              <div>
                <h3 className="text-sm font-medium text-white">Profile Visibility</h3>
                <p className="text-xs text-gray-400 mt-1">Control who can see your profile</p>
              </div>
              <button 
                onClick={() => setProfileVisibility(!profileVisibility)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  profileVisibility ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  profileVisibility ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            
            <div className="py-3">
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="text-sm text-red-400 hover:text-red-300 font-medium transition-colors"
              >
                Delete Account
              </button>
              <p className="text-xs text-gray-500 mt-1">Permanently delete your account and data</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderViewCV = () => {
    if (!candidate) return renderEmptyState();
    
    return (
    <div className="space-y-6">
      <div className="flex items-center justify-between print:hidden ml-16">
        <div>
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">View CV</h1>
          <p className="text-gray-300 mt-1">Preview and download your curriculum vitae</p>
        </div>
        <button
          onClick={handleDownloadCV}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-slate-800 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
        >
          <svg
            className="mr-2 h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download CV
        </button>
      </div>

      {/* CV Document */}
      <div ref={cvRef} id="cv-content" className="bg-white shadow-lg pb-8 cv-container print:w-[210mm]" style={{margin: '0 auto', maxWidth: '210mm'}}>
        {/* Header Section */}
        <div className="border-b-4 border-slate-800 px-4 sm:px-8 md:px-12 py-6 md:py-8 bg-gradient-to-br from-slate-50 to-gray-50">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 md:gap-8">
            {/* Profile Picture */}
            <div className="shrink-0">
              {candidate.profilePicture ? (
                <img 
                  src={candidate.profilePicture} 
                  alt={candidate.fullName}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-slate-800"
                />
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-slate-800 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold border-4 border-slate-700">
                  {candidate.fullName.charAt(0)}
                </div>
              )}
            </div>

            {/* Name and Contact */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-2 print:text-slate-800">{candidate.fullName}</h1>
              <p className="text-lg sm:text-xl text-slate-700 font-semibold mb-4 print:text-slate-700">{candidate.primaryRole}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 print:text-gray-600">Email:</span>
                  <span className="text-gray-900 print:text-gray-900">{candidate.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 print:text-gray-600">Phone:</span>
                  <span className="text-gray-900 print:text-gray-900">{candidate.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 print:text-gray-600">Location:</span>
                  <span className="text-gray-900 print:text-gray-900">
                    {candidate.city}, {candidate.country}
                  </span>
                </div>
                {candidate.dateOfBirth && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 print:text-gray-600">DOB:</span>
                    <span className="text-gray-900 print:text-gray-900">{candidate.dateOfBirth}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-8 md:px-12 py-6 md:py-8 space-y-6">
          {/* Professional Summary */}
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800 print:text-slate-800 print:border-slate-800">PROFESSIONAL SUMMARY</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-600 font-medium print:text-gray-600">Experience Level</p>
                <p className="text-gray-900 print:text-gray-900">{candidate.experienceLevel}</p>
              </div>
              <div>
                <p className="text-gray-600 font-medium print:text-gray-600">Years of Experience</p>
                <p className="text-gray-900 print:text-gray-900">{candidate.experienceYears}+ Years</p>
              </div>
              <div>
                <p className="text-gray-600 font-medium print:text-gray-600">Location Preference</p>
                <p className="text-gray-900 print:text-gray-900">{candidate.locationPreference}</p>
              </div>
              <div>
                <p className="text-gray-600 font-medium print:text-gray-600">Job Types</p>
                <p className="text-gray-900 print:text-gray-900">{candidate.jobTypes.join(', ')}</p>
              </div>
              {candidate.expectedSalaryRange && (
                <div>
                  <p className="text-gray-600 font-medium print:text-gray-600">Expected Salary</p>
                  <p className="text-gray-900 print:text-gray-900">{candidate.expectedSalaryRange}</p>
                </div>
              )}
              {candidate.availability && (
                <div>
                  <p className="text-gray-600 font-medium print:text-gray-600">Availability</p>
                  <p className="text-gray-900 print:text-gray-900">{candidate.availability}</p>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800 print:text-slate-800 print:border-slate-800">CORE SKILLS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {candidate.skills.map((skill, index) => (
                <div key={index} className="text-sm">
                  <span className="text-gray-900 font-medium print:text-gray-900">{skill.name}</span>
                  <span className="text-gray-500 text-xs ml-2">({skill.level})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          {candidate.education && candidate.education.length > 0 && candidate.education[0].degree && (
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800 print:text-slate-800 print:border-slate-800">EDUCATION</h2>
              <div className="space-y-4">
                {candidate.education.map((edu, index) => (
                  edu.degree && (
                    <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-0">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 print:text-gray-900">{edu.degree} in {edu.field}</p>
                        <p className="text-gray-700 text-sm print:text-gray-700">{edu.institution}</p>
                      </div>
                      <span className="text-sm text-gray-600 whitespace-nowrap sm:ml-4">
                        {edu.startYear} - {edu.endYear || "Present"}
                      </span>
                    </div>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {candidate.workExperiences && candidate.workExperiences.length > 0 && (
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800 print:text-slate-800 print:border-slate-800">WORK EXPERIENCE</h2>
              <div className="space-y-5">
                {candidate.workExperiences.map((exp, index) => (
                  <div key={index} className="break-inside-avoid">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1 sm:gap-0">
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 print:text-gray-900">{exp.position}</p>
                        <p className="text-gray-700 font-medium print:text-gray-700">{exp.company}</p>
                      </div>
                      <span className="text-sm text-gray-600 whitespace-nowrap sm:ml-4">
                        {exp.startYear} - {exp.endYear || "Present"}
                      </span>
                    </div>
                    {exp.keyResponsibilities && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-gray-700 mb-1 print:text-gray-700">Key Responsibilities:</p>
                        <p className="text-sm text-gray-800 leading-relaxed print:text-gray-800">{exp.keyResponsibilities}</p>
                      </div>
                    )}
                    {exp.majorAchievements && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-gray-700 mb-1 print:text-gray-700">Major Achievements:</p>
                        <p className="text-sm text-gray-800 leading-relaxed print:text-gray-800">{exp.majorAchievements}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Professional Links */}
          {candidate.links && Object.keys(candidate.links).length > 0 && (
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800">PROFESSIONAL LINKS</h2>
              <div className="space-y-1">
                {Object.entries(candidate.links).map(([key, url]) => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <span className="text-gray-700 font-medium capitalize">{key}:</span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-700 hover:underline break-all"
                    >
                      {url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Watermark */}
          <div className="border-t-2 border-slate-800 pt-4 mt-8 print:border-slate-800">
            <p className="text-center text-sm text-gray-500 font-medium print:text-gray-500">
              Built by <span className="text-slate-800 font-bold print:text-slate-800">TalentMatch</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-slate-950/80 backdrop-blur-sm shadow-lg border-b border-slate-600/30 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">TalentMatch</h1>
            </div>
            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  
                </button>
                
                {/* Notification Dropdown */}
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-96 bg-slate-800/95 backdrop-blur-md rounded-lg shadow-2xl border border-slate-700/50 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-slate-700/50">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold text-white">Notifications</h3>
                          {unreadCount > 0 && (
                            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded-full border border-red-500/30">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center">
                            <p className="text-gray-400 text-sm">No notifications yet</p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <motion.div
                              key={notification.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              className={`p-4 border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors cursor-pointer ${
                                !notification.read ? 'bg-indigo-500/10' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div className="text-2xl">{notification.icon}</div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="text-sm font-semibold text-white truncate">
                                      {notification.title}
                                    </h4>
                                    {!notification.read && (
                                      <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1"></span>
                                    )}
                                  </div>
                                  <p className="text-xs text-gray-300 mt-1 line-clamp-2">
                                    {notification.message}
                                  </p>
                                  <p className="text-xs text-gray-500 mt-2">{notification.timestamp}</p>
                                </div>
                              </div>
                            </motion.div>
                          ))
                        )}
                      </div>
                      <div className="p-3 border-t border-slate-700/50 bg-slate-900/50">
                        <button className="w-full text-center text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                          View all notifications
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* User Profile Badge */}
              {candidate && (
                <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
                  {candidate.profilePicture ? (
                    <img
                      src={candidate.profilePicture}
                      alt={candidate.fullName}
                      className="w-8 h-8 rounded-full object-cover border-2 border-indigo-400"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                      {candidate.fullName.charAt(0)}
                    </div>
                  )}
                  <span className="text-sm text-gray-300 hidden md:block">
                    {candidate.fullName.split(' ')[0]}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hamburger Menu Button - Below Header */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-[85px] z-40 p-2 rounded-md text-gray-300 hover:text-white hover:bg-slate-800 bg-slate-900/80 backdrop-blur-sm shadow-lg transition-all duration-300 ${
          sidebarOpen ? 'left-[272px]' : 'left-4'
        } ${
          isScrolling ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Main Container with top padding for fixed header */}
      <div className="pt-[73px] flex">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed top-[73px] left-0 w-64 bg-slate-800/95 backdrop-blur-sm shadow-lg border-r border-slate-700/50 flex flex-col min-h-[calc(100vh-73px)] z-20"
            >
              <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
                <button
                  onClick={() => {
                    setActiveSection('dashboard');
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === 'dashboard'
                      ? 'bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/50'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Dashboard
                </button>

                <button
                  onClick={() => router.push('/candidate/edit')}
                  className="w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors text-gray-300 hover:bg-slate-700/50 hover:text-white"
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Edit Profile
                </button>

                <button
                  onClick={() => {
                    setActiveSection('view-cv');
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === 'view-cv'
                      ? 'bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/50'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  View CV
                </button>

                <button
                  onClick={() => {
                    setActiveSection('request');
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === 'request'
                      ? 'bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/50'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                  Request
                </button>

                <button
                  onClick={() => {
                    setActiveSection('applied');
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === 'applied'
                      ? 'bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/50'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Applied
                </button>

                <button
                  onClick={() => {
                    setActiveSection('settings');
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeSection === 'settings'
                      ? 'bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/50'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  <svg
                    className="h-5 w-5 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Settings
                </button>
              </nav>
              
              <div className="p-4 border-t border-slate-700/50 mt-20">
                {/* Availability Toggle - only show if profile exists */}
                {candidate && (
                  <div className="bg-slate-900/50 rounded-lg p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-300">Availability</span>
                      <button
                        onClick={() => setIsOpenToWork(!isOpenToWork)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                          isOpenToWork ? 'bg-green-500' : 'bg-gray-600'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            isOpenToWork ? 'translate-x-5' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    <p className={`text-xs font-medium ${
                      isOpenToWork ? 'text-green-400' : 'text-gray-500'
                    }`}>
                      {isOpenToWork ? 'Open to Work' : 'Not Available'}
                    </p>
                  </div>
                )}
                
                {/* Logout Button - always visible */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-slate-900/50 rounded-lg transition-colors"
                >
                  <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className={`flex-1 p-6 lg:p-8 transition-all duration-300 ${
          sidebarOpen ? 'ml-64' : 'ml-0'
        }`}>
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeSection === 'dashboard' && renderDashboard()}
                {activeSection === 'view-cv' && renderViewCV()}
                {activeSection === 'request' && renderRequest()}
                {activeSection === 'applied' && renderApplied()}
                {activeSection === 'settings' && renderSettings()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .cv-container,
          .cv-container * {
            visibility: visible;
          }
          .cv-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          header,
          aside,
          button {
            display: none !important;
          }
        }
      `}</style>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 right-4 z-50"
          >
            <div className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-2xl backdrop-blur-md border ${
              toast.type === 'success' ? 'bg-green-500/90 border-green-400 text-white' :
              toast.type === 'error' ? 'bg-red-500/90 border-red-400 text-white' :
              'bg-blue-500/90 border-blue-400 text-white'
            }`}>
              {toast.type === 'success' && (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              {toast.type === 'error' && (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              {toast.type === 'info' && (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              <p className="font-medium">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 p-6 max-w-md w-full"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-500/20 rounded-lg">
                  <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-2">Delete Account</h3>
                  <p className="text-gray-300 text-sm mb-6">
                    Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently removed.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowDeleteConfirm(false);
                        showToast('Account deletion feature coming soon!', 'info');
                      }}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Delete Account
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CandidateDashboard() {
  return (
    <ProtectedRoute>
      <CandidateDashboardContent />
    </ProtectedRoute>
  );
}
