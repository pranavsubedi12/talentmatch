'use client';
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createCandidate, fetchCandidateById, updateCandidate } from "@/lib/api/candidates";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import type {
  CandidateSkill,
  WorkExperience,
  EducationEntry,
  SkillLevel,
  ExperienceLevel,
  JobType,
} from "@/data/mockCandidates";

function CreateCandidateForm() {
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const [errors, setErrors] = useState<Record<string, string>>({}); 

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [currentAddress, setCurrentAddress] = useState("");
  const [willingToRelocate, setWillingToRelocate] = useState<boolean>(false);
  const [latitude, setLatitude] = useState<number | undefined>(undefined);
  const [longitude, setLongitude] = useState<number | undefined>(undefined);
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [primaryRole, setPrimaryRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("Junior");
  const [jobTypes, setJobTypes] = useState<JobType[]>([]);
  const [locationPreference, setLocationPreference] = useState<"Onsite" | "Remote" | "Hybrid">("Remote");
  const [experienceYears, setExperienceYears] = useState(0);
  const [expectedSalaryRange, setExpectedSalaryRange] = useState("");
  const [availability, setAvailability] = useState("");

  const [skills, setSkills] = useState<CandidateSkill[]>([
    { name: "", level: "Intermediate" },
  ]);
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([]);
  const [education, setEducation] = useState<EducationEntry[]>([
    {
      degree: "",
      field: "",
      institution: "",
      startYear: new Date().getFullYear(),
      endYear: null,
    },
  ]);

  const [links, setLinks] = useState<Array<{ label: string; url: string }>>([
    { label: "", url: "" }
  ]);

  // Track which skills are collapsed (showing summary)
  const [collapsedSkills, setCollapsedSkills] = useState<Set<number>>(new Set());
  const [collapsedEducation, setCollapsedEducation] = useState<Set<number>>(new Set());
  const [collapsedWorkExp, setCollapsedWorkExp] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadCandidateData = async () => {
      if (editId) {
        const candidate = await fetchCandidateById(editId);
        if (candidate) {
          setFullName(candidate.fullName);
          setEmail(candidate.email);
          setPhone(candidate.phone);
          setCountry(candidate.country);
          setState(candidate.state || "");
          setCity(candidate.city);
          setArea(candidate.area || "");
          setCurrentAddress(candidate.currentAddress || "");
          setWillingToRelocate(candidate.willingToRelocate || false);
          setLatitude(candidate.latitude);
          setLongitude(candidate.longitude);
          setDateOfBirth(candidate.dateOfBirth || "");
          setProfilePicture(candidate.profilePicture || "");
          setPrimaryRole(candidate.primaryRole);
          setExperienceLevel(candidate.experienceLevel);
          setJobTypes(candidate.jobTypes);
          setLocationPreference(candidate.locationPreference);
          setExperienceYears(candidate.experienceYears || 0);
          setExpectedSalaryRange(candidate.expectedSalaryRange || "");
          setAvailability(candidate.availability || "");
          setSkills(candidate.skills);
          setWorkExperiences(candidate.workExperiences || []);
          setEducation(candidate.education?.map(edu => ({
            ...edu,
            startYear: edu.startYear || new Date().getFullYear(),
            endYear: edu.endYear || null
          })) || [{ degree: "", field: "", institution: "", startYear: new Date().getFullYear(), endYear: null }]);
          
          const linkArray: Array<{ label: string; url: string }> = [];
          if (candidate.links.linkedin) linkArray.push({ label: "LinkedIn", url: candidate.links.linkedin });
          if (candidate.links.github) linkArray.push({ label: "GitHub", url: candidate.links.github });
          if (candidate.links.portfolio) linkArray.push({ label: "Portfolio", url: candidate.links.portfolio });
          setLinks(linkArray.length > 0 ? linkArray : [{ label: "", url: "" }]);
        }
      }
    };
    
    loadCandidateData();
  }, [editId]);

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

   const addSkill = (currentIndex: number) => {
    const currentSkill = skills[currentIndex];
    
    // Validate that current skill has name filled
    if (!currentSkill.name.trim()) {
      alert("Please enter a skill name before adding another skill.");
      return;
    }
    
    // Collapse the current skill
    setCollapsedSkills(prev => new Set(prev).add(currentIndex));
    // Add a new skill
    setSkills([...skills, { name: "", level: "Intermediate" }]);
  };

  const toggleSkillCollapse = (index: number) => {
    setCollapsedSkills(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const updateSkill = (index: number, field: keyof CandidateSkill, value: string) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    setSkills(updated);
  };


  const addWorkExperience = (currentIndex: number) => {
    // Only validate if we're adding from an existing entry (not the initial Add button)
    if (currentIndex >= 0) {
      const currentExp = workExperiences[currentIndex];
      
      // Validate that current work experience has required fields
      if (!currentExp.position.trim() || !currentExp.company.trim()) {
        alert("Please fill in Position and Company before adding another work experience.");
        return;
      }
      
      setCollapsedWorkExp(prev => new Set(prev).add(currentIndex));
    }
    
    setWorkExperiences([
      ...workExperiences,
      { position: "", company: "", startYear: new Date().getFullYear(), endYear: null },
    ]);
  };

  const toggleWorkExpCollapse = (index: number) => {
    setCollapsedWorkExp(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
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


  const addEducation = (currentIndex: number) => {
    const currentEdu = education[currentIndex];
    
    // Validate that current education has all required fields
    if (!currentEdu.degree.trim() || !currentEdu.field.trim() || !currentEdu.institution.trim()) {
      alert("Please fill in all required education fields (Degree, Field of Study, and Institution) before adding another entry.");
      return;
    }
    
    setCollapsedEducation(prev => new Set(prev).add(currentIndex));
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

  const toggleEducationCollapse = (index: number) => {
    setCollapsedEducation(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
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


    const toggleJobType = (jobType: JobType) => {
    if (jobTypes.includes(jobType)) {
      setJobTypes(jobTypes.filter((jt) => jt !== jobType));
    } else {
      setJobTypes([...jobTypes, jobType]);
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      // Personal Information validation
      if (!fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }
      if (!email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = "Please enter a valid email address";
      }
      if (!phone.trim()) {
        newErrors.phone = "Phone number is required";
      }
    }

    if (step === 2) {
      // Location validation
      if (!country.trim()) {
        newErrors.country = "Country is required";
      }
      if (!city.trim()) {
        newErrors.city = "City is required";
      }
    }

    if (step === 3) {
      // Professional Details validation
      if (!primaryRole.trim()) {
        newErrors.primaryRole = "Primary job role is required";
      }
      if (jobTypes.length === 0) {
        newErrors.jobTypes = "Please select at least one job type";
      }
      // Skills validation
      const validSkills = skills.filter((s) => s.name.trim() !== "");
      if (validSkills.length === 0) {
        newErrors.skills = "Please add at least one skill";
      }
    }

    if (step === 4) {
      // Education validation
      if (!education[0]?.degree?.trim()) {
        newErrors.degree = "Degree is required";
      }
      if (!education[0]?.field?.trim()) {
        newErrors.field = "Field of study is required";
      }
      if (!education[0]?.institution?.trim()) {
        newErrors.institution = "Institution is required";
      }
    }

    

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        setErrors({});
      }
    } else {
     
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all steps before submitting
    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      alert("Please complete all required fields in previous steps");
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(true);

    try {
      // Filter out empty skills
      const validSkills = skills.filter((s) => s.name.trim() !== "");

      const candidateData = {
        name: fullName,
        fullName,
        email,
        phone,
        country,
        ...(state && { state }),
        city,
        ...(area && { area }),
        ...(currentAddress && { currentAddress }),
        willingToRelocate,
        ...(latitude && { latitude }),
        ...(longitude && { longitude }),
        ...(dateOfBirth && { dateOfBirth }),
        ...(profilePicture && { profilePicture }),
        primaryRole,
        experienceLevel,
        jobTypes,
        locationPreference,
        experienceYears: Number(experienceYears),
        ...(expectedSalaryRange && { expectedSalaryRange }),
        ...(availability && { availability }),
        skills: validSkills,
        workExperiences,
        education,
        links: links
          .filter(link => link.url.trim() !== "")
          .reduce((acc, link) => {
            const key = link.label.toLowerCase().replace(/\s+/g, '') || 'other';
            acc[key] = link.url;
            return acc;
          }, {} as Record<string, string>),
      };

      if (editId) {
        // Update existing candidate
        const updatedCandidate = await updateCandidate(editId, candidateData);
        router.push(`/candidate/profile-preview?id=${updatedCandidate.id || editId}`);
      } else {
        // Create new candidate
        const newCandidate = await createCandidate(candidateData);
        router.push(`/candidate/profile-preview?id=${newCandidate.id}`);
      }
    } catch (error) {
      console.error("Error saving candidate:", error);
      alert(editId ? "Failed to update profile. Please try again." : "Failed to create profile. Please try again.");
      setIsSubmitting(false);
    }
  };
  
  return(
    <div className="min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Professional Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-2">Create Your Candidate Profile</h1>
          <p className="text-base sm:text-lg text-slate-700">Complete all steps to build your professional profile</p>
        </div>
        
        {/* Step Indicator */}
        <p className="mb-6 text-slate-700 text-center text-base font-semibold">Step {currentStep} of {totalSteps}</p>
        
        {/* Progress Bar */}
        <div className="mb-6 sm:mb-8 bg-white rounded-xl p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-center mb-2 overflow-x-auto">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center shrink-0">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-base sm:text-lg transition-all duration-300 ${
                      step <= currentStep
                        ? 'bg-slate-800 text-white shadow-lg'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step}
                  </div>
                  <span className={`text-xs mt-2 font-semibold transition-colors hidden sm:block ${
                    step <= currentStep ? 'text-slate-800' : 'text-gray-500'
                  }`}>
                    {step === 1 && 'Personal'}
                    {step === 2 && 'Location'}
                    {step === 3 && 'Professional'}
                    {step === 4 && 'Education'}
                    {step === 5 && 'Links'}
                  </span>
                </div>
                {step < 5 && (
                  <div
                    className={`h-2 w-12 sm:w-20 mx-1 sm:mx-2 rounded-full transition-all duration-300 ${
                      step < currentStep ? 'bg-slate-800' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-10">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (currentStep === totalSteps) {
              handleSubmit(e);
            }
          }} className="space-y-8">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Personal Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Full Name"
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="name@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="+977-1234567890"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </section>
          )}

          {/* Step 2: Location Details */}
          {currentStep === 2 && (
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Location Details
            </h2>
            <p className="text-sm text-gray-600 mb-4">Help recruiters find candidates near their office location</p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.country ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Nepal"
                  />
                  {errors.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State / Province
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bagmati Province"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Kathmandu"
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Area / Locality
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Baneshwor, Lalitpur, Patan"
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={willingToRelocate}
                    onChange={(e) => setWillingToRelocate(e.target.checked)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-sm font-semibold text-gray-900">Willing to Relocate Closer to Office</span>
                    <p className="text-xs text-gray-600 mt-1">Check this if you're open to moving closer to the workplace</p>
                  </div>
                </label>
              </div>
            </div>
          </section>
          )}

          {/* Step 3: Professional Details & Skills */}
          {currentStep === 3 && (
          <>
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Professional Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Desired Job Role *
                </label>
                <input
                  type="text"
                  value={primaryRole}
                  onChange={(e) => setPrimaryRole(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.primaryRole ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Frontend Developer"
                />
                {errors.primaryRole && (
                  <p className="mt-1 text-sm text-red-600">{errors.primaryRole}</p>
                )}
              </div>

              

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Types * (Select at least one)
                </label>
                {errors.jobTypes && (
                  <p className="mb-2 text-sm text-red-600">{errors.jobTypes}</p>
                )}
                <div className="flex flex-wrap gap-3">
                  {(["Full-time", "Part-time", "Contract", "Internship"] as JobType[]).map(
                    (jt) => (
                      <label
                        key={jt}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={jobTypes.includes(jt)}
                          onChange={() => toggleJobType(jt)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{jt}</span>
                      </label>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location Preference *
                </label>
                <select
                  value={locationPreference}
                  onChange={(e) =>
                    setLocationPreference(e.target.value as "Onsite" | "Remote" | "Hybrid")
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Onsite">Onsite</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expected Salary Range
                </label>
                <input
                  type="text"
                  value={expectedSalaryRange}
                  onChange={(e) => setExpectedSalaryRange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., $50,000 - $70,000 or NPR 600,000 - 800,000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expected start date or notice period
                </label>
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
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills *</h2>
            {errors.skills && (
              <p className="mb-3 text-sm text-red-600">{errors.skills}</p>
            )}
            <div className="space-y-3">
              {skills.map((skill, index) => {
                const isCollapsed = collapsedSkills.has(index);
                const hasContent = skill.name.trim() !== "";
                
                return (
                  <div key={index}>
                    {isCollapsed && hasContent ? (
                      <div 
                        onClick={() => toggleSkillCollapse(index)}
                        className="flex items-center justify-between p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <span className="font-semibold text-gray-800">{skill.name}</span>
                          <span className="text-sm text-gray-600 ml-3">• {skill.level}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSkillCollapse(index);
                            }}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => updateSkill(index, "name", e.target.value)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., React"
                        />
                        <select
                          value={skill.level}
                          onChange={(e) => updateSkill(index, "level", e.target.value)}
                          className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => addSkill(index)}
                          className="w-full sm:w-auto px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors whitespace-nowrap"
                        >
                          + Add Skill
                        </button>
                        {skills.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSkill(index)}
                            className="w-full sm:w-auto px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          </>
          )}

          {/* Step 4: Education & Work Experience */}
          {currentStep === 4 && (
          <>
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Education *</h2>
            <div className="space-y-4">
              {education.map((edu, index) => {
                const isCollapsed = collapsedEducation.has(index);
                const hasContent = edu.degree.trim() !== "" && edu.field.trim() !== "" && edu.institution.trim() !== "";
                
                return (
                  <div key={index}>
                    {isCollapsed && hasContent ? (
                      <div 
                        onClick={() => toggleEducationCollapse(index)}
                        className="p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{edu.degree} in {edu.field}</h3>
                            <p className="text-sm text-gray-600 mt-1">{edu.institution}</p>
                            <p className="text-sm text-gray-500 mt-1">
                              {edu.startYear} - {edu.endYear || "Present"}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleEducationCollapse(index);
                              }}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              Edit
                            </button>
                            {index > 0 && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeEducation(index);
                                }}
                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 border border-gray-200 rounded-md space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Degree *
                            </label>
                            <input
                              type="text"
                              value={edu.degree || ""}
                              onChange={(e) =>
                                updateEducation(index, "degree", e.target.value)
                              }
                              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                index === 0 && errors.degree ? 'border-red-500 bg-red-50' : 'border-gray-300'
                              }`}
                              placeholder="Eg, Bachelor's, +2, Masters "
                            />
                            {index === 0 && errors.degree && (
                              <p className="mt-1 text-sm text-red-600">{errors.degree}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Field of Study *
                            </label>
                            <input
                              type="text"
                              value={edu.field || ""}
                              onChange={(e) =>
                                updateEducation(index, "field", e.target.value)
                              }
                              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                index === 0 && errors.field ? 'border-red-500 bg-red-50' : 'border-gray-300'
                              }`}
                              placeholder="Computer Science"
                            />
                            {index === 0 && errors.field && (
                              <p className="mt-1 text-sm text-red-600">{errors.field}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Institution *
                          </label>
                          <input
                            type="text"
                            value={edu.institution || ""}
                            onChange={(e) =>
                              updateEducation(index, "institution", e.target.value)
                            }
                            className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                              index === 0 && errors.institution ? 'border-red-500 bg-red-50' : 'border-gray-300'
                            }`}
                            placeholder="University Name"
                          />
                          {index === 0 && errors.institution && (
                            <p className="mt-1 text-sm text-red-600">{errors.institution}</p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Start Year *
                            </label>
                            <input
                              type="number"
                              value={edu.startYear || new Date().getFullYear()}
                              onChange={(e) =>
                                updateEducation(index, "startYear", e.target.value ? Number(e.target.value) : new Date().getFullYear())
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              End Year (leave empty if ongoing)
                            </label>
                            <input
                              type="number"
                              value={edu.endYear || ""}
                              onChange={(e) =>
                                updateEducation(
                                  index,
                                  "endYear",
                                  e.target.value ? Number(e.target.value) : null
                                )
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Present"
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end">
                          <button
                            type="button"
                            onClick={() => addEducation(index)}
                            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                          >
                            + Add Education
                          </button>
                          {index > 0 && (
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
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Work Experience
            </h2>
            <div className="space-y-4">
              {workExperiences.length === 0 ? (
                <button
                  type="button"
                  onClick={() => addWorkExperience(-1)}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                >
                  + Add Work Experience
                </button>
              ) : (
                workExperiences.map((exp, index) => {
                  const isCollapsed = collapsedWorkExp.has(index);
                  const hasContent = exp.position.trim() !== "" && exp.company.trim() !== "";
                  
                  return (
                    <div key={index}>
                      {isCollapsed && hasContent ? (
                        <div 
                          onClick={() => toggleWorkExpCollapse(index)}
                          className="p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                              <p className="text-sm text-gray-600 mt-1">{exp.company}</p>
                              <p className="text-sm text-gray-500 mt-1">
                                {exp.startYear} - {exp.endYear || "Present"}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWorkExpCollapse(index);
                                }}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                              >
                                Edit
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 border border-gray-200 rounded-md space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Position
                            </label>
                            <input
                              type="text"
                              value={exp.position}
                              onChange={(e) =>
                                updateWorkExperience(index, "position", e.target.value)
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Frontend Developer"
                            />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Experience Level *
                          </label>
                          <select
                            value={experienceLevel}
                            onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="Junior">Junior</option>
                            <option value="Mid">Mid</option>
                            <option value="Senior">Senior</option>
                          </select>
                        </div>
                        
                        

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Years of Experience *
                          </label>
                          <input
                            type="number"
                            required
                            min="0"
                            value={experienceYears || 0}
                            onChange={(e) => setExperienceYears(e.target.value ? Number(e.target.value) : 0)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Company
                            </label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) =>
                                updateWorkExperience(index, "company", e.target.value)
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Tech Corp"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Start Year
                              </label>
                              <input
                                type="number"
                                value={exp.startYear}
                                onChange={(e) =>
                                  updateWorkExperience(index, "startYear", Number(e.target.value))
                                }
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                End Year (leave empty if current)
                              </label>
                              <input
                                type="number"
                                value={exp.endYear || ""}
                                onChange={(e) =>
                                  updateWorkExperience(
                                    index,
                                    "endYear",
                                    e.target.value ? Number(e.target.value) : null
                                  )
                                }
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Key Responsibilities
                            </label>
                            <textarea
                              value={exp.keyResponsibilities || ""}
                              onChange={(e) =>
                                updateWorkExperience(index, "keyResponsibilities", e.target.value)
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Describe your key responsibilities..."
                              rows={3}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Major Achievements / Projects
                            </label>
                            <textarea
                              value={exp.majorAchievements || ""}
                              onChange={(e) =>
                                updateWorkExperience(index, "majorAchievements", e.target.value)
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Describe your major achievements or projects..."
                              rows={3}
                            />
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => addWorkExperience(index)}
                              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                            >
                              + Add Work Experience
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
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>
          </>
          )}

          {/* Step 5: Professional Links & Profile Picture */}
          {currentStep === 5 && (
          <>
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Profile Picture 
            </h2>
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
                      <p className="text-xs text-gray-500 mt-1">Profile Picture</p>
                    </div>
                  )}
                </label>
                {profilePicture && (
                  <button
                    type="button"
                    onClick={() => setProfilePicture("")}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                    title="Remove photo"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-4">
              Click the circle to upload your profile picture. Passport-size photograph is mandatory.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Professional Links 
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Add your professional links (LinkedIn, Portfolio, GitHub, etc.)
            </p>
            <div className="space-y-4">
              {links.map((link, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) => updateLink(index, 'label', e.target.value)}
                    className="w-full sm:w-40 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., LinkedIn"
                  />
                  <input
                    type="url"
                    value={link.url}
                    onChange={(e) => updateLink(index, 'url', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://..."
                  />
                  {links.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLink(index)}
                      className="w-full sm:w-auto px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addLink}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
              >
                + Add Link
              </button>
            </div>
          </section>
          </>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-sm uppercase tracking-wide"
            >
              ← Previous
            </button>
            
            <div className="flex flex-col sm:flex-row gap-3">
              {currentStep === 1 && (
                <button
                  type="button"
                  onClick={() => router.push("/candidate/Dashboard")}
                  className="w-full sm:w-auto px-6 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all font-semibold text-sm uppercase tracking-wide"
                >
                  Cancel
                </button>
              )}
              
              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white transition-all font-semibold text-sm uppercase tracking-wide"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting || jobTypes.length === 0}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-slate-800 hover:bg-slate-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white transition-all font-semibold text-sm uppercase tracking-wide"
                >
                  {isSubmitting ? "Creating Profile..." : "Create Profile"}
                </button>
              )}
            </div>
          </div>
        </form>
        </div>
      </div>
    </div>
  )
}

export default function CreateCandidatePage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={
        <div className="min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 py-12 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto mb-4"></div>
            <p className="text-slate-700">Loading...</p>
          </div>
        </div>
      }>
        <CreateCandidateForm />
      </Suspense>
    </ProtectedRoute>
  );
}