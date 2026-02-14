'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchCandidateByEmail, updateCandidate } from "@/lib/api/candidates";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import { motion } from "framer-motion";
import type {
  CandidateSkill,
  WorkExperience,
  EducationEntry,
  SkillLevel,
  ExperienceLevel,
  JobType,
  Candidate,
} from "@/data/mockCandidates";

function EditProfileContent() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{show: boolean; message: string; type: 'success' | 'error' | 'info'}>({show: false, message: '', type: 'success'});

  // Form fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [willingToRelocate, setWillingToRelocate] = useState<boolean>(false);
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [primaryRole, setPrimaryRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("Junior");
  const [jobTypes, setJobTypes] = useState<JobType[]>([]);
  const [locationPreference, setLocationPreference] = useState<"Onsite" | "Remote" | "Hybrid">("Remote");
  const [experienceYears, setExperienceYears] = useState(0);
  const [expectedSalaryRange, setExpectedSalaryRange] = useState("");
  const [availability, setAvailability] = useState("");
  const [skills, setSkills] = useState<CandidateSkill[]>([{ name: "", level: "Intermediate" }]);
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([]);
  const [education, setEducation] = useState<EducationEntry[]>([{
    degree: "",
    field: "",
    institution: "",
    startYear: new Date().getFullYear(),
    endYear: null,
  }]);
  const [links, setLinks] = useState<Array<{ label: string; url: string }>>([{ label: "", url: "" }]);

  // Skill management functions
  const addSkill = () => {
    setSkills([...skills, { name: "", level: "Intermediate" }]);
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const updateSkill = (index: number, field: keyof CandidateSkill, value: string) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    setSkills(updated);
  };

  // Work experience management
  const addWorkExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      { position: "", company: "", startYear: new Date().getFullYear(), endYear: null },
    ]);
  };

  const removeWorkExperience = (index: number) => {
    setWorkExperiences(workExperiences.filter((_, i) => i !== index));
  };

  const updateWorkExperience = (
    index: number,
    field: keyof WorkExperience,
    value: string | number | null
  ) => {
    const updated = [...workExperiences];
    updated[index] = { ...updated[index], [field]: value };
    setWorkExperiences(updated);
  };

  // Education management
  const addEducation = () => {
    setEducation([
      ...education,
      {
        degree: "",
        field: "",
        institution: "",
        startYear: new Date().getFullYear(),
        endYear: null,
      },
    ]);
  };

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const updateEducation = (
    index: number,
    field: keyof EducationEntry,
    value: string | number | null
  ) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: value };
    setEducation(updated);
  };

  // Links management
  const addLink = () => {
    setLinks([...links, { label: "", url: "" }]);
  };

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index));
  };

  const updateLink = (index: number, field: 'label' | 'url', value: string) => {
    const updated = [...links];
    updated[index] = { ...updated[index], [field]: value };
    setLinks(updated);
  };

  // Show toast notification
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({show: true, message, type});
    setTimeout(() => setToast({show: false, message: '', type: 'success'}), 3000);
  };

  // Load candidate data
  useEffect(() => {
    const loadCandidateData = async () => {
      try {
        const verifiedEmail = localStorage.getItem('verifiedEmail');
        if (!verifiedEmail) {
          router.push('/candidate');
          return;
        }

        const candidateData = await fetchCandidateByEmail(verifiedEmail);
        if (!candidateData) {
          router.push('/candidate/create');
          return;
        }

        setCandidate(candidateData);
        
        // Populate form fields
        setFullName(candidateData.name || candidateData.fullName || "");
        setPhone(candidateData.phone || "");
        setCountry(candidateData.country || "");
        setState(candidateData.state || "");
        setCity(candidateData.city || "");
        setArea(candidateData.area || "");
        setCurrentAddress(candidateData.currentAddress || "");
        setWillingToRelocate(candidateData.willingToRelocate || false);
        setDateOfBirth(candidateData.dateOfBirth || "");
        setProfilePicture(candidateData.profilePicture || "");
        setPrimaryRole(candidateData.primaryRole || "");
        setExperienceLevel(candidateData.experienceLevel || "Junior");
        setJobTypes(candidateData.jobTypes || []);
        setLocationPreference(candidateData.locationPreference || "Remote");
        setExperienceYears(candidateData.experienceYears || 0);
        setExpectedSalaryRange(candidateData.expectedSalaryRange || "");
        setAvailability(candidateData.availability || "");
        setSkills(candidateData.skills && candidateData.skills.length > 0 ? candidateData.skills : [{ name: "", level: "Intermediate" }]);
        setWorkExperiences(candidateData.workExperiences || []);
        setEducation(candidateData.education && candidateData.education.length > 0 ? candidateData.education : [{
          degree: "",
          field: "",
          institution: "",
          startYear: new Date().getFullYear(),
          endYear: null,
        }]);

        // Convert links object to array format
        const linkArray: Array<{ label: string; url: string }> = [];
        if (candidateData.links?.linkedin) linkArray.push({ label: "LinkedIn", url: candidateData.links.linkedin });
        if (candidateData.links?.github) linkArray.push({ label: "GitHub", url: candidateData.links.github });
        if (candidateData.links?.portfolio) linkArray.push({ label: "Portfolio", url: candidateData.links.portfolio });
        setLinks(linkArray.length > 0 ? linkArray : [{ label: "", url: "" }]);

      } catch (error) {
        console.error('Failed to load candidate data:', error);
        showToast('Failed to load profile data', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadCandidateData();
  }, [router]);

  const toggleJobType = (jobType: JobType) => {
    if (jobTypes.includes(jobType)) {
      setJobTypes(jobTypes.filter((jt) => jt !== jobType));
    } else {
      setJobTypes([...jobTypes, jobType]);
    }
  };

  const handleSave = async () => {
    if (!candidate) {
      showToast('No candidate data found', 'error');
      return;
    }

    // Validate required fields
    if (!fullName.trim()) {
      showToast('Please enter your full name', 'error');
      return;
    }
    if (!phone.trim()) {
      showToast('Please enter your phone number', 'error');
      return;
    }
    if (!country.trim()) {
      showToast('Please enter your country', 'error');
      return;
    }
    if (!city.trim()) {
      showToast('Please enter your city', 'error');
      return;
    }
    if (!primaryRole.trim()) {
      showToast('Please enter your primary role', 'error');
      return;
    }
    if (jobTypes.length === 0) {
      showToast('Please select at least one job type', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const validSkills = skills.filter((s) => s.name.trim() !== "");

      if (validSkills.length === 0) {
        showToast('Please add at least one skill', 'error');
        setIsSubmitting(false);
        return;
      }

      const candidateData = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        country: country.trim(),
        ...(state && { state: state.trim() }),
        city: city.trim(),
        ...(area && { area: area.trim() }),
        ...(currentAddress && { currentAddress: currentAddress.trim() }),
        willingToRelocate,
        ...(dateOfBirth && { dateOfBirth }),
        ...(profilePicture && { profilePicture }),
        primaryRole: primaryRole.trim(),
        experienceLevel,
        jobTypes,
        locationPreference,
        experienceYears: Number(experienceYears),
        ...(expectedSalaryRange && { expectedSalaryRange: expectedSalaryRange.trim() }),
        ...(availability && { availability }),
        skills: validSkills,
        workExperiences,
        education: education.filter(edu => edu.degree.trim() !== "" || edu.field.trim() !== "" || edu.institution.trim() !== ""),
        links: links
          .filter(link => link.url.trim() !== "")
          .reduce((acc, link) => {
            const key = link.label.toLowerCase().replace(/\s+/g, '') || 'other';
            acc[key] = link.url;
            return acc;
          }, {} as Record<string, string>),
      };

      const candidateId = candidate.id || (candidate as any)._id;
      console.log('Saving candidate with ID:', candidateId);
      console.log('Candidate data being saved:', candidateData);
      
      const updatedCandidate = await updateCandidate(candidateId, candidateData);
      console.log('Update response:', updatedCandidate);
      
      showToast('Profile updated successfully!', 'success');
      
      // Update localStorage with new candidate ID if needed
      localStorage.setItem('currentCandidateId', candidateId);
      
      // Trigger refresh on dashboard by setting a flag
      localStorage.setItem('profileUpdated', Date.now().toString());
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        router.push('/candidate/Dashboard');
      }, 1500);

    } catch (error) {
      console.error("Error updating profile:", error);
      showToast('Failed to update profile. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300 mb-4">Profile not found</p>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-800 py-8 px-4">
      {/* Toast Notification */}
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl text-white font-medium ${
            toast.type === 'success' ? 'bg-green-600' : 
            toast.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
          }`}
        >
          {toast.message}
        </motion.div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => router.push('/candidate/Dashboard')}
            className="mb-4 text-blue-400 hover:text-blue-300 flex items-center gap-2 mx-auto"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-white mb-2">Edit Your Profile</h1>
          <p className="text-gray-300">Update your information and save changes</p>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="space-y-8">
            
            {/* Personal Information Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={candidate?.email || ""}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Profile Picture Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Profile Picture</h3>
              <div className="flex justify-center">
                <div className="relative">
                  <input
                    type="file"
                    id="profilePictureUpload"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setProfilePicture(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor="profilePictureUpload"
                    className="w-40 h-40 rounded-full border-4 border-dashed border-blue-400 flex flex-col items-center justify-center cursor-pointer hover:border-blue-600 hover:bg-blue-50 transition-all bg-gray-50"
                  >
                    {profilePicture ? (
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img
                          src={profilePicture}
                          alt="Profile preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="text-center px-4">
                        <p className="text-sm font-semibold text-gray-700">Upload Photo</p>
                        <p className="text-xs text-gray-500 mt-1">Click to change</p>
                      </div>
                    )}
                  </label>
                  {profilePicture && (
                    <button
                      type="button"
                      onClick={() => setProfilePicture("")}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Location Details Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Location Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area/Locality</label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Address</label>
                  <input
                    type="text"
                    value={currentAddress}
                    onChange={(e) => setCurrentAddress(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={willingToRelocate}
                      onChange={(e) => setWillingToRelocate(e.target.checked)}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Willing to relocate closer to office</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Professional Details Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Professional Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Role *</label>
                  <input
                    type="text"
                    value={primaryRole}
                    onChange={(e) => setPrimaryRole(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level *</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Entry">Entry Level</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid">Mid-Level</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                    <option value="Principal">Principal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location Preference *</label>
                  <select
                    value={locationPreference}
                    onChange={(e) => setLocationPreference(e.target.value as "Onsite" | "Remote" | "Hybrid")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Onsite">Onsite</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expected Salary Range</label>
                  <input
                    type="text"
                    value={expectedSalaryRange}
                    onChange={(e) => setExpectedSalaryRange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., $50,000 - $70,000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select availability</option>
                    <option value="Immediately">Immediately</option>
                    <option value="1 week of notice">1 week of notice</option>
                    <option value="2 weeks of notice">2 weeks of notice</option>
                    <option value="1 month of notice">1 month of notice</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Types (Select all that apply)</label>
                  <div className="flex flex-wrap gap-4">
                    {(["Full-time", "Part-time", "Contract", "Internship"] as JobType[]).map((jt) => (
                      <label key={jt} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={jobTypes.includes(jt)}
                          onChange={() => toggleJobType(jt)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{jt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Skills</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => updateSkill(index, "name", e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., React, Python, Project Management"
                    />
                    <select
                      value={skill.level}
                      onChange={(e) => updateSkill(index, "level", e.target.value)}
                      className="w-full sm:w-40 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={addSkill}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                      >
                        + Add
                      </button>
                      {skills.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSkill(index)}
                          className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, "degree", e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Bachelor's, Master's"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.field}
                          onChange={(e) => updateEducation(index, "field", e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Computer Science, Business"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, "institution", e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="University/College name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Year</label>
                        <input
                          type="number"
                          value={edu.startYear}
                          onChange={(e) => updateEducation(index, "startYear", parseInt(e.target.value))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          min="1900"
                          max={new Date().getFullYear()}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Year</label>
                        <input
                          type="number"
                          value={edu.endYear || ""}
                          onChange={(e) => updateEducation(index, "endYear", e.target.value ? parseInt(e.target.value) : null)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Leave blank if current"
                          min="1900"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        type="button"
                        onClick={addEducation}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                      >
                        + Add Education
                      </button>
                      {education.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEducation(index)}
                          className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience Section */}
            <div className="border-b pb-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Work Experience</h3>
              {workExperiences.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-gray-600 mb-4">No work experience added yet</p>
                  <button
                    type="button"
                    onClick={addWorkExperience}
                    className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    + Add Work Experience
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {workExperiences.map((exp, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                          <input
                            type="text"
                            value={exp.position}
                            onChange={(e) => updateWorkExperience(index, "position", e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., Software Developer"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => updateWorkExperience(index, "company", e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Company name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Start Year</label>
                          <input
                            type="number"
                            value={exp.startYear}
                            onChange={(e) => updateWorkExperience(index, "startYear", parseInt(e.target.value))}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            min="1900"
                            max={new Date().getFullYear()}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">End Year</label>
                          <input
                            type="number"
                            value={exp.endYear || ""}
                            onChange={(e) => updateWorkExperience(index, "endYear", e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Leave blank if current"
                            min="1900"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Key Responsibilities</label>
                          <textarea
                            value={exp.keyResponsibilities || ""}
                            onChange={(e) => updateWorkExperience(index, "keyResponsibilities", e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                            placeholder="Describe your main responsibilities and duties..."
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Major Achievements</label>
                          <textarea
                            value={exp.majorAchievements || ""}
                            onChange={(e) => updateWorkExperience(index, "majorAchievements", e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                            placeholder="Highlight your key achievements and accomplishments..."
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          type="button"
                          onClick={addWorkExperience}
                          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                        >
                          + Add Experience
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWorkExperience(index)}
                          className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Professional Links Section */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Professional Links</h3>
              <div className="space-y-4">
                {links.map((link, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => updateLink(index, 'label', e.target.value)}
                      className="w-full sm:w-40 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., LinkedIn, GitHub"
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateLink(index, 'url', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://..."
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={addLink}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                      >
                        + Add
                      </button>
                      {links.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeLink(index)}
                          className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => router.push('/candidate/Dashboard')}
              className="px-8 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all font-semibold shadow-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSubmitting}
              className={`px-8 py-3 rounded-lg font-semibold shadow-lg transition-all ${
                isSubmitting 
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditProfilePage() {
  return (
    <ProtectedRoute>
      <EditProfileContent />
    </ProtectedRoute>
  );
}