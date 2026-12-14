
export const CONSENT_STORAGE_KEY =
  "fgd_privacy_preferences";

export const CONSENT_VERSION = "1.0";

export const CONSENT_CHANGE_EVENT =
  "fgd:privacy-consent-changed";

export const OPEN_PREFERENCES_EVENT =
  "fgd:open-privacy-preferences";

export const defaultPreferences = Object.freeze({
  essential: true,
  analytics: false,
  marketing: false,
});

// Session-only fallback when browser storage is unavailable.
let sessionPreferences = null;

const normalizePreferences = (preferences) => {
  if (
    !preferences ||
    preferences.version !== CONSENT_VERSION ||
    typeof preferences.analytics !== "boolean" ||
    typeof preferences.marketing !== "boolean"
  ) {
    return null;
  }

  return {
    essential: true,
    analytics: preferences.analytics,
    marketing: preferences.marketing,
    version: CONSENT_VERSION,
    updatedAt: preferences.updatedAt || null,
  };
};

export const getPrivacyPreferences = () => {
  if (typeof window === "undefined") {
    return null;
  }

  if (sessionPreferences) {
    return sessionPreferences;
  }

  try {
    const stored = window.localStorage.getItem(
      CONSENT_STORAGE_KEY
    );

    if (!stored) return null;

    return normalizePreferences(JSON.parse(stored));
  } catch {
    return null;
  }
};

export const savePrivacyPreferences = (preferences) => {
  const consent = {
    essential: true,
    analytics: preferences.analytics === true,
    marketing: preferences.marketing === true,
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
  };

  let persisted = true;

  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify(consent)
    );

    sessionPreferences = null;
  } catch {
    persisted = false;
    sessionPreferences = consent;
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_CHANGE_EVENT, {
      detail: consent,
    })
  );

  return {
    consent,
    persisted,
  };
};

export const hasPrivacyConsent = (category) => {
  if (category === "essential") {
    return true;
  }

  const preferences = getPrivacyPreferences();

  return preferences?.[category] === true;
};

export const openPrivacyPreferences = () => {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(OPEN_PREFERENCES_EVENT)
  );
};

export const resetPrivacyPreferences = () => {
  sessionPreferences = null;

  try {
    window.localStorage.removeItem(
      CONSENT_STORAGE_KEY
    );
  } catch {
    // Override inaccessible storage for this page session.
    sessionPreferences = {
      ...defaultPreferences,
      version: CONSENT_VERSION,
      updatedAt: null,
    };
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_CHANGE_EVENT, {
      detail: defaultPreferences,
    })
  );

  openPrivacyPreferences();
};

// Subscribe to same-tab and cross-tab preference changes.
export const subscribeToPrivacyPreferences = (
  callback
) => {
  const handleConsentChange = () => {
    callback(getPrivacyPreferences());
  };

  const handleStorageChange = (event) => {
    if (
      event.key !== CONSENT_STORAGE_KEY &&
      event.key !== null
    ) {
      return;
    }

    sessionPreferences = null;

    callback(getPrivacyPreferences());
  };

  window.addEventListener(
    CONSENT_CHANGE_EVENT,
    handleConsentChange
  );

  window.addEventListener(
    "storage",
    handleStorageChange
  );

  return () => {
    window.removeEventListener(
      CONSENT_CHANGE_EVENT,
      handleConsentChange
    );

    window.removeEventListener(
      "storage",
      handleStorageChange
    );
  };
};
