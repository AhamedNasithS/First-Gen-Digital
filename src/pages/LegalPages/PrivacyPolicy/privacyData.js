
export const privacyMetadata = {
  effectiveDate: "Pending approval",
  lastUpdated: "Pending approval",
  version: "1.0",
  jurisdiction: "India",
  status: "Draft",
};

export const policyLinks = [
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
    description:
      "Understand how personal information is collected and used.",
  },
  {
    title: "Terms of Service",
    path: "/terms-and-conditions",
    description:
      "Commercial conditions, project responsibilities and service terms.",
  },
  {
    title: "Cancellation & Refund",
    path: "/refund-policy",
    description:
      "Cancellation procedures and refund assessment.",
  },
  {
    title: "Service Delivery Policy",
    path: "/service-delivery-policy",
    description:
      "Development milestones and delivery arrangements.",
  },
  {
    title: "Cookie Policy",
    path: "/cookie-policy",
    description:
      "Website cookies, analytics and tracking preferences.",
  },
];

export const privacySections = [
  {
    id: "introduction",
    category: "Corporate Identity",
    title: "Introduction & Scope",
    shortTitle: "Introduction & Scope",
    paragraphs: [
      "First Gen Digital provides website development, custom web applications, business automation, digital marketing and related technology services.",

      "This Privacy Policy describes how personal information may be collected, processed, retained and protected when individuals visit our website, submit enquiries or engage our services.",

      "This policy applies to our business website and related communication channels. Client-specific applications may have separate privacy policies.",
    ],
    note: {
      title: "Business Identity",
      text: "First Gen Digital — Website development and digital technology services, India.",
    },
  },
  {
    id: "information-collected",
    category: "Data Classification",
    title: "Information We Collect",
    shortTitle: "Information We Collect",
    paragraphs: [
      "The information collected depends on the nature of your interaction with our website and services.",
    ],
    points: [
      {
        title: "Direct Personal Identification",
        text: "Name, email address, telephone number, company name and contact information voluntarily provided through enquiries.",
      },
      {
        title: "Project Engineering Information",
        text: "Project requirements, business objectives, technical specifications, website addresses and relevant communication records.",
      },
      {
        title: "Technical Identifiers",
        text: "Device information, browser type, website usage information and diagnostic records where collected by configured services.",
      },
    ],
    note: {
      title: "Sensitive Information",
      text: "Please do not submit passwords, payment card details, API secrets or confidential credentials through general enquiry forms.",
      warning: true,
    },
  },
  {
    id: "collection-methods",
    category: "Collection Channels",
    title: "How Information Is Collected",
    shortTitle: "Collection Methods",
    paragraphs: [
      "Information may be collected through direct interactions and configured website technologies.",
    ],
    cards: [
      {
        icon: "mail",
        title: "Direct Interaction",
        description:
          "Contact forms, project enquiries, business emails, telephone discussions and WhatsApp communication.",
      },
      {
        icon: "activity",
        title: "Automated Website Tools",
        description:
          "Website diagnostics and optional analytics technologies, subject to configuration and applicable preferences.",
      },
    ],
  },
  {
    id: "processing-purpose",
    category: "Processing Purpose",
    title: "Purpose of Processing & Use",
    shortTitle: "Purpose of Use",
    paragraphs: [
      "Personal information may be used for legitimate business activities connected with the services requested.",
    ],
    bullets: [
      "Responding to enquiries and consultation requests.",
      "Preparing quotations and project proposals.",
      "Delivering agreed website and software development services.",
      "Managing business communication and technical support.",
      "Processing invoices and maintaining relevant financial records.",
      "Improving website usability and performance.",
      "Meeting applicable legal and contractual obligations.",
    ],
  },
  {
    id: "payment-protection",
    category: "Financial Information",
    title: "Payment & Financial Data Protection",
    shortTitle: "Payment Security",
    paragraphs: [
      "Where online payments are offered, payments may be processed through external payment service providers.",

      "Payment-related information may include transaction references, payment status, billing details and invoice records.",
    ],
    note: {
      icon: "shield",
      title: "Payment Information",
      text: "Customers should enter payment credentials only through the authorized payment interface. Payment card details must not be shared through email, WhatsApp or general enquiry forms.",
    },
    tags: [
      "Authorized payment interfaces",
      "Transaction references",
      "Billing records",
    ],
  },
  {
    id: "sub-processors",
    category: "External Infrastructure",
    title: "Authorized Sub-Processors & Infrastructure",
    shortTitle: "Third-Party Providers",
    paragraphs: [
      "Our website and business operations may rely on external service providers. Information shared with these providers depends on the relevant service and its configuration.",
    ],
    table: {
      columns: [
        "Service Category",
        "Purpose",
        "Provider Information",
      ],
      rows: [
        [
          "Website Hosting",
          "Application deployment and availability",
          "Confirm configured provider",
        ],
        [
          "Database Services",
          "Storage of authorized business information",
          "Confirm configured provider",
        ],
        [
          "Payment Processing",
          "Processing supported customer payments",
          "Confirm active payment gateway",
        ],
        [
          "Website Analytics",
          "Website usage measurement",
          "Subject to analytics configuration",
        ],
        [
          "Business Communication",
          "Email and messaging communication",
          "Confirm configured services",
        ],
        [
          "External APIs",
          "Agreed application functionality",
          "Project-specific providers",
        ],
      ],
    },
  },
  {
    id: "information-sharing",
    category: "Information Disclosure",
    title: "Information Sharing & Commercial Confidentiality",
    shortTitle: "Information Sharing",
    paragraphs: [
      "Personal information may be shared with authorized service providers when necessary to deliver agreed services, operate our website or manage business communication.",

      "Information may also be disclosed when required by applicable law or a valid legal process.",

      "Project-specific confidentiality obligations and non-disclosure arrangements will be governed by the relevant written agreement.",
    ],
  },
  {
    id: "data-retention",
    category: "Data Lifecycle",
    title: "Information Retention Standards",
    shortTitle: "Data Retention",
    paragraphs: [
      "Information should be retained only for as long as reasonably necessary for the relevant business purpose, contractual requirements and applicable legal obligations.",

      "Retention periods may vary according to the category of information and the nature of the engagement.",
    ],
    metrics: [
      {
        value: "Purpose-based",
        label: "Business enquiries",
      },
      {
        value: "As required by law",
        label: "Financial records",
      },
      {
        value: "Contract-based",
        label: "Project information",
      },
    ],
  },
  {
    id: "security-safeguards",
    category: "Security Practices",
    title: "Technical & Operational Safeguards",
    shortTitle: "Security Safeguards",
    paragraphs: [
      "Appropriate technical and organizational safeguards should be applied according to the nature of the information, the application environment and relevant risks.",

      "No online service can guarantee absolute protection against every security incident.",
    ],
    cards: [
      {
        icon: "lock",
        title: "Secure Communication",
        description:
          "Use supported secure communication and data transfer mechanisms.",
      },
      {
        icon: "key",
        title: "Access Management",
        description:
          "Restrict access to business and project information according to authorized operational requirements.",
      },
    ],
  },
  {
    id: "communication-preferences",
    category: "Direct Communication",
    title: "Customer Communication Preferences",
    shortTitle: "Communication Preferences",
    paragraphs: [
      "We may contact customers regarding their enquiries, ongoing projects, service agreements or technical support requirements.",
    ],
    points: [
      {
        title: "Transactional Communication",
        text: "Project updates, quotations, invoices, support information and other service-related communication.",
      },
      {
        title: "Marketing Communication",
        text: "Optional promotional communication where an appropriate permission or other applicable lawful basis exists. Customers may request to stop receiving promotional messages.",
      },
    ],
  },
  {
    id: "privacy-rights",
    category: "Individual Privacy Rights",
    title: "Statutory Privacy Rights",
    shortTitle: "Privacy Rights",
    paragraphs: [
      "Individuals may exercise privacy rights available under applicable law, including the Digital Personal Data Protection Act, 2023, as its relevant provisions come into force.",
    ],
    rights: [
      {
        title: "Access to Information",
        description:
          "Request information about applicable personal data processing.",
      },
      {
        title: "Correction & Erasure",
        description:
          "Request correction or deletion of personal information where applicable.",
      },
      {
        title: "Consent Withdrawal",
        description:
          "Withdraw consent for processing that relies on consent, subject to applicable requirements.",
      },
      {
        title: "Grievance Redressal",
        description:
          "Raise concerns regarding personal information through our business contact channels.",
      },
    ],
  },
  {
    id: "cookies-analytics",
    category: "Website Technologies",
    title: "Cookies & Analytics Reference",
    shortTitle: "Cookies & Analytics",
    paragraphs: [
      "Our website may use essential storage technologies to support necessary website functionality and remember user preferences.",

      "Optional analytics and marketing technologies should be activated only according to the user's selected preferences and applicable requirements.",
    ],
    link: {
      label: "Read our Cookie Policy",
      path: "/cookie-policy",
    },
    cookiePreferences: true,
  },
  {
    id: "policy-changes",
    category: "Document Governance",
    title: "Changes to This Policy",
    shortTitle: "Policy Updates",
    paragraphs: [
      "This Privacy Policy may be updated when our services, technical infrastructure, information handling practices or legal requirements change.",

      "Updated policies will include revised document information. Additional notice or consent will be obtained where required.",
    ],
  },
  {
    id: "contact-grievance",
    category: "Privacy Enquiries",
    title: "Contact Information & Grievance Requests",
    shortTitle: "Contact & Grievance",
    paragraphs: [
      "For privacy-related enquiries, requests concerning personal information or concerns about our information handling practices, please contact First Gen Digital through the channels below.",
    ],
    contact: true,
  },
];