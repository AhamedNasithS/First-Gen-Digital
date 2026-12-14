
import {
  CONSENT_STORAGE_KEY,
} from "../../../utils/privacyConsent";

export const cookieMetadata = {
  version: "1.0",
  effectiveDate: "Pending approval",
  lastUpdated: "Pending approval",
  status: "Draft",
};

export const cookieCategories = [
  {
    id: "essential",
    title: "Essential Technologies",
    shortTitle: "Essential",
    icon: "shield",
    required: true,
    description:
      "Support necessary website functionality and remember your privacy preferences.",
    purposes: [
      "Website functionality",
      "Privacy preference storage",
      "Necessary session management, where used",
    ],
  },
  {
    id: "analytics",
    title: "Analytics Technologies",
    shortTitle: "Analytics",
    icon: "analytics",
    required: false,
    description:
      "Help measure website usage and understand how visitors interact with our digital platforms.",
    purposes: [
      "Website traffic measurement",
      "Page interaction analysis",
      "Website performance insights",
    ],
  },
  {
    id: "marketing",
    title: "Marketing Technologies",
    shortTitle: "Marketing",
    icon: "marketing",
    required: false,
    description:
      "Support optional advertising activities and conversion measurement where configured.",
    purposes: [
      "Campaign performance measurement",
      "Advertising conversion tracking",
      "Relevant advertising activities",
    ],
  },
];

export const cookieInventory = [
  {
    name: CONSENT_STORAGE_KEY,
    provider: "First Gen Digital",
    type: "LocalStorage",
    category: "Essential",
    purpose: "Stores selected privacy preferences.",
    duration: "Until cleared or replaced",
    status: "Implemented in consent utility",
  },
  {
    name: "_ga",
    provider: "Google Analytics",
    type: "Cookie",
    category: "Analytics",
    purpose: "May distinguish website visitors.",
    duration: "Configuration-dependent",
    status: "Verify actual integration",
  },
  {
    name: "_ga_<container-id>",
    provider: "Google Analytics",
    type: "Cookie",
    category: "Analytics",
    purpose: "May maintain analytics session information.",
    duration: "Configuration-dependent",
    status: "Verify actual integration",
  },
  {
    name: "_gcl_au",
    provider: "Google advertising technologies",
    type: "Cookie",
    category: "Marketing",
    purpose: "May support advertising conversion measurement.",
    duration: "Configuration-dependent",
    status: "Potential technology — not confirmed",
  },
  {
    name: "_fbp",
    provider: "Meta",
    type: "Cookie",
    category: "Marketing",
    purpose: "May support advertising and event measurement.",
    duration: "Configuration-dependent",
    status: "Potential technology — not confirmed",
  },
];

