
export const termsMetadata = {
  version: "1.0",
  effectiveDate: "Pending approval",
  lastUpdated: "Pending approval",
  status: "Draft",
};

export const policyNavigation = [
  {
    label: "Terms & Conditions",
    route: "/terms-and-conditions",
  },
  {
    label: "Cancellation & Refund Policy",
    route: "/refund-policy",
  },
  {
    label: "Service Delivery Matrix",
    section: "service-delivery",
  },
];

export const termsSections = [
  {
    id: "scope-of-engagement",
    category: "Engagement Framework",
    shortTitle: "Scope & Acceptance",
    title: "Scope of Engagement & Mutual Acceptance",
    paragraphs: [
      "These Terms and Conditions describe the general commercial framework governing digital development and technology services provided by First Gen Digital to its clients.",

      "Our services may include website development, e-commerce development, custom web applications, business automation, digital marketing and ongoing technical maintenance.",

      "Each engagement is subject to an agreed quotation, proposal or Statement of Work (SOW), specifying the project requirements, deliverables, commercial terms and responsibilities of both parties.",
    ],
    note: {
      title: "Contractual Basis",
      text: "The approved project proposal defines the specific commercial and technical obligations of each engagement, subject to applicable law.",
    },
  },

  {
    id: "service-enquiries",
    category: "Commercial Initiation",
    shortTitle: "Service Enquiries & Proposals",
    title: "Service Enquiries, Quotations & Scope Baseline",
    paragraphs: [
      "All website package prices, project estimates and quotations are indicative until the project requirements have been reviewed and a final proposal has been accepted.",

      "Unless otherwise stated in the quotation, the proposed commercial validity period is 14 calendar days from the date of issue.",
    ],
    points: [
      "Project development begins after scope approval and confirmation of the agreed initial payment.",

      "Additional requirements outside the approved scope may require a revised quotation.",

      "Estimated timelines depend on the availability of required content, access, approvals and technical resources.",
    ],
  },

  {
    id: "payment-framework",
    category: "Financial Governance",
    shortTitle: "Milestones & Payment Schedule",
    title: "Milestones & Project Payment Framework",
    paragraphs: [
      "To provide commercial transparency, project payments are structured according to the approved development scope and agreed delivery milestones.",

      "The following payment models are indicative and may be adjusted through a mutually accepted commercial proposal.",
    ],
    table: {
      title: "Capital Allocation Matrix",

      columns: [
        "Engagement Category",
        "Payment Structure",
        "Trigger Conditions",
        "Deliverables",
      ],

      rows: [
        [
          "Standard Website Development",
          "50% advance / 50% final",
          "Project confirmation and final approval",
          "Agreed website development and handover",
        ],

        [
          "Custom Web Applications & E-Commerce",
          "40% advance / 30% milestone / 30% final",
          "Project initiation, agreed development milestone and final acceptance",
          "Agreed application functionality and delivery",
        ],

        [
          "Maintenance & Support",
          "Monthly or annual billing",
          "Start of agreed service period",
          "Defined maintenance and support coverage",
        ],

        [
          "Digital Marketing Services",
          "Agreed recurring or project-based fee",
          "Agreed campaign or service period",
          "Defined marketing activities and reporting",
        ],
      ],
    },
    note: {
      title: "Additional Charges",
      text: "Third-party subscriptions, hosting, domain renewals, advertising budgets and applicable taxes are separate unless expressly included in the commercial proposal.",
    },
  },

  {
    id: "scope-modifications",
    category: "Scope & Cost Management",
    shortTitle: "Scope Changes & Amendments",
    title: "Scope Modifications & Change Order Requests (COR)",
    paragraphs: [
      "Any modification, addition or extension beyond the approved project scope is treated as a change request.",

      "First Gen Digital will review the requested change and communicate any additional development cost, technical impact or revised delivery schedule before implementation.",

      "Additional work will proceed only after the revised scope and commercial terms have been approved.",
    ],
    changeRequest: {
      price: "₹2,500",
      unit: "Proposed engineering hourly rate",
      description:
        "The actual rate or fixed quotation depends on the nature and complexity of the requested work.",
      timeline:
        "Delivery impact assessed individually",
    },
  },

  {
    id: "intellectual-property",
    category: "Asset Ownership",
    shortTitle: "Intellectual Property & Ownership",
    title: "Intellectual Property & Code Ownership Transfer",
    paragraphs: [
      "Ownership of project-specific deliverables will be transferred or licensed according to the written project agreement after settlement of the applicable project fees.",

      "Pre-existing software, reusable components, internal development tools, frameworks, libraries and third-party assets remain subject to their original ownership and licensing terms.",

      "Clients are responsible for ensuring that materials supplied for their project, including images, text, trademarks and other assets, may lawfully be used.",

      "Any source code handover, repository access and intellectual property assignment requirements must be expressly defined in the project agreement.",
    ],
  },

  {
    id: "service-delivery",
    category: "Service Delivery & Lifecycle",
    shortTitle: "Service Delivery & Timelines",
    title: "Service Delivery Timelines & Lifecycle Matrix",
    paragraphs: [
      "First Gen Digital follows a structured development process based on the approved project scope.",

      "The following durations are indicative planning estimates. Final delivery schedules depend on project complexity, required integrations, client approvals and availability of materials.",
    ],
    table: {
      title: "Service Delivery Matrix",

      columns: [
        "Project Category",
        "Estimated Timeline",
        "Review Process",
        "Delivery Scope",
      ],

      rows: [
        [
          "Landing Page",
          "5–7 working days",
          "Agreed review stages",
          "Responsive single-page website",
        ],

        [
          "Professional Website",
          "10–15 working days",
          "Agreed design and development reviews",
          "Professional multi-page website",
        ],

        [
          "Corporate Website",
          "15–25 working days",
          "Multiple review stages",
          "Extended corporate website",
        ],

        [
          "E-Commerce Platform",
          "Based on approved scope",
          "Development and integration reviews",
          "Agreed store and administration features",
        ],

        [
          "Custom Web Application",
          "Defined in project proposal",
          "Milestone-based reviews",
          "Agreed application functionality",
        ],
      ],
    },
    workflow: [
      {
        title: "Scope Finalization",
        description: "Confirm requirements and deliverables.",
      },
      {
        title: "Design & Development",
        description: "Implement the approved solution.",
      },
      {
        title: "Review & Testing",
        description: "Validate agreed functionality.",
      },
      {
        title: "Final Delivery",
        description: "Complete approved deployment and handover.",
      },
    ],
  },

  {
    id: "cancellation-refund",
    category: "Cancellation & Refund Policy",
    shortTitle: "Cancellation & Refund Policy",
    title: "Cancellation & Refund Policy Matrix",
    paragraphs: [
      "Cancellation requests must be communicated in writing through the official business contact channels.",

      "Refund eligibility depends on the approved agreement, completed work, incurred project expenses and applicable legal rights.",
    ],
    table: {
      title: "Refund Eligibility Matrix",

      columns: [
        "Service Type",
        "Cancellation Stage",
        "Refund Assessment",
      ],

      rows: [
        [
          "Website Development",
          "Before development begins",
          "Review of advance payment and any agreed costs already incurred",
        ],

        [
          "Website Development",
          "During development",
          "Assessment of completed work and remaining unearned payments",
        ],

        [
          "Approved Deliverables",
          "After approval or delivery",
          "Subject to agreed terms and applicable legal rights",
        ],

        [
          "Monthly Maintenance",
          "During an active billing period",
          "Assessment according to the maintenance agreement and services delivered",
        ],

        [
          "Third-Party Services",
          "After external purchase",
          "Subject to provider refund policies and applicable law",
        ],
      ],
    },
    note: {
      title: "Refund Assessment",
      text: "Refund decisions will consider the work performed, payments received and applicable legal obligations. Nothing in these terms excludes statutory consumer rights.",
    },
  },

  {
    id: "client-responsibilities",
    category: "Client Responsibilities",
    shortTitle: "Client Review & Feedback",
    title: "Client Review Responsibilities & Feedback",
    paragraphs: [
      "Clients are responsible for providing accurate project requirements, approved content, relevant access and timely feedback throughout the engagement.",

      "The proposed review window is 3–5 working days unless a different period is agreed in the project proposal.",

      "Delays in receiving content, feedback or required access may affect the development schedule. Revised delivery arrangements will be communicated where necessary.",
    ],
    points: [
      "Provide accurate and approved business information.",
      "Provide authorized access to required systems.",
      "Review submitted deliverables within the agreed period.",
      "Communicate requested changes clearly.",
      "Avoid sharing sensitive credentials through unsecured channels.",
    ],
  },

  {
    id: "third-party-services",
    category: "External Dependencies",
    shortTitle: "Third-Party Costs & Infrastructure",
    title: "Third-Party Subscriptions, Cloud Hosting & External APIs",
    paragraphs: [
      "Digital solutions may depend on external hosting providers, domain registrars, payment gateways, messaging platforms, analytics services and third-party APIs.",

      "External subscription fees, usage charges, transaction fees and renewal costs are separate unless specifically included in the project proposal.",

      "Third-party platform availability, pricing and service policies remain subject to the respective provider's terms.",

      "Any additional development required because of external platform changes will be assessed according to the agreed maintenance coverage or a separate quotation.",
    ],
  },

  {
    id: "termination-jurisdiction",
    category: "Termination & Dispute Resolution",
    shortTitle: "Termination & Dispute Resolution",
    title: "Termination & Governing Jurisdiction",
    paragraphs: [
      "Either party may request termination of an engagement according to the written project agreement and applicable law.",

      "Outstanding payments, completed deliverables, licensed materials and applicable refund obligations will be reviewed as part of the termination process.",

      "The parties should first attempt to resolve disputes through good-faith communication and mutually agreed resolution procedures.",

      "The agreement is subject to applicable Indian law. The appropriate jurisdiction and dispute resolution arrangements will be confirmed in the final commercial agreement without restricting mandatory statutory remedies.",
    ],
  },
];