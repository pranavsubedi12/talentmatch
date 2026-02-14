'use client';

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { fetchCandidateById } from "@/lib/api/candidates";
import type { Candidate } from "@/data/mockCandidates";
import ProtectedRoute from "@/app/components/ProtectedRoute";

function ProfilePreviewContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const candidateId = searchParams.get("id");

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  useEffect(() => {
    async function loadCandidate() {
      if (!candidateId) {
        setLoading(false);
        return;
      }

      try {
        const data = await fetchCandidateById(candidateId);
        setCandidate(data);
      } catch (error) {
        console.error("Failed to load candidate:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCandidate();
  }, [candidateId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 flex items-center justify-center">
        <p className="text-slate-800 text-lg font-medium">Loading profile...</p>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bbg-linear-to-br from-slate-300 via-slate-150 to-gray-200 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Candidate not found</p>
          <button
            onClick={() => router.push("/candidate/create")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-lg"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-6 print:hidden">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Profile Preview</h1>
          <p className="text-slate-600">Please review your profile information carefully before submitting.</p>
        </div>

        {/* CV Document */}
        <div id="cv-content" className="bg-white shadow-lg pb-8 print:w-[210mm]" style={{margin: '0 auto', maxWidth: '210mm'}}>
          {/* Header Section */}
          <div className="border-b-4 border-slate-800 px-4 sm:px-8 md:px-12 py-6 md:py-8 bg-linear-to-br from-slate-50 to-gray-50">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 md:gap-8">
              {/* Profile Picture */}
              <div className="shrink-0">
                {candidate.profilePicture ? (
                  <img 
                    src={candidate.profilePicture} 
                    alt={candidate.fullName}
                    className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-slate-800"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-slate-800 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold border-4 border-slate-700">
                    {candidate.fullName.charAt(0)}
                  </div>
                )}
              </div>

              {/* Name and Contact */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-2">{candidate.fullName}</h1>
                <p className="text-lg sm:text-xl text-slate-700 font-semibold mb-4">{candidate.primaryRole}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Email:</span>
                    <span className="text-gray-900">{candidate.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Phone:</span>
                    <span className="text-gray-900">{candidate.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Location:</span>
                    <span className="text-gray-900">
                      {candidate.area && `${candidate.area}, `}{candidate.city}, {candidate.country}
                    </span>
                  </div>
                  {candidate.dateOfBirth && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">DOB:</span>
                      <span className="text-gray-900">{candidate.dateOfBirth}</span>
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
              <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800">PROFESSIONAL SUMMARY</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 font-medium">Experience Level</p>
                  <p className="text-gray-900">{candidate.experienceLevel}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Years of Experience</p>
                  <p className="text-gray-900">{candidate.experienceYears}+ Years</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Location Preference</p>
                  <p className="text-gray-900">{candidate.locationPreference}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Job Types</p>
                  <p className="text-gray-900">{candidate.jobTypes.join(', ')}</p>
                </div>
                {candidate.expectedSalaryRange && (
                  <div>
                    <p className="text-gray-600 font-medium">Expected Salary</p>
                    <p className="text-gray-900">{candidate.expectedSalaryRange}</p>
                  </div>
                )}
                {candidate.availability && (
                  <div>
                    <p className="text-gray-600 font-medium">Availability</p>
                    <p className="text-gray-900">{candidate.availability}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800">CORE SKILLS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {candidate.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="text-sm"
                  >
                    <span className="text-gray-900 font-medium">{skill.name}</span>
                    <span className="text-gray-500 text-xs ml-2">({skill.level})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            {candidate.education && candidate.education.length > 0 && candidate.education[0].degree && (
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800">EDUCATION</h2>
                <div className="space-y-4">
                  {candidate.education.map((edu, index) => (
                    edu.degree && (
                      <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-0">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{edu.degree} in {edu.field}</p>
                          <p className="text-gray-700 text-sm">{edu.institution}</p>
                        </div>
                        <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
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
                <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800">WORK EXPERIENCE</h2>
                <div className="space-y-5">
                  {candidate.workExperiences.map((exp, index) => (
                    <div key={index} className="break-inside-avoid">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1 sm:gap-0">
                        <div className="flex-1">
                          <p className="font-bold text-gray-900">{exp.position}</p>
                          <p className="text-gray-700 font-medium">{exp.company}</p>
                        </div>
                        <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
                          {exp.startYear} - {exp.endYear || "Present"}
                        </span>
                      </div>
                      {exp.keyResponsibilities && (
                        <div className="mt-2">
                          <p className="text-xs font-semibold text-gray-700 mb-1">Key Responsibilities:</p>
                          <p className="text-sm text-gray-800 leading-relaxed">{exp.keyResponsibilities}</p>
                        </div>
                      )}
                      {exp.majorAchievements && (
                        <div className="mt-2">
                          <p className="text-xs font-semibold text-gray-700 mb-1">Major Achievements:</p>
                          <p className="text-sm text-gray-800 leading-relaxed">{exp.majorAchievements}</p>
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
                        className="text-slate-700 hover:underline"
                      >
                        {url}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center print:hidden">
          <button
            onClick={() => router.push(`/candidate/create?id=${candidateId}`)}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-white border-2 border-slate-800 text-slate-800 hover:bg-slate-50 transition-all font-semibold text-sm rounded shadow-sm"
          >
            Edit Profile
          </button>
          <button
            onClick={() => setShowSubmitConfirm(true)}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white transition-all font-semibold text-sm rounded shadow-sm"
          >
            Submit Profile
          </button>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      <AnimatePresence>
        {showSubmitConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowSubmitConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg shadow-2xl border border-slate-200 p-6 max-w-md w-full"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Submit Profile</h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Are you ready to submit your profile? Once submitted, your profile will be visible to recruiters and you can start receiving job opportunities.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        // Store candidate ID in localStorage for dashboard
                        localStorage.setItem('currentCandidateId', candidateId || '');
                        setShowSubmitConfirm(false);
                        router.push('/candidate/Dashboard');
                      }}
                      className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-md"
                    >
                      Submit Profile
                    </button>
                    <button
                      onClick={() => setShowSubmitConfirm(false)}
                      className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium py-2 px-4 rounded-lg transition-colors"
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

export default function ProfilePreviewPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto mb-4"></div>
            <p className="text-blue-700 text-lg font-medium">Loading profile...</p>
          </div>
        </div>
      }>
        <ProfilePreviewContent />
      </Suspense>
    </ProtectedRoute>
  );
}
