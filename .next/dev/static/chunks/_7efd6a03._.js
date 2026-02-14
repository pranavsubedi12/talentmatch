(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/data/mockCandidates.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// data/mockCandidates.ts
__turbopack_context__.s([
    "mockCandidates",
    ()=>mockCandidates
]);
const mockCandidates = [
    {
        id: "cand_001",
        fullName: "Sita Sharma",
        email: "sita@example.com",
        phone: "+977-9812345678",
        country: "Nepal",
        city: "Kathmandu",
        currentAddress: "Thamel, Kathmandu",
        dateOfBirth: "1995-05-15",
        profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
        primaryRole: "Frontend Developer",
        experienceLevel: "Mid",
        jobTypes: [
            "Full-time",
            "Contract"
        ],
        locationPreference: "Remote",
        experienceYears: 3,
        skills: [
            {
                name: "React",
                level: "Advanced"
            },
            {
                name: "JavaScript",
                level: "Advanced"
            },
            {
                name: "TypeScript",
                level: "Intermediate"
            },
            {
                name: "Tailwind CSS",
                level: "Intermediate"
            }
        ],
        workExperiences: [
            {
                position: "Frontend Developer",
                company: "ABC Tech",
                startYear: 2022,
                endYear: null
            },
            {
                position: "Junior Frontend Developer",
                company: "XYZ Solutions",
                startYear: 2021,
                endYear: 2022
            }
        ],
        education: [
            {
                degree: "BSc CSIT",
                field: "Computer Science",
                institution: "Some College, Kathmandu",
                startYear: 2017,
                endYear: 2021
            }
        ],
        links: {
            linkedin: "https://linkedin.com/in/sita",
            portfolio: "https://sita.dev",
            github: "https://github.com/sita"
        }
    },
    {
        id: "cand_002",
        fullName: "Rahul Verma",
        email: "rahul@example.com",
        phone: "+91-9876543210",
        country: "India",
        city: "Bangalore",
        primaryRole: "Backend Developer",
        experienceLevel: "Senior",
        jobTypes: [
            "Full-time",
            "Contract"
        ],
        locationPreference: "Hybrid",
        experienceYears: 6,
        skills: [
            {
                name: "Node.js",
                level: "Advanced"
            },
            {
                name: "Express",
                level: "Advanced"
            },
            {
                name: "PostgreSQL",
                level: "Advanced"
            },
            {
                name: "Docker",
                level: "Intermediate"
            }
        ],
        workExperiences: [
            {
                position: "Senior Backend Engineer",
                company: "FinTech Corp",
                startYear: 2021,
                endYear: null
            },
            {
                position: "Backend Engineer",
                company: "StartUp Labs",
                startYear: 2018,
                endYear: 2021
            }
        ],
        education: [
            {
                degree: "B.Tech",
                field: "Computer Science",
                institution: "Tech University",
                startYear: 2013,
                endYear: 2017
            }
        ],
        links: {
            linkedin: "https://linkedin.com/in/rahul",
            github: "https://github.com/rahul"
        }
    },
    {
        id: "cand_003",
        fullName: "Aarav Thapa",
        email: "aarav@example.com",
        phone: "+977-9823456789",
        country: "Nepal",
        city: "Pokhara",
        primaryRole: "UI/UX Designer",
        experienceLevel: "Junior",
        jobTypes: [
            "Full-time",
            "Internship"
        ],
        locationPreference: "Onsite",
        experienceYears: 1,
        skills: [
            {
                name: "Figma",
                level: "Advanced"
            },
            {
                name: "Wireframing",
                level: "Intermediate"
            },
            {
                name: "Prototyping",
                level: "Intermediate"
            }
        ],
        workExperiences: [
            {
                position: "UI/UX Intern",
                company: "Design Studio",
                startYear: 2024,
                endYear: null
            }
        ],
        education: [
            {
                degree: "BBA",
                field: "Business & Marketing",
                institution: "Pokhara College",
                startYear: 2019,
                endYear: 2023
            }
        ],
        links: {
            linkedin: "https://linkedin.com/in/aarav",
            portfolio: "https://dribbble.com/aarav"
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api/candidates.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// lib/api/candidates.ts
__turbopack_context__.s([
    "createCandidate",
    ()=>createCandidate,
    "fetchCandidateByEmail",
    ()=>fetchCandidateByEmail,
    "fetchCandidateById",
    ()=>fetchCandidateById,
    "fetchCandidates",
    ()=>fetchCandidates
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$mockCandidates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/mockCandidates.ts [app-client] (ecmascript)");
;
const API_URL = 'http://localhost:3001/api';
/**
 * Simple text match helper (case-insensitive, partial).
 */ function includesIgnoreCase(haystack, needle) {
    return haystack.toLowerCase().includes(needle.toLowerCase());
}
async function fetchCandidates(filters = {}) {
    const { role, skill, skills, country, city, experienceLevel, jobType } = filters;
    let results = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$mockCandidates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mockCandidates"]
    ];
    if (role && role.trim()) {
        results = results.filter((c)=>includesIgnoreCase(c.primaryRole, role));
    }
    if (country && country.trim()) {
        results = results.filter((c)=>includesIgnoreCase(c.country, country));
    }
    if (city && city.trim()) {
        results = results.filter((c)=>includesIgnoreCase(c.city, city));
    }
    if (experienceLevel) {
        results = results.filter((c)=>c.experienceLevel === experienceLevel);
    }
    if (jobType) {
        results = results.filter((c)=>c.jobTypes.includes(jobType));
    }
    // Single skill filter
    if (skill && skill.trim()) {
        results = results.filter((c)=>c.skills.some((s)=>includesIgnoreCase(s.name, skill)));
    }
    // Multiple skills filter (all must be present)
    if (skills && skills.length > 0) {
        results = results.filter((c)=>skills.every((sk)=>c.skills.some((s)=>includesIgnoreCase(s.name, sk))));
    }
    // Simulate async (e.g., for loading states in UI)
    await new Promise((resolve)=>setTimeout(resolve, 150));
    return results;
}
async function fetchCandidateById(id) {
    try {
        const response = await fetch(`${API_URL}/candidates/${id}`, {
            credentials: 'include'
        });
        if (!response.ok) {
            return null;
        }
        const data = await response.json();
        return data.candidate;
    } catch (error) {
        console.error('Error fetching candidate:', error);
        return null;
    }
}
async function fetchCandidateByEmail(email) {
    try {
        const response = await fetch(`${API_URL}/candidates?email=${encodeURIComponent(email)}`, {
            credentials: 'include'
        });
        if (!response.ok) {
            return null;
        }
        const data = await response.json();
        const candidates = data.candidates || [];
        return candidates.length > 0 ? candidates[0] : null;
    } catch (error) {
        console.error('Error fetching candidate by email:', error);
        return null;
    }
}
async function createCandidate(candidateData) {
    try {
        console.log('Calling API to create candidate...');
        console.log('API URL:', `${API_URL}/candidates`);
        const response = await fetch(`${API_URL}/candidates`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(candidateData)
        });
        console.log('Response status:', response.status);
        if (!response.ok) {
            const error = await response.json();
            console.error('API error response:', error);
            throw new Error(error.error || 'Failed to create candidate');
        }
        const data = await response.json();
        console.log('Candidate created successfully:', data);
        return data.candidate;
    } catch (error) {
        console.error('Error creating candidate:', error);
        throw error;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/hooks/useAuth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuthProtection",
    ()=>useAuthProtection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useAuthProtection() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "dbf8ff8b30572a3cd978fbd35e3e2f9ba68de3a655be31fab995cfeacbf8aecf") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "dbf8ff8b30572a3cd978fbd35e3e2f9ba68de3a655be31fab995cfeacbf8aecf";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    let t0;
    let t1;
    if ($[1] !== router) {
        t0 = ({
            "useAuthProtection[useEffect()]": ()=>{
                const justVerified = sessionStorage.getItem("justVerified");
                if (justVerified) {
                    console.log("Just verified - skipping auth check temporarily");
                    sessionStorage.removeItem("justVerified");
                    return;
                }
                const checkAuth = {
                    "useAuthProtection[useEffect() > checkAuth]": async ()=>{
                        ;
                        try {
                            console.log("Checking auth via API call...");
                            const response = await fetch("http://localhost:3001/api/auth/me", {
                                credentials: "include"
                            });
                            if (!response.ok) {
                                console.log("Auth check failed - no valid session");
                                router.replace("/candidate?login=true");
                            } else {
                                console.log("Auth check passed - valid session");
                            }
                        } catch (t2) {
                            const error = t2;
                            console.error("Auth check error:", error);
                            router.replace("/candidate?login=true");
                        }
                    }
                }["useAuthProtection[useEffect() > checkAuth]"];
                const timeoutId = setTimeout(checkAuth, 1000);
                return ()=>clearTimeout(timeoutId);
            }
        })["useAuthProtection[useEffect()]"];
        t1 = [
            router
        ];
        $[1] = router;
        $[2] = t0;
        $[3] = t1;
    } else {
        t0 = $[2];
        t1 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
}
_s(useAuthProtection, "vQduR7x+OPXj6PSmJyFnf+hU7bg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/candidate/create/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CreateCandidatePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$candidates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/candidates.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/hooks/useAuth.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function CreateCandidateForm() {
    _s();
    // Protect this route - redirect if no auth
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthProtection"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const editId = searchParams.get("id");
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentStep, setCurrentStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const totalSteps = 5;
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [fullName, setFullName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [phone, setPhone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [country, setCountry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [city, setCity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [area, setArea] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentAddress, setCurrentAddress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [willingToRelocate, setWillingToRelocate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [latitude, setLatitude] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    const [longitude, setLongitude] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    const [dateOfBirth, setDateOfBirth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [profilePicture, setProfilePicture] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [primaryRole, setPrimaryRole] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [experienceLevel, setExperienceLevel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Junior");
    const [jobTypes, setJobTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [locationPreference, setLocationPreference] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Remote");
    const [experienceYears, setExperienceYears] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [expectedSalaryRange, setExpectedSalaryRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [availability, setAvailability] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [skills, setSkills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            name: "",
            level: "Intermediate"
        }
    ]);
    const [workExperiences, setWorkExperiences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [education, setEducation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            degree: "",
            field: "",
            institution: "",
            startYear: new Date().getFullYear(),
            endYear: null
        }
    ]);
    const [links, setLinks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            label: "",
            url: ""
        }
    ]);
    // Track which skills are collapsed (showing summary)
    const [collapsedSkills, setCollapsedSkills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [collapsedEducation, setCollapsedEducation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [collapsedWorkExp, setCollapsedWorkExp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CreateCandidateForm.useEffect": ()=>{
            const loadCandidateData = {
                "CreateCandidateForm.useEffect.loadCandidateData": async ()=>{
                    if (editId) {
                        const candidate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$candidates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchCandidateById"])(editId);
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
                            setExperienceYears(candidate.experienceYears);
                            setExpectedSalaryRange(candidate.expectedSalaryRange || "");
                            setAvailability(candidate.availability || "");
                            setSkills(candidate.skills);
                            setWorkExperiences(candidate.workExperiences || []);
                            setEducation(candidate.education || [
                                {
                                    degree: "",
                                    field: "",
                                    institution: "",
                                    startYear: new Date().getFullYear(),
                                    endYear: null
                                }
                            ]);
                            const linkArray = [];
                            if (candidate.links.linkedin) linkArray.push({
                                label: "LinkedIn",
                                url: candidate.links.linkedin
                            });
                            if (candidate.links.github) linkArray.push({
                                label: "GitHub",
                                url: candidate.links.github
                            });
                            if (candidate.links.portfolio) linkArray.push({
                                label: "Portfolio",
                                url: candidate.links.portfolio
                            });
                            setLinks(linkArray.length > 0 ? linkArray : [
                                {
                                    label: "",
                                    url: ""
                                }
                            ]);
                        }
                    }
                }
            }["CreateCandidateForm.useEffect.loadCandidateData"];
            loadCandidateData();
        }
    }["CreateCandidateForm.useEffect"], [
        editId
    ]);
    const addLink = ()=>{
        setLinks([
            ...links,
            {
                label: "",
                url: ""
            }
        ]);
    };
    const removeLink = (index)=>{
        setLinks(links.filter((_, i)=>i !== index));
    };
    const updateLink = (index_0, field, value)=>{
        const updated = [
            ...links
        ];
        updated[index_0] = {
            ...updated[index_0],
            [field]: value
        };
        setLinks(updated);
    };
    const addSkill = (currentIndex)=>{
        const currentSkill = skills[currentIndex];
        // Validate that current skill has name filled
        if (!currentSkill.name.trim()) {
            alert("Please enter a skill name before adding another skill.");
            return;
        }
        // Collapse the current skill
        setCollapsedSkills((prev)=>new Set(prev).add(currentIndex));
        // Add a new skill
        setSkills([
            ...skills,
            {
                name: "",
                level: "Intermediate"
            }
        ]);
    };
    const toggleSkillCollapse = (index_1)=>{
        setCollapsedSkills((prev_0)=>{
            const newSet = new Set(prev_0);
            if (newSet.has(index_1)) {
                newSet.delete(index_1);
            } else {
                newSet.add(index_1);
            }
            return newSet;
        });
    };
    const removeSkill = (index_2)=>{
        setSkills(skills.filter((__0, i_0)=>i_0 !== index_2));
    };
    const updateSkill = (index_3, field_0, value_0)=>{
        const updated_0 = [
            ...skills
        ];
        updated_0[index_3] = {
            ...updated_0[index_3],
            [field_0]: value_0
        };
        setSkills(updated_0);
    };
    const addWorkExperience = (currentIndex_0)=>{
        // Only validate if we're adding from an existing entry (not the initial Add button)
        if (currentIndex_0 >= 0) {
            const currentExp = workExperiences[currentIndex_0];
            // Validate that current work experience has required fields
            if (!currentExp.position.trim() || !currentExp.company.trim()) {
                alert("Please fill in Position and Company before adding another work experience.");
                return;
            }
            setCollapsedWorkExp((prev_1)=>new Set(prev_1).add(currentIndex_0));
        }
        setWorkExperiences([
            ...workExperiences,
            {
                position: "",
                company: "",
                startYear: new Date().getFullYear(),
                endYear: null
            }
        ]);
    };
    const toggleWorkExpCollapse = (index_4)=>{
        setCollapsedWorkExp((prev_2)=>{
            const newSet_0 = new Set(prev_2);
            if (newSet_0.has(index_4)) {
                newSet_0.delete(index_4);
            } else {
                newSet_0.add(index_4);
            }
            return newSet_0;
        });
    };
    const removeWorkExperience = (index_5)=>{
        setWorkExperiences(workExperiences.filter((__1, i_1)=>i_1 !== index_5));
    };
    const updateWorkExperience = (index_6, field_1, value_1)=>{
        const updated_1 = [
            ...workExperiences
        ];
        updated_1[index_6] = {
            ...updated_1[index_6],
            [field_1]: value_1
        };
        setWorkExperiences(updated_1);
    };
    const addEducation = (currentIndex_1)=>{
        const currentEdu = education[currentIndex_1];
        // Validate that current education has all required fields
        if (!currentEdu.degree.trim() || !currentEdu.field.trim() || !currentEdu.institution.trim()) {
            alert("Please fill in all required education fields (Degree, Field of Study, and Institution) before adding another entry.");
            return;
        }
        setCollapsedEducation((prev_3)=>new Set(prev_3).add(currentIndex_1));
        setEducation([
            ...education,
            {
                degree: "",
                field: "",
                institution: "",
                startYear: new Date().getFullYear(),
                endYear: null
            }
        ]);
    };
    const toggleEducationCollapse = (index_7)=>{
        setCollapsedEducation((prev_4)=>{
            const newSet_1 = new Set(prev_4);
            if (newSet_1.has(index_7)) {
                newSet_1.delete(index_7);
            } else {
                newSet_1.add(index_7);
            }
            return newSet_1;
        });
    };
    const removeEducation = (index_8)=>{
        setEducation(education.filter((__2, i_2)=>i_2 !== index_8));
    };
    const updateEducation = (index_9, field_2, value_2)=>{
        const updated_2 = [
            ...education
        ];
        updated_2[index_9] = {
            ...updated_2[index_9],
            [field_2]: value_2
        };
        setEducation(updated_2);
    };
    const toggleJobType = (jobType)=>{
        if (jobTypes.includes(jobType)) {
            setJobTypes(jobTypes.filter((jt)=>jt !== jobType));
        } else {
            setJobTypes([
                ...jobTypes,
                jobType
            ]);
        }
    };
    const validateStep = (step)=>{
        const newErrors = {};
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
            const validSkills = skills.filter((s)=>s.name.trim() !== "");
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
    const handleNext = ()=>{
        if (validateStep(currentStep)) {
            if (currentStep < totalSteps) {
                setCurrentStep(currentStep + 1);
                setErrors({});
            }
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };
    const handlePrevious = ()=>{
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
            setErrors({});
        }
    };
    const handleSubmit = async (e)=>{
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
            const validSkills_0 = skills.filter((s_0)=>s_0.name.trim() !== "");
            const candidateData = {
                fullName,
                email,
                phone,
                country,
                ...state && {
                    state
                },
                city,
                ...area && {
                    area
                },
                ...currentAddress && {
                    currentAddress
                },
                willingToRelocate,
                ...latitude && {
                    latitude
                },
                ...longitude && {
                    longitude
                },
                ...dateOfBirth && {
                    dateOfBirth
                },
                ...profilePicture && {
                    profilePicture
                },
                primaryRole,
                experienceLevel,
                jobTypes,
                locationPreference,
                experienceYears: Number(experienceYears),
                ...expectedSalaryRange && {
                    expectedSalaryRange
                },
                ...availability && {
                    availability
                },
                skills: validSkills_0,
                workExperiences,
                education,
                links: links.filter((link)=>link.url.trim() !== "").reduce((acc, link_0)=>{
                    const key = link_0.label.toLowerCase().replace(/\s+/g, '') || 'other';
                    acc[key] = link_0.url;
                    return acc;
                }, {})
            };
            const newCandidate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$candidates$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCandidate"])(candidateData);
            // Navigate to profile preview with the new candidate ID
            router.push(`/candidate/profile-preview?id=${newCandidate.id}`);
        } catch (error) {
            console.error("Error creating candidate:", error);
            alert("Failed to create profile. Please try again.");
            setIsSubmitting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 py-12 px-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-3xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-6 sm:mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-2",
                            children: "Create Your Candidate Profile"
                        }, void 0, false, {
                            fileName: "[project]/src/app/candidate/create/page.tsx",
                            lineNumber: 413,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-base sm:text-lg text-slate-700",
                            children: "Complete all steps to build your professional profile"
                        }, void 0, false, {
                            fileName: "[project]/src/app/candidate/create/page.tsx",
                            lineNumber: 414,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/create/page.tsx",
                    lineNumber: 412,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mb-6 text-slate-700 text-center text-base font-semibold",
                    children: [
                        "Step ",
                        currentStep,
                        " of ",
                        totalSteps
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/create/page.tsx",
                    lineNumber: 418,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-6 sm:mb-8 bg-white rounded-xl p-4 sm:p-6 shadow-lg",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-center mb-2 overflow-x-auto",
                        children: [
                            1,
                            2,
                            3,
                            4,
                            5
                        ].map((step_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-base sm:text-lg transition-all duration-300 ${step_0 <= currentStep ? 'bg-slate-800 text-white shadow-lg' : 'bg-gray-200 text-gray-500'}`,
                                                children: step_0
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 425,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `text-xs mt-2 font-semibold transition-colors hidden sm:block ${step_0 <= currentStep ? 'text-slate-800' : 'text-gray-500'}`,
                                                children: [
                                                    step_0 === 1 && 'Personal',
                                                    step_0 === 2 && 'Location',
                                                    step_0 === 3 && 'Professional',
                                                    step_0 === 4 && 'Education',
                                                    step_0 === 5 && 'Links'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 428,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 424,
                                        columnNumber: 17
                                    }, this),
                                    step_0 < 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `h-2 w-12 sm:w-20 mx-1 sm:mx-2 rounded-full transition-all duration-300 ${step_0 < currentStep ? 'bg-slate-800' : 'bg-gray-200'}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 436,
                                        columnNumber: 32
                                    }, this)
                                ]
                            }, step_0, true, {
                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                lineNumber: 423,
                                columnNumber: 44
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/create/page.tsx",
                        lineNumber: 422,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/create/page.tsx",
                    lineNumber: 421,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white rounded-xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: (e_0)=>{
                            e_0.preventDefault();
                            if (currentStep === totalSteps) {
                                handleSubmit(e_0);
                            }
                        },
                        className: "space-y-8",
                        children: [
                            currentStep === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-semibold text-gray-800 mb-4",
                                        children: "Personal Information"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 450,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                                        children: "Full Name *"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 455,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: fullName,
                                                        onChange: (e_1)=>setFullName(e_1.target.value),
                                                        className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                        placeholder: "Full Name"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 458,
                                                        columnNumber: 17
                                                    }, this),
                                                    errors.fullName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-sm text-red-600",
                                                        children: errors.fullName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 459,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 454,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                                        children: "Email *"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 463,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "email",
                                                        value: email,
                                                        onChange: (e_2)=>setEmail(e_2.target.value),
                                                        className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                        placeholder: "name@example.com"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 466,
                                                        columnNumber: 17
                                                    }, this),
                                                    errors.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-sm text-red-600",
                                                        children: errors.email
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 467,
                                                        columnNumber: 34
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 462,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                                        children: "Phone Number *"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 471,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "tel",
                                                        value: phone,
                                                        onChange: (e_3)=>setPhone(e_3.target.value),
                                                        className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                        placeholder: "+977-1234567890"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 474,
                                                        columnNumber: 17
                                                    }, this),
                                                    errors.phone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-sm text-red-600",
                                                        children: errors.phone
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 475,
                                                        columnNumber: 34
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 470,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                                        children: "Date of Birth"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 479,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        value: dateOfBirth,
                                                        onChange: (e_4)=>setDateOfBirth(e_4.target.value),
                                                        className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 482,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 478,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 453,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                lineNumber: 449,
                                columnNumber: 33
                            }, this),
                            currentStep === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-semibold text-gray-800 mb-4",
                                        children: "Location Details"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 489,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-600 mb-4",
                                        children: "Help recruiters find candidates near their office location"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 492,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Country *"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 497,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: country,
                                                                onChange: (e_5)=>setCountry(e_5.target.value),
                                                                className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.country ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                placeholder: "Nepal"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 500,
                                                                columnNumber: 19
                                                            }, this),
                                                            errors.country && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm text-red-600",
                                                                children: errors.country
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 501,
                                                                columnNumber: 38
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 496,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "State / Province"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 505,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: state,
                                                                onChange: (e_6)=>setState(e_6.target.value),
                                                                className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                placeholder: "Bagmati Province"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 508,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 504,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 495,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "City *"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 514,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: city,
                                                                onChange: (e_7)=>setCity(e_7.target.value),
                                                                className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                placeholder: "Kathmandu"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 517,
                                                                columnNumber: 19
                                                            }, this),
                                                            errors.city && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm text-red-600",
                                                                children: errors.city
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 518,
                                                                columnNumber: 35
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 513,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Area / Locality"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 522,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: area,
                                                                onChange: (e_8)=>setArea(e_8.target.value),
                                                                className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                placeholder: "e.g., Baneshwor, Lalitpur, Patan"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 525,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 521,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 512,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-blue-50 p-4 rounded-lg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "flex items-center space-x-3 cursor-pointer",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "checkbox",
                                                            checked: willingToRelocate,
                                                            onChange: (e_9)=>setWillingToRelocate(e_9.target.checked),
                                                            className: "w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 531,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm font-semibold text-gray-900",
                                                                    children: "Willing to Relocate Closer to Office"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 533,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-gray-600 mt-1",
                                                                    children: "Check this if you're open to moving closer to the workplace"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 534,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 532,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                    lineNumber: 530,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 529,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 494,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                lineNumber: 488,
                                columnNumber: 33
                            }, this),
                            currentStep === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Professional Details"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 544,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Desired Job Role *"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 549,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: primaryRole,
                                                                onChange: (e_10)=>setPrimaryRole(e_10.target.value),
                                                                className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.primaryRole ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                placeholder: "Frontend Developer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 552,
                                                                columnNumber: 17
                                                            }, this),
                                                            errors.primaryRole && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm text-red-600",
                                                                children: errors.primaryRole
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 553,
                                                                columnNumber: 40
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 548,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-2",
                                                                children: "Job Types * (Select at least one)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 559,
                                                                columnNumber: 17
                                                            }, this),
                                                            errors.jobTypes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mb-2 text-sm text-red-600",
                                                                children: errors.jobTypes
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 562,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-3",
                                                                children: [
                                                                    "Full-time",
                                                                    "Part-time",
                                                                    "Contract",
                                                                    "Internship"
                                                                ].map((jt_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "flex items-center space-x-2 cursor-pointer",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "checkbox",
                                                                                checked: jobTypes.includes(jt_0),
                                                                                onChange: ()=>toggleJobType(jt_0),
                                                                                className: "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 565,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-sm text-gray-700",
                                                                                children: jt_0
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 566,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, jt_0, true, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 564,
                                                                        columnNumber: 100
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 563,
                                                                columnNumber: 17
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 558,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Location Preference *"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 572,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: locationPreference,
                                                                onChange: (e_11)=>setLocationPreference(e_11.target.value),
                                                                className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Onsite",
                                                                        children: "Onsite"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 576,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Remote",
                                                                        children: "Remote"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 577,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Hybrid",
                                                                        children: "Hybrid"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 578,
                                                                        columnNumber: 19
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 575,
                                                                columnNumber: 17
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 571,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Expected Salary Range"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 583,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: expectedSalaryRange,
                                                                onChange: (e_12)=>setExpectedSalaryRange(e_12.target.value),
                                                                className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                placeholder: "e.g., $50,000 - $70,000 or NPR 600,000 - 800,000"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 586,
                                                                columnNumber: 17
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 582,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-sm font-medium text-gray-700 mb-1",
                                                                children: "Expected start date or notice period"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 590,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: availability,
                                                                onChange: (e_13)=>setAvailability(e_13.target.value),
                                                                className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "",
                                                                        children: "Select availability"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 594,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Immediately",
                                                                        children: "Immediately"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 595,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "1 week of notice",
                                                                        children: "1 week of notice"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 596,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "2 weeks of notice",
                                                                        children: "2 weeks of notice"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 597,
                                                                        columnNumber: 19
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "1 month of notice",
                                                                        children: "1 month of notice"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 598,
                                                                        columnNumber: 19
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 593,
                                                                columnNumber: 17
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 589,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 547,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 543,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Skills *"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 606,
                                                columnNumber: 13
                                            }, this),
                                            errors.skills && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mb-3 text-sm text-red-600",
                                                children: errors.skills
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 607,
                                                columnNumber: 31
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: skills.map((skill, index_10)=>{
                                                    const isCollapsed = collapsedSkills.has(index_10);
                                                    const hasContent = skill.name.trim() !== "";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: isCollapsed && hasContent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            onClick: ()=>toggleSkillCollapse(index_10),
                                                            className: "flex items-center justify-between p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-gray-800",
                                                                            children: skill.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 615,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm text-gray-600 ml-3",
                                                                            children: [
                                                                                "• ",
                                                                                skill.level
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 616,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 614,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-2",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: (e_14)=>{
                                                                            e_14.stopPropagation();
                                                                            toggleSkillCollapse(index_10);
                                                                        },
                                                                        className: "text-blue-600 hover:text-blue-800 text-sm font-medium",
                                                                        children: "Edit"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 619,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 618,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 613,
                                                            columnNumber: 50
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col sm:flex-row gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    value: skill.name,
                                                                    onChange: (e_15)=>updateSkill(index_10, "name", e_15.target.value),
                                                                    className: "flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                    placeholder: "e.g., React"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 627,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    value: skill.level,
                                                                    onChange: (e_16)=>updateSkill(index_10, "level", e_16.target.value),
                                                                    className: "w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "Beginner",
                                                                            children: "Beginner"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 629,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "Intermediate",
                                                                            children: "Intermediate"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 630,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "Advanced",
                                                                            children: "Advanced"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 631,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "Expert",
                                                                            children: "Expert"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 632,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 628,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>addSkill(index_10),
                                                                    className: "w-full sm:w-auto px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors whitespace-nowrap",
                                                                    children: "+ Add Skill"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 634,
                                                                    columnNumber: 25
                                                                }, this),
                                                                skills.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>removeSkill(index_10),
                                                                    className: "w-full sm:w-auto px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors",
                                                                    children: "Remove"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 637,
                                                                    columnNumber: 47
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 626,
                                                            columnNumber: 32
                                                        }, this)
                                                    }, index_10, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 612,
                                                        columnNumber: 26
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 608,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 605,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true),
                            currentStep === 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Education *"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 650,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4",
                                                children: education.map((edu, index_11)=>{
                                                    const isCollapsed_0 = collapsedEducation.has(index_11);
                                                    const hasContent_0 = edu.degree.trim() !== "" && edu.field.trim() !== "" && edu.institution.trim() !== "";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: isCollapsed_0 && hasContent_0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            onClick: ()=>toggleEducationCollapse(index_11),
                                                            className: "p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-start justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                className: "font-semibold text-gray-800",
                                                                                children: [
                                                                                    edu.degree,
                                                                                    " in ",
                                                                                    edu.field
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 659,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-sm text-gray-600 mt-1",
                                                                                children: edu.institution
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 660,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-sm text-gray-500 mt-1",
                                                                                children: [
                                                                                    edu.startYear,
                                                                                    " - ",
                                                                                    edu.endYear || "Present"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 661,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 658,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                onClick: (e_17)=>{
                                                                                    e_17.stopPropagation();
                                                                                    toggleEducationCollapse(index_11);
                                                                                },
                                                                                className: "text-blue-600 hover:text-blue-800 text-sm font-medium",
                                                                                children: "Edit"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 666,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            index_11 > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                onClick: (e_18)=>{
                                                                                    e_18.stopPropagation();
                                                                                    removeEducation(index_11);
                                                                                },
                                                                                className: "text-red-600 hover:text-red-800 text-sm font-medium",
                                                                                children: "Remove"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 672,
                                                                                columnNumber: 46
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 665,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 657,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 656,
                                                            columnNumber: 54
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-4 border border-gray-200 rounded-md space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-1 md:grid-cols-2 gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Degree *"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 683,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: edu.degree || "",
                                                                                    onChange: (e_19)=>updateEducation(index_11, "degree", e_19.target.value),
                                                                                    className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${index_11 === 0 && errors.degree ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                                    placeholder: "Eg, Bachelor's, +2, Masters "
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 686,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                index_11 === 0 && errors.degree && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "mt-1 text-sm text-red-600",
                                                                                    children: errors.degree
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 687,
                                                                                    columnNumber: 65
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 682,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Field of Study *"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 691,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    value: edu.field || "",
                                                                                    onChange: (e_20)=>updateEducation(index_11, "field", e_20.target.value),
                                                                                    className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${index_11 === 0 && errors.field ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                                    placeholder: "Computer Science"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 694,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                index_11 === 0 && errors.field && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "mt-1 text-sm text-red-600",
                                                                                    children: errors.field
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 695,
                                                                                    columnNumber: 64
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 690,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 681,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-gray-700 mb-1",
                                                                            children: "Institution *"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 700,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            value: edu.institution || "",
                                                                            onChange: (e_21)=>updateEducation(index_11, "institution", e_21.target.value),
                                                                            className: `w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${index_11 === 0 && errors.institution ? 'border-red-500 bg-red-50' : 'border-gray-300'}`,
                                                                            placeholder: "University Name"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 703,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        index_11 === 0 && errors.institution && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mt-1 text-sm text-red-600",
                                                                            children: errors.institution
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 704,
                                                                            columnNumber: 68
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 699,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-2 gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Start Year *"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 709,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    value: edu.startYear || new Date().getFullYear(),
                                                                                    onChange: (e_22)=>updateEducation(index_11, "startYear", Number(e_22.target.value)),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 712,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 708,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "End Year (leave empty if ongoing)"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 716,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    value: edu.endYear || "",
                                                                                    onChange: (e_23)=>updateEducation(index_11, "endYear", e_23.target.value ? Number(e_23.target.value) : null),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                                    placeholder: "Present"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 719,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 715,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 707,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-2 justify-end",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>addEducation(index_11),
                                                                            className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors",
                                                                            children: "+ Add Education"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 724,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        index_11 > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>removeEducation(index_11),
                                                                            className: "px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors",
                                                                            children: "Remove"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 727,
                                                                            columnNumber: 44
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 723,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 680,
                                                            columnNumber: 32
                                                        }, this)
                                                    }, index_11, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 655,
                                                        columnNumber: 26
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 651,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 649,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Work Experience"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 739,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4",
                                                children: workExperiences.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>addWorkExperience(-1),
                                                    className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors",
                                                    children: "+ Add Work Experience"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                    lineNumber: 743,
                                                    columnNumber: 47
                                                }, this) : workExperiences.map((exp, index_12)=>{
                                                    const isCollapsed_1 = collapsedWorkExp.has(index_12);
                                                    const hasContent_1 = exp.position.trim() !== "" && exp.company.trim() !== "";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: isCollapsed_1 && hasContent_1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            onClick: ()=>toggleWorkExpCollapse(index_12),
                                                            className: "p-4 bg-gray-50 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-start justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                className: "font-semibold text-gray-800",
                                                                                children: exp.position
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 752,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-sm text-gray-600 mt-1",
                                                                                children: exp.company
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 753,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-sm text-gray-500 mt-1",
                                                                                children: [
                                                                                    exp.startYear,
                                                                                    " - ",
                                                                                    exp.endYear || "Present"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                lineNumber: 754,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 751,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex gap-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: (e_24)=>{
                                                                                e_24.stopPropagation();
                                                                                toggleWorkExpCollapse(index_12);
                                                                            },
                                                                            className: "text-blue-600 hover:text-blue-800 text-sm font-medium",
                                                                            children: "Edit"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 759,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 758,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 750,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 749,
                                                            columnNumber: 56
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-4 border border-gray-200 rounded-md space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-gray-700 mb-1",
                                                                            children: "Position"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 769,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            value: exp.position,
                                                                            onChange: (e_25)=>updateWorkExperience(index_12, "position", e_25.target.value),
                                                                            className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                            placeholder: "Frontend Developer"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 772,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 768,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Experience Level *"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 776,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    value: experienceLevel,
                                                                                    onChange: (e_26)=>setExperienceLevel(e_26.target.value),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "Junior",
                                                                                            children: "Junior"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                            lineNumber: 780,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "Mid",
                                                                                            children: "Mid"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                            lineNumber: 781,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "Senior",
                                                                                            children: "Senior"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                            lineNumber: 782,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 779,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 775,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Years of Experience *"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 789,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    required: true,
                                                                                    value: experienceYears,
                                                                                    onChange: (e_27)=>setExperienceYears(Number(e_27.target.value)),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 792,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 788,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 774,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-gray-700 mb-1",
                                                                            children: "Company"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 797,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "text",
                                                                            value: exp.company,
                                                                            onChange: (e_28)=>updateWorkExperience(index_12, "company", e_28.target.value),
                                                                            className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                            placeholder: "Tech Corp"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 800,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 796,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-2 gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "Start Year"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 805,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    value: exp.startYear,
                                                                                    onChange: (e_29)=>updateWorkExperience(index_12, "startYear", Number(e_29.target.value)),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 808,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 804,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "block text-sm font-medium text-gray-700 mb-1",
                                                                                    children: "End Year (leave empty if current)"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 812,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    value: exp.endYear || "",
                                                                                    onChange: (e_30)=>updateWorkExperience(index_12, "endYear", e_30.target.value ? Number(e_30.target.value) : null),
                                                                                    className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                                    lineNumber: 815,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 811,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 803,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-gray-700 mb-1",
                                                                            children: "Key Responsibilities"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 820,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                            value: exp.keyResponsibilities || "",
                                                                            onChange: (e_31)=>updateWorkExperience(index_12, "keyResponsibilities", e_31.target.value),
                                                                            className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                            placeholder: "Describe your key responsibilities...",
                                                                            rows: 3
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 823,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 819,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-gray-700 mb-1",
                                                                            children: "Major Achievements / Projects"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 827,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                            value: exp.majorAchievements || "",
                                                                            onChange: (e_32)=>updateWorkExperience(index_12, "majorAchievements", e_32.target.value),
                                                                            className: "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                            placeholder: "Describe your major achievements or projects...",
                                                                            rows: 3
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 830,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 826,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>addWorkExperience(index_12),
                                                                            className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors",
                                                                            children: "+ Add Work Experience"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 834,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>removeWorkExperience(index_12),
                                                                            className: "px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors",
                                                                            children: "Remove"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                            lineNumber: 837,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 833,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 767,
                                                            columnNumber: 34
                                                        }, this)
                                                    }, index_12, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 748,
                                                        columnNumber: 26
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 742,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 738,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true),
                            currentStep === 5 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Profile Picture"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 851,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "file",
                                                            id: "profilePictureUpload",
                                                            accept: "image/*",
                                                            onChange: (e_33)=>{
                                                                const file = e_33.target.files?.[0];
                                                                if (file) {
                                                                    const reader = new FileReader();
                                                                    reader.onloadend = ()=>{
                                                                        setProfilePicture(reader.result);
                                                                    };
                                                                    reader.readAsDataURL(file);
                                                                }
                                                            },
                                                            className: "hidden"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 856,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            htmlFor: "profilePictureUpload",
                                                            className: "w-40 h-40 rounded-full border-4 border-dashed border-blue-400 flex flex-col items-center justify-center cursor-pointer hover:border-blue-600 hover:bg-blue-50 transition-all bg-gray-50",
                                                            children: profilePicture ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-full h-full rounded-full overflow-hidden",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: profilePicture,
                                                                    alt: "Profile preview",
                                                                    className: "w-full h-full object-cover"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 868,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 867,
                                                                columnNumber: 37
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-center px-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-semibold text-gray-700",
                                                                        children: "Upload Photo"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 870,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs text-gray-500 mt-1",
                                                                        children: "Profile Picture"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                        lineNumber: 871,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                lineNumber: 869,
                                                                columnNumber: 30
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 866,
                                                            columnNumber: 17
                                                        }, this),
                                                        profilePicture && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>setProfilePicture(""),
                                                            className: "absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg",
                                                            title: "Remove photo",
                                                            children: "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 874,
                                                            columnNumber: 36
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                    lineNumber: 855,
                                                    columnNumber: 15
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 854,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-center text-xs text-gray-500 mt-4",
                                                children: "Click the circle to upload your profile picture. Passport-size photograph is mandatory."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 879,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 850,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "mt-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl font-semibold text-gray-800 mb-4",
                                                children: "Professional Links"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 885,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-600 mb-4",
                                                children: "Add your professional links (LinkedIn, Portfolio, GitHub, etc.)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 888,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4",
                                                children: [
                                                    links.map((link_1, index_13)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col sm:flex-row gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    value: link_1.label,
                                                                    onChange: (e_34)=>updateLink(index_13, 'label', e_34.target.value),
                                                                    className: "w-full sm:w-40 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                    placeholder: "e.g., LinkedIn"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 893,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "url",
                                                                    value: link_1.url,
                                                                    onChange: (e_35)=>updateLink(index_13, 'url', e_35.target.value),
                                                                    className: "flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                                                    placeholder: "https://..."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 894,
                                                                    columnNumber: 19
                                                                }, this),
                                                                links.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>removeLink(index_13),
                                                                    className: "w-full sm:w-auto px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors",
                                                                    children: "Remove"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/candidate/create/page.tsx",
                                                                    lineNumber: 895,
                                                                    columnNumber: 40
                                                                }, this)
                                                            ]
                                                        }, index_13, true, {
                                                            fileName: "[project]/src/app/candidate/create/page.tsx",
                                                            lineNumber: 892,
                                                            columnNumber: 48
                                                        }, this)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: addLink,
                                                        className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors",
                                                        children: "+ Add Link"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                                        lineNumber: 899,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 891,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 884,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row justify-between gap-3 pt-6 border-t border-gray-200",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handlePrevious,
                                        disabled: currentStep === 1,
                                        className: "w-full sm:w-auto px-6 sm:px-8 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-sm uppercase tracking-wide",
                                        children: "← Previous"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 908,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row gap-3",
                                        children: [
                                            currentStep === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>router.push("/candidate/Dashboard"),
                                                className: "w-full sm:w-auto px-6 py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all font-semibold text-sm uppercase tracking-wide",
                                                children: "Cancel"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 913,
                                                columnNumber: 37
                                            }, this),
                                            currentStep < totalSteps ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleNext,
                                                className: "w-full sm:w-auto px-6 sm:px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white transition-all font-semibold text-sm uppercase tracking-wide",
                                                children: "Next →"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 917,
                                                columnNumber: 43
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleSubmit,
                                                disabled: isSubmitting || jobTypes.length === 0,
                                                className: "w-full sm:w-auto px-6 sm:px-8 py-3 bg-slate-800 hover:bg-slate-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white transition-all font-semibold text-sm uppercase tracking-wide",
                                                children: isSubmitting ? "Creating Profile..." : "Create Profile"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                                lineNumber: 919,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/create/page.tsx",
                                        lineNumber: 912,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/create/page.tsx",
                                lineNumber: 907,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/create/page.tsx",
                        lineNumber: 442,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/create/page.tsx",
                    lineNumber: 441,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/candidate/create/page.tsx",
            lineNumber: 410,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/candidate/create/page.tsx",
        lineNumber: 409,
        columnNumber: 10
    }, this);
}
_s(CreateCandidateForm, "nTi91Dru9ygw4IsNdgJHQPwzpOc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthProtection"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = CreateCandidateForm;
function CreateCandidatePage() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "8e2de320aba5b2072bb56aca78269fae2a59341e1d80e54aa515aa5f6afe08a9") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e2de320aba5b2072bb56aca78269fae2a59341e1d80e54aa515aa5f6afe08a9";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen bg-linear-to-br from-slate-300 via-slate-150 to-gray-200 py-12 px-4 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "animate-spin rounded-full h-12 w-12 border-b-2 border-slate-800 mx-auto mb-4"
                        }, void 0, false, {
                            fileName: "[project]/src/app/candidate/create/page.tsx",
                            lineNumber: 939,
                            columnNumber: 190
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-slate-700",
                            children: "Loading..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/candidate/create/page.tsx",
                            lineNumber: 939,
                            columnNumber: 286
                        }, void 0)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/create/page.tsx",
                    lineNumber: 939,
                    columnNumber: 161
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/src/app/candidate/create/page.tsx",
                lineNumber: 939,
                columnNumber: 30
            }, void 0),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CreateCandidateForm, {}, void 0, false, {
                fileName: "[project]/src/app/candidate/create/page.tsx",
                lineNumber: 939,
                columnNumber: 344
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/candidate/create/page.tsx",
            lineNumber: 939,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c1 = CreateCandidatePage;
var _c, _c1;
__turbopack_context__.k.register(_c, "CreateCandidateForm");
__turbopack_context__.k.register(_c1, "CreateCandidatePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_7efd6a03._.js.map