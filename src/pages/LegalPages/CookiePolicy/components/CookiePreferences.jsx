
import React, { useEffect, useState } from "react";

import {
  ShieldCheck,
  BarChart3,
  Megaphone,
  Lock,
  CheckCircle2,
  Info,
  Settings2,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import Reveal from "../../../../components/common/Reveal";

import { cookieCategories } from "../cookieData";

import {
  defaultPreferences,
  getPrivacyPreferences,
  savePrivacyPreferences,
  subscribeToPrivacyPreferences,
} from "../../../../utils/privacyConsent";

const icons = {
  shield: ShieldCheck,
  analytics: BarChart3,
  marketing: Megaphone,
};

const PreferenceToggle = ({
  checked,
  disabled,
  onChange,
  label,
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 ${
        checked
          ? "bg-[#0055FF]"
          : "bg-slate-600"
      } ${
        disabled
          ? "cursor-not-allowed"
          : "cursor-pointer"
      }`}
    >

      <motion.span
        initial={false}
        animate={{
          x: checked ? 20 : 0,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 500,
                damping: 30,
              }
        }
        className="block h-5 w-5 rounded-full bg-white shadow-sm"
      />

    </button>
  );
};

const CookiePreferences = () => {
  const [savedPreferences, setSavedPreferences] =
    useState(() => getPrivacyPreferences());

  const [draft, setDraft] = useState(() =>
    getPrivacyPreferences() || defaultPreferences
  );

  const [feedback, setFeedback] = useState(null);

  const hasChanges =
    !savedPreferences ||
    draft.analytics !== savedPreferences.analytics ||
    draft.marketing !== savedPreferences.marketing;

  // Synchronize with global banner and other browser tabs.
  useEffect(() => {
    return subscribeToPrivacyPreferences((next) => {
      setSavedPreferences(next);
      setDraft(next || defaultPreferences);
      setFeedback(null);
    });
  }, []);

  const updateCategory = (id, checked) => {
    if (id === "essential") return;

    setDraft((previous) => ({
      ...previous,
      [id]: checked,
    }));

    setFeedback(null);
  };

  const savePreferences = (values) => {
    const result = savePrivacyPreferences(values);

    setSavedPreferences(result.consent);
    setDraft(result.consent);

    setFeedback({
      type: result.persisted ? "success" : "warning",
      message: result.persisted
        ? "Your privacy preferences have been saved successfully."
        : "Your preferences apply to this page session, but your browser prevented persistent storage.",
    });
  };

  const acceptAll = () => {
    savePreferences({
      essential: true,
      analytics: true,
      marketing: true,
    });
  };

  const rejectOptional = () => {
    savePreferences({
      ...defaultPreferences,
    });
  };

  const formattedDate = savedPreferences?.updatedAt
    ? new Date(savedPreferences.updatedAt).toLocaleString(
        "en-IN"
      )
    : null;

  return (
    <section
      id="cookie-preferences"
      data-cookie-section
      className="no-print scroll-mt-28 bg-[#F0F2F5] py-6 lg:bg-[#0D1422] lg:py-20 lg:mb-10"
    >

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-8 lg:rounded-none lg:p-0">

          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          {/* Heading */}
          <Reveal className="mb-7 max-w-3xl sm:mb-10">

            <span className="inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-300">
              <Settings2 size={14} />
              Privacy Control Center
            </span>

            <h2
              id="cookie-preferences-heading"
              className="mt-4 text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]"
            >
              Manage your cookie preferences.
            </h2>

            <p className="mt-4 text-sm leading-[1.85] text-slate-400 sm:text-base">
              Choose your optional tracking preferences.
              You can review, change or withdraw your
              choices whenever required.
            </p>

          </Reveal>

          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">

            {/* Left: preference controls */}
            <div className="min-w-0">

              <div className="space-y-3">

                {cookieCategories.map((category) => {
                  const Icon = icons[category.icon];

                  const enabled =
                    category.required ||
                    draft[category.id] === true;

                  return (
                    <article
                      key={category.id}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-6"
                    >

                      <div className="flex min-w-0 items-start gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300 sm:h-12 sm:w-12">
                          <Icon size={23} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">

                          <h3 className="text-sm font-bold leading-snug text-white sm:text-base">
                            {category.title}
                          </h3>

                          <div className="mt-1.5 flex items-center gap-1.5">

                            {category.required && (
                              <Lock
                                size={11}
                                className="text-blue-300"
                              />
                            )}

                            <span
                              className={`text-[11px] font-medium ${
                                enabled
                                  ? "text-blue-300"
                                  : "text-slate-400"
                              }`}
                            >
                              {category.required
                                ? "Always enabled"
                                : enabled
                                ? "Allowed"
                                : "Disabled"}
                            </span>

                          </div>

                        </div>

                        <PreferenceToggle
                          checked={enabled}
                          disabled={category.required}
                          label={category.title}
                          onChange={(checked) =>
                            updateCategory(
                              category.id,
                              checked
                            )
                          }
                        />

                      </div>

                      <p className="mt-4 text-xs leading-[1.85] text-slate-400 sm:text-sm">
                        {category.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">

                        {category.purposes.map((purpose) => (
                          <span
                            key={purpose}
                            className="rounded-md bg-white/5 px-2.5 py-1.5 text-[10px] leading-relaxed text-slate-300"
                          >
                            {purpose}
                          </span>
                        ))}

                      </div>

                    </article>
                  );
                })}

              </div>

              {/* Preference actions */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">

                <button
                  type="button"
                  onClick={rejectOptional}
                  className="flex min-h-[46px] items-center justify-center rounded-lg border border-blue-400/60 bg-transparent px-3 py-3 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Reject Optional
                </button>

                <button
                  type="button"
                  onClick={() =>
                    savePreferences(draft)
                  }
                  disabled={!hasChanges}
                  className="flex min-h-[46px] items-center justify-center rounded-lg bg-white px-3 py-3 text-xs font-semibold text-[#101828] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Save Preferences
                </button>

                <button
                  type="button"
                  onClick={acceptAll}
                  className="flex min-h-[46px] items-center justify-center rounded-lg bg-[#0055FF] px-3 py-3 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Accept All
                </button>

              </div>

              {/* Save feedback */}
              {feedback && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg bg-white/5 p-4"
                >

                  {feedback.type === "success" ? (
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-emerald-400"
                    />
                  ) : (
                    <Info
                      size={18}
                      className="shrink-0 text-amber-300"
                    />
                  )}

                  <p className="text-xs leading-relaxed text-slate-300">
                    {feedback.message}
                  </p>

                </div>
              )}

              {!feedback && hasChanges && savedPreferences && (
                <p
                  role="status"
                  className="mt-3 text-xs text-blue-300"
                >
                  You have unsaved preference changes.
                </p>
              )}

            </div>

            {/* Right: saved preference summary */}
            <aside className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    Saved Privacy Preferences
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Current consent configuration
                  </p>
                </div>

              </div>

              <div className="mt-5 divide-y divide-white/10">

                {cookieCategories.map((category) => {
                  const allowed =
                    category.required ||
                    savedPreferences?.[category.id] === true;

                  return (
                    <div
                      key={category.id}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >

                      <span className="text-xs text-slate-300">
                        {category.shortTitle}
                      </span>

                      <span
                        className={`text-xs font-semibold ${
                          allowed
                            ? "text-emerald-400"
                            : "text-slate-400"
                        }`}
                      >
                        {allowed ? "Allowed" : "Disabled"}
                      </span>

                    </div>
                  );
                })}

              </div>

              <div className="mt-4 rounded-lg bg-[#0D1422] p-4">

                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Consent Status
                </p>

                <p className="mt-2 text-xs font-semibold text-blue-300">
                  {savedPreferences
                    ? "Preferences configured"
                    : "No saved selection"}
                </p>

                {formattedDate && (
                  <p className="mt-2 break-words text-[11px] leading-relaxed text-slate-400">
                    Last updated: {formattedDate}
                  </p>
                )}

              </div>

              <div className="mt-4 flex items-start gap-2.5">

                <Info
                  size={16}
                  className="mt-0.5 shrink-0 text-blue-300"
                />

                <p className="text-[11px] leading-[1.85] text-slate-400">
                  Saved preferences control appropriately
                  connected integrations. Existing external
                  cookies may require separate removal
                  through your browser settings.
                </p>

              </div>

            </aside>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CookiePreferences;