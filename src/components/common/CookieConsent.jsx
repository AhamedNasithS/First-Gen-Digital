
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    ShieldCheck,
    Settings2,
    ChevronDown,
    Lock,
    Info,
} from "lucide-react";

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "framer-motion";

import {
    defaultPreferences,
    getPrivacyPreferences,
    savePrivacyPreferences,
    OPEN_PREFERENCES_EVENT,
    CONSENT_CHANGE_EVENT,
    CONSENT_STORAGE_KEY,
} from "../../utils/privacyConsent";

const cookieCategories = [
    {
        id: "essential",
        title: "Essential Technologies",
        description:
            "Required for necessary website functionality and privacy preferences.",
        required: true,
    },
    {
        id: "analytics",
        title: "Analytics Technologies",
        description:
            "Help us understand website usage and improve the browsing experience.",
        required: false,
    },
    {
        id: "marketing",
        title: "Marketing Technologies",
        description:
            "Support optional advertising and conversion measurement activities.",
        required: false,
    },
];

const CookieConsent = () => {
    const [visible, setVisible] = useState(false);
    const [expanded, setExpanded] = useState(false);

    const [preferences, setPreferences] =
        useState(defaultPreferences);

    const [storageWarning, setStorageWarning] =
        useState(false);

    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const saved = getPrivacyPreferences();

        if (!saved) {
            setVisible(true);
        } else {
            setPreferences(saved);
        }

        const handleOpen = () => {
            setPreferences(
                getPrivacyPreferences() ||
                defaultPreferences
            );

            setExpanded(true);
            setVisible(true);
        };

        const handleStorage = (event) => {
            if (event.key !== CONSENT_STORAGE_KEY) return;

            const nextPreferences =
                getPrivacyPreferences();

            setPreferences(
                nextPreferences || defaultPreferences
            );

            setVisible(!nextPreferences);
        };

        const handleConsentChange = () => {
            const saved = getPrivacyPreferences();

            setPreferences(saved || defaultPreferences);
            setExpanded(false);
            setVisible(!saved);
        };

        window.addEventListener(
            OPEN_PREFERENCES_EVENT,
            handleOpen
        );

        window.addEventListener(
            CONSENT_CHANGE_EVENT,
            handleConsentChange
        );

        window.addEventListener(
            "storage",
            handleStorage
        );

        return () => {
            window.removeEventListener(
                OPEN_PREFERENCES_EVENT,
                handleOpen
            );

            window.removeEventListener(
                CONSENT_CHANGE_EVENT,
                handleConsentChange
            );

            window.removeEventListener(
                "storage",
                handleStorage
            );
        };
    }, []);

    const updateCategory = (id, checked) => {
        if (id === "essential") return;

        setPreferences((previous) => ({
            ...previous,
            [id]: checked,
        }));
    };

    const commitPreferences = (values) => {
        const result = savePrivacyPreferences(values);

        setPreferences(result.consent);
        setStorageWarning(!result.persisted);
        setExpanded(false);
        setVisible(!result.persisted);
    };

    const acceptAll = () => {
        commitPreferences({
            essential: true,
            analytics: true,
            marketing: true,
        });
    };

    const rejectOptional = () => {
        commitPreferences(defaultPreferences);
    };

    return (
        <AnimatePresence>

            {visible && (
                <motion.aside
                    aria-label="Website privacy preferences"
                    initial={{
                        opacity: 0,
                        y: reducedMotion ? 0 : 25,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: reducedMotion ? 0 : 20,
                    }}
                    transition={{
                        duration: reducedMotion ? 0 : 0.25,
                    }}
                    className="cookie-consent no-print fixed inset-x-3 bottom-[calc(80px+env(safe-area-inset-bottom))] z-[100] mx-auto max-h-[75dvh] max-w-[1050px] overflow-y-auto rounded-xl border border-white/10 bg-[#101828] p-4 text-white shadow-2xl lg:inset-x-6 lg:bottom-5 lg:p-5"
                    data-lenis-prevent
                >

                    <div className="flex flex-col gap-4 xl:flex-row xl:items-center">

                        {/* Banner information */}
                        <div className="flex min-w-0 flex-1 items-start gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0055FF] text-white">

                                <ShieldCheck size={22} />

                            </div>

                            <div className="min-w-0">

                                <h2 className="text-sm font-bold text-white sm:text-base">

                                    Your Privacy & Tracking Preferences

                                </h2>

                                <p className="mt-2 text-xs leading-[1.8] text-slate-300">

                                    We use essential technologies to operate
                                    our website. Optional analytics and
                                    marketing technologies can be managed
                                    according to your preferences.

                                </p>

                                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">

                                    <Link
                                        to="/privacy-policy"
                                        className="text-[11px] font-medium text-blue-300 hover:underline"
                                    >

                                        Privacy Policy

                                    </Link>

                                    <Link
                                        to="/cookie-policy"
                                        className="text-[11px] font-medium text-blue-300 hover:underline"
                                    >

                                        Cookie Policy

                                    </Link>

                                </div>

                            </div>

                        </div>

                        {/* Banner actions */}
                        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">

                            <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls="cookie-preference-panel"
                                onClick={() => setExpanded(!expanded)}
                                className="col-span-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-3 text-xs font-semibold text-white hover:bg-white/15"
                            >

                                <Settings2 size={14} />

                                Manage Preferences

                                <ChevronDown
                                    size={14}
                                    className={`transition-transform ${expanded ? "rotate-180" : ""
                                        }`}
                                />

                            </button>

                            <button
                                type="button"
                                onClick={rejectOptional}
                                className="flex min-h-[44px] items-center justify-center rounded-lg border border-blue-400 bg-transparent px-4 py-3 text-xs font-semibold text-white hover:bg-white/10"
                            >

                                Reject Optional

                            </button>

                            <button
                                type="button"
                                onClick={acceptAll}
                                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#0055FF] px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >

                                Accept All

                            </button>

                        </div>

                    </div>

                    {/* Preference management */}
                    <div id="cookie-preference-panel">

                        <AnimatePresence initial={false}>

                            {expanded && (
                                <motion.div
                                    initial={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    animate={{
                                        height: "auto",
                                        opacity: 1,
                                    }}
                                    exit={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    transition={{
                                        duration: reducedMotion ? 0 : 0.25,
                                    }}
                                    className="overflow-hidden"
                                >

                                    <div className="mt-5 border-t border-white/10 pt-5">

                                        <h3 className="text-sm font-semibold text-white">

                                            Customize Your Preferences

                                        </h3>

                                        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">

                                            {cookieCategories.map((item) => (
                                                <label
                                                    key={item.id}
                                                    className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-3.5"
                                                >

                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            item.required ||
                                                            preferences[item.id] === true
                                                        }
                                                        disabled={item.required}
                                                        onChange={(event) =>
                                                            updateCategory(
                                                                item.id,
                                                                event.target.checked
                                                            )
                                                        }
                                                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0055FF]"
                                                    />

                                                    <div className="min-w-0">

                                                        <div className="flex flex-wrap items-center gap-2">

                                                            <span className="text-xs font-semibold text-white">

                                                                {item.title}

                                                            </span>

                                                            {item.required && (
                                                                <Lock
                                                                    size={12}
                                                                    className="text-slate-400"
                                                                />
                                                            )}

                                                        </div>

                                                        <p className="mt-2 text-[11px] leading-[1.8] text-slate-400">

                                                            {item.description}

                                                        </p>

                                                        {item.required && (
                                                            <span className="mt-2 block text-[10px] font-semibold text-blue-300">

                                                                Always enabled

                                                            </span>
                                                        )}

                                                    </div>

                                                </label>
                                            ))}

                                        </div>

                                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                            <p className="text-[11px] leading-relaxed text-slate-400">

                                                You can change or withdraw optional
                                                preferences at any time.

                                            </p>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    commitPreferences(preferences)
                                                }
                                                className="flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-white px-5 py-3 text-xs font-semibold text-[#101828]"
                                            >

                                                Save My Preferences

                                            </button>

                                        </div>

                                    </div>

                                </motion.div>
                            )}

                        </AnimatePresence>

                    </div>

                    {storageWarning && (
                        <div
                            role="status"
                            className="mt-4 flex items-start gap-2 rounded-lg bg-white/10 p-3"
                        >

                            <Info size={15} className="shrink-0" />

                            <p className="text-xs leading-relaxed text-slate-300">

                                Your browser prevented preferences from
                                being stored. Your selection may not
                                be remembered after refreshing.

                            </p>

                        </div>
                    )}

                </motion.aside>
            )}

        </AnimatePresence>
    );
};

export default CookieConsent;