export const cookieSections = [
  {
    id: "cookie-introduction",
    category: "Policy Framework",
    title: "Introduction & Scope",
    paragraphs: [
      "This Cookie Policy describes the cookies, browser storage mechanisms and related technologies that may be used on the First Gen Digital website.",

      "The policy explains the purposes of these technologies and how visitors can manage optional tracking preferences.",

      "This policy should be read alongside our Privacy Policy.",
    ],
  },
  {
    id: "what-are-cookies",
    category: "Technology Overview",
    title: "What Are Cookies & Browser Storage?",
    paragraphs: [
      "Cookies are small pieces of information stored by a website or related service through your browser.",

      "Websites may also use localStorage, sessionStorage and other technologies to remember preferences or support application functionality.",

      "Cookies may be session-based or persistent, depending on their purpose and configuration. LocalStorage does not automatically expire in the same way as an expiring cookie.",
    ],
    note: {
      title: "Browser Storage",
      text: "Our privacy preference manager uses localStorage to remember your consent choices. This is browser storage, rather than a conventional HTTP cookie.",
    },
  },
  {
    id: "cookie-categories",
    category: "Technology Classification",
    title: "Categories of Cookies & Technologies",
    paragraphs: [
      "Website technologies are grouped according to their intended functionality and purpose.",

      "Essential technologies support necessary website operations. Optional analytics and marketing technologies should respect the relevant visitor preferences.",
    ],
    categories: true,
  },
  {
    id: "cookie-inventory",
    category: "Storage Transparency",
    title: "Cookie & Storage Inventory",
    paragraphs: [
      "The following inventory identifies the privacy preference record implemented in our website code and examples of optional tracking technologies that may be relevant to our configured integrations.",

      "The final inventory must reflect the technologies actually operating on the production website.",
    ],
    inventory: true,
  },
  {
    id: "third-party-technologies",
    category: "External Providers",
    title: "Third-Party Cookies & Tracking Technologies",
    paragraphs: [
      "Some website functionality may rely on external providers, including analytics services, advertising platforms, payment interfaces and embedded content.",

      "The information collected by third-party technologies depends on the provider, integration configuration and applicable visitor preferences.",

      "External websites opened through links, including WhatsApp and payment services, may operate according to their own privacy and cookie policies.",
    ],
    points: [
      "Website analytics services, where configured.",
      "Advertising and conversion measurement, where configured.",
      "External payment and communication interfaces.",
      "Embedded third-party content and services.",
    ],
  },
  {
    id: "cookie-consent",
    category: "Privacy Preferences",
    title: "Consent & Preference Management",
    paragraphs: [
      "Our cookie preference interface allows visitors to accept optional technologies, reject optional technologies or configure individual preference categories.",

      "Essential functionality remains available independently of optional analytics and marketing preferences.",

      "Optional tracking integrations must be configured to respect the saved preferences before collecting information.",
    ],
    note: {
      title: "Default Preferences",
      text: "Analytics and marketing preferences are disabled by default in our consent manager until the visitor chooses otherwise.",
    },
    preferenceAction: true,
  },
  {
    id: "consent-withdrawal",
    category: "Preference Controls",
    title: "Changing or Withdrawing Consent",
    paragraphs: [
      "Visitors can update their optional privacy preferences through this Cookie Policy page or the Cookie Preferences link in our website footer.",

      "Withdrawal changes the saved preference and should stop future optional processing through appropriately configured integrations.",

      "Changing a preference does not automatically delete information previously collected by external providers. Existing cookies may also require separate removal.",
    ],
    preferenceAction: true,
  },
  {
    id: "browser-controls",
    category: "Browser Management",
    title: "Managing Cookies Through Your Browser",
    paragraphs: [
      "Most modern browsers allow users to review, block or remove cookies and website storage.",

      "Visitors can also configure privacy restrictions or clear previously stored website information using their browser settings.",

      "Blocking essential technologies or clearing website storage may affect functionality and cause privacy preferences to be requested again.",
    ],
    points: [
      "Google Chrome: Settings → Privacy and security.",
      "Microsoft Edge: Settings → Cookies and site permissions or privacy settings.",
      "Mozilla Firefox: Settings → Privacy & Security.",
      "Safari: Settings → Privacy.",
    ],
  },
  {
    id: "cookie-retention",
    category: "Storage Lifecycle",
    title: "Cookie Duration & Retention",
    paragraphs: [
      "The duration of individual cookies depends on their purpose, provider and technical configuration.",

      "Our local privacy preference record remains stored until replaced, cleared by the browser or removed by the user.",

      "A change to the consent configuration version may require visitors to confirm their preferences again.",
    ],
  },
  {
    id: "cookie-policy-updates",
    category: "Document Governance",
    title: "Changes to This Cookie Policy",
    paragraphs: [
      "This policy may be updated when website technologies, external providers, privacy settings or applicable requirements change.",

      "Document version and update information will be revised when an updated policy is approved.",
    ],
  },
  {
    id: "cookie-contact",
    category: "Privacy Enquiries",
    title: "Contact & Privacy Clarification",
    paragraphs: [
      "For enquiries regarding cookies, optional tracking technologies, privacy preferences or website information handling, please contact First Gen Digital through our official business channels.",
    ],
    contact: true,
  },
];

export const cookieFAQs = [
  {
    question: "What are cookies?",
    answer:
      "Cookies are small pieces of information stored through your browser. They may support website functionality, preferences, analytics or advertising.",
  },
  {
    question: "Are all cookies compulsory?",
    answer:
      "No. Essential technologies support necessary functionality, while optional analytics and marketing preferences can be managed separately.",
  },
  {
    question: "Can I reject analytics and marketing cookies?",
    answer:
      "Yes. Select Reject Optional or disable the relevant categories in our preference manager. Optional tracking integrations must be configured to respect this choice.",
  },
  {
    question: "Can I change my preferences later?",
    answer:
      "Yes. Use the preference manager on this page or the Cookie Preferences button in our website footer.",
  },
  {
    question: "Will my preferences be remembered?",
    answer:
      "Our preference manager uses browser localStorage. Preferences can be retained unless browser storage is cleared, unavailable or replaced.",
  },
  {
    question: "Does rejecting cookies delete existing cookies?",
    answer:
      "Not necessarily. Rejecting optional technologies changes your consent preference. Existing browser cookies may require separate deletion.",
  },
  {
    question: "Does First Gen Digital use Google Analytics?",
    answer:
      "Google Analytics may be used where configured. The final production cookie inventory will identify the actual analytics technologies in use.",
  },
  {
    question: "What happens if I clear my browser storage?",
    answer:
      "Your stored privacy preferences may be removed, and the website may request your preferences again.",
  },
];