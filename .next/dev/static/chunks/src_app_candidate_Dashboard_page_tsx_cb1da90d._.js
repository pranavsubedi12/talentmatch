(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/candidate/Dashboard/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CandidateDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function CandidateDashboard() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(112);
    if ($[0] !== "d55df2faed1410814f9e2aab48c86e56b22e794be6386139e5d75f73b5a702ba") {
        for(let $i = 0; $i < 112; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d55df2faed1410814f9e2aab48c86e56b22e794be6386139e5d75f73b5a702ba";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const cvRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [candidate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "CandidateDashboard[useEffect()]": ()=>{
                setLoading(false);
            }
        })["CandidateDashboard[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[3] !== candidate) {
        t2 = ({
            "CandidateDashboard[checkProfileCompletion]": ()=>{
                if (!candidate) {
                    return {
                        isComplete: false,
                        missingFields: [],
                        completionPercentage: 0
                    };
                }
                const requiredFields = {
                    "Skills (minimum 3)": candidate.skills.length >= 3,
                    "Work Experience": candidate.workExperiences.length > 0,
                    "Education": candidate.education.length > 0
                };
                const missing = Object.entries(requiredFields).filter(_CandidateDashboardCheckProfileCompletionAnonymous).map(_CandidateDashboardCheckProfileCompletionAnonymous2);
                return {
                    isComplete: missing.length === 0,
                    missingFields: missing,
                    completionPercentage: Math.round((Object.keys(requiredFields).length - missing.length) / Object.keys(requiredFields).length * 100)
                };
            }
        })["CandidateDashboard[checkProfileCompletion]"];
        $[3] = candidate;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const checkProfileCompletion = t2;
    let T0;
    let T1;
    let t10;
    let t11;
    let t12;
    let t13;
    let t14;
    let t15;
    let t16;
    let t17;
    let t18;
    let t19;
    let t20;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[5] !== activeSection || $[6] !== candidate || $[7] !== checkProfileCompletion || $[8] !== loading || $[9] !== router || $[10] !== sidebarOpen) {
        t20 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const profileStatus = candidate ? checkProfileCompletion() : {
                isComplete: false,
                missingFields: [],
                completionPercentage: 0
            };
            const handleDownloadCV = _CandidateDashboardHandleDownloadCV;
            let t21;
            if ($[31] !== router) {
                t21 = ({
                    "CandidateDashboard[renderEmptyState]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center min-h-[60vh]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center max-w-md mx-auto p-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "mx-auto h-24 w-24 text-gray-400 mb-6",
                                        fill: "none",
                                        viewBox: "0 0 24 24",
                                        stroke: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 1.5,
                                            d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 101,
                                            columnNumber: 278
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 101,
                                        columnNumber: 170
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold text-gray-900 mb-3",
                                        children: "Create Your Profile"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 101,
                                        columnNumber: 427
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-600 mb-6",
                                        children: "You haven't created your profile yet. Get started by creating your candidate profile to access all dashboard features."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 101,
                                        columnNumber: 505
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "CandidateDashboard[renderEmptyState > <button>.onClick]": ()=>router.push("/candidate/create")
                                        }["CandidateDashboard[renderEmptyState > <button>.onClick]"],
                                        className: "inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "mr-2 h-5 w-5",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M12 4v16m8-8H4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 103,
                                                    columnNumber: 396
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 103,
                                                columnNumber: 312
                                            }, this),
                                            "Create Profile Now"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 101,
                                        columnNumber: 661
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 101,
                                columnNumber: 120
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                            lineNumber: 101,
                            columnNumber: 57
                        }, this)
                })["CandidateDashboard[renderEmptyState]"];
                $[31] = router;
                $[32] = t21;
            } else {
                t21 = $[32];
            }
            const renderEmptyState = t21;
            if (loading) {
                let t22;
                if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
                    t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-h-screen bg-gray-50 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 120
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600",
                                    children: "Loading dashboard..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 217
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                            lineNumber: 114,
                            columnNumber: 91
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 114,
                        columnNumber: 17
                    }, this);
                    $[33] = t22;
                } else {
                    t22 = $[33];
                }
                t20 = t22;
                break bb0;
            }
            const renderDashboard = {
                "CandidateDashboard[renderDashboard]": ()=>{
                    if (!candidate) {
                        return renderEmptyState();
                    }
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-3xl font-bold text-gray-900",
                                                children: [
                                                    "Welcome back, ",
                                                    candidate.fullName.split(" ")[0],
                                                    "!"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 127,
                                                columnNumber: 101
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-gray-600 mt-1",
                                                children: "Manage your profile and track your career journey"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 127,
                                                columnNumber: 204
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 96
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center space-x-3",
                                        children: candidate.profilePicture && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: candidate.profilePicture,
                                            alt: candidate.fullName,
                                            className: "w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 127,
                                            columnNumber: 371
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 297
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 127,
                                columnNumber: 45
                            }, this),
                            !profileStatus.isComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: -20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                className: "bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "h-6 w-6 text-amber-500",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 244
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 133,
                                                columnNumber: 150
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 133,
                                            columnNumber: 119
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "ml-3 flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-sm font-medium text-amber-800",
                                                    children: "Complete Your Profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 491
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-sm text-amber-700",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mb-2",
                                                            children: [
                                                                "Your profile is ",
                                                                profileStatus.completionPercentage,
                                                                "% complete. Please add the following information to maximize your visibility:"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 133,
                                                            columnNumber: 613
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "list-disc list-inside space-y-1",
                                                            children: profileStatus.missingFields.map(_CandidateDashboardRenderDashboardProfileStatusMissingFieldsMap)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 133,
                                                            columnNumber: 766
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 568
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: {
                                                        "CandidateDashboard[renderDashboard > <button>.onClick]": ()=>setActiveSection("edit-profile")
                                                    }["CandidateDashboard[renderDashboard > <button>.onClick]"],
                                                    className: "mt-3 text-sm font-medium text-amber-800 hover:text-amber-900 underline",
                                                    children: "Complete your profile now →"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 923
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 133,
                                            columnNumber: 462
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                    lineNumber: 133,
                                    columnNumber: 85
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 127,
                                columnNumber: 552
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-lg shadow-md p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-lg font-semibold text-gray-900",
                                                children: "Profile Completion"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 135,
                                                columnNumber: 332
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-2xl font-bold text-indigo-600",
                                                children: [
                                                    profileStatus.completionPercentage,
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 135,
                                                columnNumber: 407
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 276
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-full bg-gray-200 rounded-full h-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                            initial: {
                                                width: 0
                                            },
                                            animate: {
                                                width: `${profileStatus.completionPercentage}%`
                                            },
                                            transition: {
                                                duration: 1,
                                                ease: "easeOut"
                                            },
                                            className: `h-3 rounded-full ${profileStatus.completionPercentage === 100 ? "bg-green-500" : profileStatus.completionPercentage >= 70 ? "bg-indigo-600" : profileStatus.completionPercentage >= 40 ? "bg-amber-500" : "bg-red-500"}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 563
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 510
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 135,
                                columnNumber: 225
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-md p-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 bg-indigo-100 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-6 h-6 text-indigo-600",
                                                        fill: "none",
                                                        viewBox: "0 0 24 24",
                                                        stroke: "currentColor",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 546
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 451
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 405
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "ml-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600",
                                                            children: "Experience"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 826
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xl font-bold text-gray-900",
                                                            children: [
                                                                candidate.experienceYears,
                                                                " Years"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 877
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 804
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 370
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 319
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-md p-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 bg-green-100 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-6 h-6 text-green-600",
                                                        fill: "none",
                                                        viewBox: "0 0 24 24",
                                                        stroke: "currentColor",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 1204
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 1110
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 1065
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "ml-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600",
                                                            children: "Skills"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 1357
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xl font-bold text-gray-900",
                                                            children: candidate.skills.length
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 1404
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 1335
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 1030
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 979
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-md p-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 bg-purple-100 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-6 h-6 text-purple-600",
                                                        fill: "none",
                                                        viewBox: "0 0 24 24",
                                                        stroke: "currentColor",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 1725
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 1630
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 1584
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "ml-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600",
                                                            children: "Education"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 2075
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xl font-bold text-gray-900",
                                                            children: candidate.education.length
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 142,
                                                            columnNumber: 2125
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 2053
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 1549
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 1498
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 142,
                                columnNumber: 264
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-lg shadow-md p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-bold text-gray-900 mb-4",
                                        children: "Profile Overview"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 2279
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Primary Role"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2440
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: candidate.primaryRole
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2493
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 2435
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Experience Level"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2582
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: candidate.experienceLevel
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2639
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 2577
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Location"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2732
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: [
                                                                    candidate.city,
                                                                    ", ",
                                                                    candidate.country
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2781
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 2727
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 142,
                                                columnNumber: 2408
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Location Preference"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2917
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: candidate.locationPreference
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 2977
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 2912
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Job Types"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 3073
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: candidate.jobTypes.join(", ")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 3123
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 3068
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600",
                                                                children: "Email"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 3220
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base font-medium text-gray-900",
                                                                children: candidate.email
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 3266
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 3215
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 142,
                                                columnNumber: 2885
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 2353
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 142,
                                columnNumber: 2228
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-lg shadow-md p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-bold text-gray-900 mb-4",
                                        children: "Top Skills"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 3413
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-3",
                                        children: candidate.skills.map(_CandidateDashboardRenderDashboardCandidateSkillsMap)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 142,
                                        columnNumber: 3481
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 142,
                                columnNumber: 3362
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 127,
                        columnNumber: 18
                    }, this);
                }
            }["CandidateDashboard[renderDashboard]"];
            let t22;
            if ($[34] !== candidate || $[35] !== renderEmptyState || $[36] !== router) {
                t22 = ({
                    "CandidateDashboard[renderEditProfile]": ()=>{
                        if (!candidate) {
                            return renderEmptyState();
                        }
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-3xl font-bold text-gray-900",
                                            children: "Edit Profile"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 152,
                                            columnNumber: 52
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 mt-1",
                                            children: "Update your information and preferences"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 152,
                                            columnNumber: 118
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 47
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-lg shadow-md p-6",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center py-12",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "mx-auto h-16 w-16 text-gray-400",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 390
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 287
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "mt-4 text-lg font-medium text-gray-900",
                                                children: "Edit Profile Coming Soon"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 588
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm text-gray-600",
                                                children: "You'll be able to edit your profile information here."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 672
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: {
                                                    "CandidateDashboard[renderEditProfile > <button>.onClick]": ()=>router.push("/candidate/create")
                                                }["CandidateDashboard[renderEditProfile > <button>.onClick]"],
                                                className: "mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500",
                                                children: "Go to Create Profile"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 771
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 152,
                                        columnNumber: 252
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 201
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                            lineNumber: 152,
                            columnNumber: 20
                        }, this);
                    }
                })["CandidateDashboard[renderEditProfile]"];
                $[34] = candidate;
                $[35] = renderEmptyState;
                $[36] = router;
                $[37] = t22;
            } else {
                t22 = $[37];
            }
            const renderEditProfile = t22;
            const renderViewCV = {
                "CandidateDashboard[renderViewCV]": ()=>{
                    if (!candidate) {
                        return renderEmptyState();
                    }
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between print:hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-3xl font-bold text-gray-900",
                                                children: "View CV"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 114
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-gray-600 mt-1",
                                                children: "Preview and download your curriculum vitae"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 175
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 109
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleDownloadCV,
                                        className: "inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-slate-800 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "mr-2 h-5 w-5",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 610
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 526
                                            }, this),
                                            "Download CV"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 261
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 170,
                                columnNumber: 45
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: cvRef,
                                id: "cv-content",
                                className: "bg-white shadow-lg pb-8 cv-container print:w-[210mm]",
                                style: {
                                    margin: "0 auto",
                                    maxWidth: "210mm"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-b-4 border-slate-800 px-4 sm:px-8 md:px-12 py-6 md:py-8 bg-gradient-to-br from-slate-50 to-gray-50",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 md:gap-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "shrink-0",
                                                    children: candidate.profilePicture ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: candidate.profilePicture,
                                                        alt: candidate.fullName,
                                                        className: "w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-slate-800"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 288
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-slate-800 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold border-4 border-slate-700",
                                                        children: candidate.fullName.charAt(0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 460
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 234
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 text-center sm:text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-2",
                                                            children: candidate.fullName
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 173,
                                                            columnNumber: 738
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-lg sm:text-xl text-slate-700 font-semibold mb-4",
                                                            children: candidate.primaryRole
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 173,
                                                            columnNumber: 842
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-1 text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-600",
                                                                            children: "Email:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1062
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-900",
                                                                            children: candidate.email
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1107
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 1021
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-600",
                                                                            children: "Phone:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1210
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-900",
                                                                            children: candidate.phone
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1255
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 1169
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-600",
                                                                            children: "Location:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1358
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-900",
                                                                            children: [
                                                                                candidate.city,
                                                                                ", ",
                                                                                candidate.country
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1406
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 1317
                                                                }, this),
                                                                candidate.dateOfBirth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-600",
                                                                            children: "DOB:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1555
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-gray-900",
                                                                            children: candidate.dateOfBirth
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                            lineNumber: 173,
                                                                            columnNumber: 1598
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 1514
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 173,
                                                            columnNumber: 937
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 689
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 173,
                                            columnNumber: 139
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 173,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-4 sm:px-8 md:px-12 py-6 md:py-8 space-y-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800",
                                                        children: "PROFESSIONAL SUMMARY"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 1758
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Experience Level"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 1966
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: candidate.experienceLevel
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2027
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 1961
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Years of Experience"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2098
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: [
                                                                            candidate.experienceYears,
                                                                            "+ Years"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2162
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 2093
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Location Preference"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2240
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: candidate.locationPreference
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2304
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 2235
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Job Types"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2378
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: candidate.jobTypes.join(", ")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2432
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 2373
                                                            }, this),
                                                            candidate.expectedSalaryRange && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Expected Salary"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2541
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: candidate.expectedSalaryRange
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2601
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 2536
                                                            }, this),
                                                            candidate.availability && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 font-medium",
                                                                        children: "Availability"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2704
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-900",
                                                                        children: candidate.availability
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 2761
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                                lineNumber: 173,
                                                                columnNumber: 2699
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 1883
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 1753
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800",
                                                        children: "CORE SKILLS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 2842
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2",
                                                        children: candidate.skills.map(_CandidateDashboardRenderViewCVCandidateSkillsMap)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 2958
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 2837
                                            }, this),
                                            candidate.education && candidate.education.length > 0 && candidate.education[0].degree && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800",
                                                        children: "EDUCATION"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3209
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-4",
                                                        children: candidate.education.map(_CandidateDashboardRenderViewCVCandidateEducationMap)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3323
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 3204
                                            }, this),
                                            candidate.workExperiences && candidate.workExperiences.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800",
                                                        children: "WORK EXPERIENCE"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3517
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-5",
                                                        children: candidate.workExperiences.map(_CandidateDashboardRenderViewCVCandidateWorkExperiencesMap)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3637
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 3512
                                            }, this),
                                            candidate.links && Object.keys(candidate.links).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-base sm:text-lg font-bold text-slate-800 mb-3 pb-2 border-b-2 border-slate-800",
                                                        children: "PROFESSIONAL LINKS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3836
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1",
                                                        children: Object.entries(candidate.links).map(_CandidateDashboardRenderViewCVAnonymous)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 3959
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 3831
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border-t-2 border-slate-800 pt-4 mt-8",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-center text-sm text-gray-500 font-medium",
                                                    children: [
                                                        "Built by ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-slate-800 font-bold",
                                                            children: "TalentMatch"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                            lineNumber: 173,
                                                            columnNumber: 4203
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 4133
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 4078
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 173,
                                        columnNumber: 1691
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 170,
                                columnNumber: 843
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 170,
                        columnNumber: 18
                    }, this);
                }
            }["CandidateDashboard[renderViewCV]"];
            t18 = "min-h-screen bg-gray-50";
            let t23;
            if ($[38] !== sidebarOpen) {
                t23 = ({
                    "CandidateDashboard[<button>.onClick]": ()=>setSidebarOpen(!sidebarOpen)
                })["CandidateDashboard[<button>.onClick]"];
                $[38] = sidebarOpen;
                $[39] = t23;
            } else {
                t23 = $[39];
            }
            let t24;
            if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
                t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "h-6 w-6",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M4 6h16M4 12h16M4 18h16"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 189,
                        columnNumber: 94
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 189,
                    columnNumber: 15
                }, this);
                $[40] = t24;
            } else {
                t24 = $[40];
            }
            let t25;
            if ($[41] !== t23) {
                t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: t23,
                    className: "mr-4 p-2 rounded-md text-gray-300 hover:text-white hover:bg-slate-800 lg:hidden",
                    children: t24
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 196,
                    columnNumber: 15
                }, this);
                $[41] = t23;
                $[42] = t25;
            } else {
                t25 = $[42];
            }
            let t26;
            if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
                t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-2xl font-bold text-white",
                    children: "TalentMatch"
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 204,
                    columnNumber: 15
                }, this);
                $[43] = t26;
            } else {
                t26 = $[43];
            }
            let t27;
            if ($[44] !== t25) {
                t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center",
                    children: [
                        t25,
                        t26
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 211,
                    columnNumber: 15
                }, this);
                $[44] = t25;
                $[45] = t27;
            } else {
                t27 = $[45];
            }
            let t28;
            if ($[46] !== router) {
                t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "CandidateDashboard[<button>.onClick]": ()=>router.push("/candidate")
                    }["CandidateDashboard[<button>.onClick]"],
                    className: "text-sm text-gray-300 hover:text-white",
                    children: "Logout"
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 219,
                    columnNumber: 15
                }, this);
                $[46] = router;
                $[47] = t28;
            } else {
                t28 = $[47];
            }
            if ($[48] !== t27 || $[49] !== t28) {
                t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "bg-slate-900 shadow-lg border-b border-slate-700",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                t27,
                                t28
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                            lineNumber: 228,
                            columnNumber: 145
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 228,
                        columnNumber: 84
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 228,
                    columnNumber: 15
                }, this);
                $[48] = t27;
                $[49] = t28;
                $[50] = t19;
            } else {
                t19 = $[50];
            }
            t14 = "flex";
            let t29;
            if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
                t29 = ({
                    "CandidateDashboard[<button>.onClick]": ()=>{
                        setActiveSection("dashboard");
                        setSidebarOpen(false);
                    }
                })["CandidateDashboard[<button>.onClick]"];
                $[51] = t29;
            } else {
                t29 = $[51];
            }
            const t30 = `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "dashboard" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`;
            let t31;
            if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
                t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "h-5 w-5 mr-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 251,
                        columnNumber: 99
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 251,
                    columnNumber: 15
                }, this);
                $[52] = t31;
            } else {
                t31 = $[52];
            }
            let t32;
            if ($[53] !== t30) {
                t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: t29,
                    className: t30,
                    children: [
                        t31,
                        "Dashboard"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 258,
                    columnNumber: 15
                }, this);
                $[53] = t30;
                $[54] = t32;
            } else {
                t32 = $[54];
            }
            let t33;
            if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
                t33 = ({
                    "CandidateDashboard[<button>.onClick]": ()=>{
                        setActiveSection("edit-profile");
                        setSidebarOpen(false);
                    }
                })["CandidateDashboard[<button>.onClick]"];
                $[55] = t33;
            } else {
                t33 = $[55];
            }
            const t34 = `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "edit-profile" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`;
            let t35;
            if ($[56] === Symbol.for("react.memo_cache_sentinel")) {
                t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "h-5 w-5 mr-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 279,
                        columnNumber: 99
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 279,
                    columnNumber: 15
                }, this);
                $[56] = t35;
            } else {
                t35 = $[56];
            }
            let t36;
            if ($[57] !== t34) {
                t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: t33,
                    className: t34,
                    children: [
                        t35,
                        "Edit Profile"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 286,
                    columnNumber: 15
                }, this);
                $[57] = t34;
                $[58] = t36;
            } else {
                t36 = $[58];
            }
            let t37;
            if ($[59] === Symbol.for("react.memo_cache_sentinel")) {
                t37 = ({
                    "CandidateDashboard[<button>.onClick]": ()=>{
                        setActiveSection("view-cv");
                        setSidebarOpen(false);
                    }
                })["CandidateDashboard[<button>.onClick]"];
                $[59] = t37;
            } else {
                t37 = $[59];
            }
            const t38 = `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "view-cv" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`;
            let t39;
            if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
                t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "h-5 w-5 mr-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 307,
                        columnNumber: 99
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 307,
                    columnNumber: 15
                }, this);
                $[60] = t39;
            } else {
                t39 = $[60];
            }
            let t40;
            if ($[61] !== t38) {
                t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: t37,
                    className: t38,
                    children: [
                        t39,
                        "View CV"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 314,
                    columnNumber: 15
                }, this);
                $[61] = t38;
                $[62] = t40;
            } else {
                t40 = $[62];
            }
            if ($[63] !== t32 || $[64] !== t36 || $[65] !== t40) {
                t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "hidden lg:block w-64 bg-white shadow-lg",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "p-4 space-y-2",
                        children: [
                            t32,
                            t36,
                            t40
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 321,
                        columnNumber: 74
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 321,
                    columnNumber: 15
                }, this);
                $[63] = t32;
                $[64] = t36;
                $[65] = t40;
                $[66] = t15;
            } else {
                t15 = $[66];
            }
            let t41;
            if ($[67] !== activeSection || $[68] !== sidebarOpen) {
                t41 = sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].aside, {
                    initial: {
                        x: -300
                    },
                    animate: {
                        x: 0
                    },
                    exit: {
                        x: -300
                    },
                    transition: {
                        duration: 0.3
                    },
                    className: "fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg mt-[73px] lg:hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "p-4 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "CandidateDashboard[<button>.onClick]": ()=>{
                                        setActiveSection("dashboard");
                                        setSidebarOpen(false);
                                    }
                                }["CandidateDashboard[<button>.onClick]"],
                                className: `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "dashboard" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "h-5 w-5 mr-3",
                                        fill: "none",
                                        viewBox: "0 0 24 24",
                                        stroke: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 2,
                                            d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 344,
                                            columnNumber: 343
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 344,
                                        columnNumber: 259
                                    }, this),
                                    "Dashboard"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 339,
                                columnNumber: 127
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "CandidateDashboard[<button>.onClick]": ()=>{
                                        setActiveSection("edit-profile");
                                        setSidebarOpen(false);
                                    }
                                }["CandidateDashboard[<button>.onClick]"],
                                className: `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "edit-profile" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "h-5 w-5 mr-3",
                                        fill: "none",
                                        viewBox: "0 0 24 24",
                                        stroke: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 2,
                                            d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 349,
                                            columnNumber: 346
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 349,
                                        columnNumber: 262
                                    }, this),
                                    "Edit Profile"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 344,
                                columnNumber: 585
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "CandidateDashboard[<button>.onClick]": ()=>{
                                        setActiveSection("view-cv");
                                        setSidebarOpen(false);
                                    }
                                }["CandidateDashboard[<button>.onClick]"],
                                className: `w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeSection === "view-cv" ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-700 hover:bg-gray-100"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "h-5 w-5 mr-3",
                                        fill: "none",
                                        viewBox: "0 0 24 24",
                                        stroke: "currentColor",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: 2,
                                            d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                            lineNumber: 354,
                                            columnNumber: 341
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                        lineNumber: 354,
                                        columnNumber: 257
                                    }, this),
                                    "View CV"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 349,
                                columnNumber: 565
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 339,
                        columnNumber: 96
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 331,
                    columnNumber: 30
                }, this);
                $[67] = activeSection;
                $[68] = sidebarOpen;
                $[69] = t41;
            } else {
                t41 = $[69];
            }
            if ($[70] !== t41) {
                t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    children: t41
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 362,
                    columnNumber: 15
                }, this);
                $[70] = t41;
                $[71] = t16;
            } else {
                t16 = $[71];
            }
            if ($[72] !== sidebarOpen) {
                t17 = sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden",
                    onClick: {
                        "CandidateDashboard[<div>.onClick]": ()=>setSidebarOpen(false)
                    }["CandidateDashboard[<div>.onClick]"]
                }, void 0, false, {
                    fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                    lineNumber: 369,
                    columnNumber: 30
                }, this);
                $[72] = sidebarOpen;
                $[73] = t17;
            } else {
                t17 = $[73];
            }
            t13 = "flex-1 p-6 lg:p-8";
            t12 = "max-w-7xl mx-auto";
            T1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"];
            t11 = "wait";
            T0 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div;
            t3 = activeSection;
            if ($[74] === Symbol.for("react.memo_cache_sentinel")) {
                t4 = {
                    opacity: 0,
                    y: 20
                };
                t5 = {
                    opacity: 1,
                    y: 0
                };
                t6 = {
                    opacity: 0,
                    y: -20
                };
                t7 = {
                    duration: 0.3
                };
                $[74] = t4;
                $[75] = t5;
                $[76] = t6;
                $[77] = t7;
            } else {
                t4 = $[74];
                t5 = $[75];
                t6 = $[76];
                t7 = $[77];
            }
            t8 = activeSection === "dashboard" && renderDashboard();
            if ($[78] !== activeSection || $[79] !== renderEditProfile) {
                t9 = activeSection === "edit-profile" && renderEditProfile();
                $[78] = activeSection;
                $[79] = renderEditProfile;
                $[80] = t9;
            } else {
                t9 = $[80];
            }
            t10 = activeSection === "view-cv" && renderViewCV();
        }
        $[5] = activeSection;
        $[6] = candidate;
        $[7] = checkProfileCompletion;
        $[8] = loading;
        $[9] = router;
        $[10] = sidebarOpen;
        $[11] = T0;
        $[12] = T1;
        $[13] = t10;
        $[14] = t11;
        $[15] = t12;
        $[16] = t13;
        $[17] = t14;
        $[18] = t15;
        $[19] = t16;
        $[20] = t17;
        $[21] = t18;
        $[22] = t19;
        $[23] = t20;
        $[24] = t3;
        $[25] = t4;
        $[26] = t5;
        $[27] = t6;
        $[28] = t7;
        $[29] = t8;
        $[30] = t9;
    } else {
        T0 = $[11];
        T1 = $[12];
        t10 = $[13];
        t11 = $[14];
        t12 = $[15];
        t13 = $[16];
        t14 = $[17];
        t15 = $[18];
        t16 = $[19];
        t17 = $[20];
        t18 = $[21];
        t19 = $[22];
        t20 = $[23];
        t3 = $[24];
        t4 = $[25];
        t5 = $[26];
        t6 = $[27];
        t7 = $[28];
        t8 = $[29];
        t9 = $[30];
    }
    if (t20 !== Symbol.for("react.early_return_sentinel")) {
        return t20;
    }
    let t21;
    if ($[81] !== T0 || $[82] !== t10 || $[83] !== t3 || $[84] !== t4 || $[85] !== t5 || $[86] !== t6 || $[87] !== t7 || $[88] !== t8 || $[89] !== t9) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            initial: t4,
            animate: t5,
            exit: t6,
            transition: t7,
            children: [
                t8,
                t9,
                t10
            ]
        }, t3, true, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 473,
            columnNumber: 11
        }, this);
        $[81] = T0;
        $[82] = t10;
        $[83] = t3;
        $[84] = t4;
        $[85] = t5;
        $[86] = t6;
        $[87] = t7;
        $[88] = t8;
        $[89] = t9;
        $[90] = t21;
    } else {
        t21 = $[90];
    }
    let t22;
    if ($[91] !== T1 || $[92] !== t11 || $[93] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            mode: t11,
            children: t21
        }, void 0, false, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 489,
            columnNumber: 11
        }, this);
        $[91] = T1;
        $[92] = t11;
        $[93] = t21;
        $[94] = t22;
    } else {
        t22 = $[94];
    }
    let t23;
    if ($[95] !== t12 || $[96] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t12,
            children: t22
        }, void 0, false, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 499,
            columnNumber: 11
        }, this);
        $[95] = t12;
        $[96] = t22;
        $[97] = t23;
    } else {
        t23 = $[97];
    }
    let t24;
    if ($[98] !== t13 || $[99] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: t13,
            children: t23
        }, void 0, false, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 508,
            columnNumber: 11
        }, this);
        $[98] = t13;
        $[99] = t23;
        $[100] = t24;
    } else {
        t24 = $[100];
    }
    let t25;
    if ($[101] !== t14 || $[102] !== t15 || $[103] !== t16 || $[104] !== t17 || $[105] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t14,
            children: [
                t15,
                t16,
                t17,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 517,
            columnNumber: 11
        }, this);
        $[101] = t14;
        $[102] = t15;
        $[103] = t16;
        $[104] = t17;
        $[105] = t24;
        $[106] = t25;
    } else {
        t25 = $[106];
    }
    let t26;
    if ($[107] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            id: "f01d0c22d565d8af",
            children: "@media print{body *{visibility:hidden}.cv-container,.cv-container *{visibility:visible}.cv-container{width:100%;position:absolute;top:0;left:0}header,aside,button{display:none!important}}"
        }, void 0, false, void 0, this);
        $[107] = t26;
    } else {
        t26 = $[107];
    }
    let t27;
    if ($[108] !== t18 || $[109] !== t19 || $[110] !== t25) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t18,
            children: [
                t19,
                t25,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
            lineNumber: 536,
            columnNumber: 11
        }, this);
        $[108] = t18;
        $[109] = t19;
        $[110] = t25;
        $[111] = t27;
    } else {
        t27 = $[111];
    }
    return t27;
}
_s(CandidateDashboard, "tVyhfafiECkKqfIidIYk/I5KrV0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = CandidateDashboard;
function _CandidateDashboardRenderViewCVAnonymous(t0) {
    const [key_0, url] = t0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 text-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-gray-700 font-medium capitalize",
                children: [
                    key_0,
                    ":"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 548,
                columnNumber: 71
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-slate-700 hover:underline break-all",
                children: url
            }, void 0, false, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 548,
                columnNumber: 141
            }, this)
        ]
    }, key_0, true, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 548,
        columnNumber: 10
    }, this);
}
function _CandidateDashboardRenderViewCVCandidateWorkExperiencesMap(exp, index_1) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "break-inside-avoid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1 sm:gap-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-bold text-gray-900",
                                children: exp.position
                            }, void 0, false, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 551,
                                columnNumber: 181
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-700 font-medium",
                                children: exp.company
                            }, void 0, false, {
                                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                                lineNumber: 551,
                                columnNumber: 238
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 157
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-600 whitespace-nowrap sm:ml-4",
                        children: [
                            exp.startYear,
                            " - ",
                            exp.endYear || "Present"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 302
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 551,
                columnNumber: 60
            }, this),
            exp.keyResponsibilities && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-gray-700 mb-1",
                        children: "Key Responsibilities:"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 475
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-800 leading-relaxed",
                        children: exp.keyResponsibilities
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 556
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 551,
                columnNumber: 453
            }, this),
            exp.majorAchievements && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-gray-700 mb-1",
                        children: "Major Achievements:"
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 693
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-800 leading-relaxed",
                        children: exp.majorAchievements
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 551,
                        columnNumber: 772
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 551,
                columnNumber: 671
            }, this)
        ]
    }, index_1, true, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 551,
        columnNumber: 10
    }, this);
}
function _CandidateDashboardRenderViewCVCandidateEducationMap(edu, index_0) {
    return edu.degree && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-semibold text-gray-900",
                        children: [
                            edu.degree,
                            " in ",
                            edu.field
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 554,
                        columnNumber: 154
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-700 text-sm",
                        children: edu.institution
                    }, void 0, false, {
                        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                        lineNumber: 554,
                        columnNumber: 228
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 554,
                columnNumber: 130
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600 whitespace-nowrap sm:ml-4",
                children: [
                    edu.startYear,
                    " - ",
                    edu.endYear || "Present"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 554,
                columnNumber: 292
            }, this)
        ]
    }, index_0, true, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 554,
        columnNumber: 24
    }, this);
}
function _CandidateDashboardRenderViewCVCandidateSkillsMap(skill_0, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-gray-900 font-medium",
                children: skill_0.name
            }, void 0, false, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 557,
                columnNumber: 47
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-gray-500 text-xs ml-2",
                children: [
                    "(",
                    skill_0.level,
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
                lineNumber: 557,
                columnNumber: 112
            }, this)
        ]
    }, index, true, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 557,
        columnNumber: 10
    }, this);
}
function _CandidateDashboardRenderDashboardCandidateSkillsMap(skill) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800",
        children: [
            skill.name,
            " • ",
            skill.level
        ]
    }, skill.name, true, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 560,
        columnNumber: 10
    }, this);
}
function _CandidateDashboardRenderDashboardProfileStatusMissingFieldsMap(field) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        children: field
    }, field, false, {
        fileName: "[project]/src/app/candidate/Dashboard/page.tsx",
        lineNumber: 563,
        columnNumber: 10
    }, this);
}
function _CandidateDashboardHandleDownloadCV() {
    window.print();
}
function _CandidateDashboardCheckProfileCompletionAnonymous2(t0) {
    const [key] = t0;
    return key;
}
function _CandidateDashboardCheckProfileCompletionAnonymous(t0) {
    const [, value] = t0;
    return !value;
}
var _c;
__turbopack_context__.k.register(_c, "CandidateDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_candidate_Dashboard_page_tsx_cb1da90d._.js.map