
import {
  hasPrivacyConsent,
  subscribeToPrivacyPreferences,
} from "./privacyConsent";

const enableAnalytics = () => {
  // Connect our actual Google Analytics
  // initialization here.

  console.log("Analytics enabled");
};

const disableAnalytics = () => {
  // Connect our actual Google Analytics
  // tracking disable logic here.

  console.log("Analytics disabled");
};

export const initializeAnalyticsConsent = () => {
  let previousAnalyticsState = null;

  const applyAnalyticsConsent = (allowed) => {
    if (previousAnalyticsState === allowed) {
      return;
    }

    previousAnalyticsState = allowed;

    if (allowed) {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
  };

  // Apply the previously saved preference.
  applyAnalyticsConsent(
    hasPrivacyConsent("analytics")
  );

  // Listen for changes from the banner,
  // dashboard and other browser tabs.
  return subscribeToPrivacyPreferences(
    (preferences) => {
      applyAnalyticsConsent(
        preferences?.analytics === true
      );
    }
  );
};
