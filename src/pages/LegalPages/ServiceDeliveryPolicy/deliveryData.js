
export const deliveryMetadata = {
  version: "1.0",
  effectiveDate: "Pending approval",
  lastUpdated: "Pending approval",
  status: "Draft",
};

export const deliverySections = [
  {
    id: "delivery-scope",
    category: "Service Framework",
    title: "Scope & Applicability",
    paragraphs: [
      "This Service Delivery Policy describes the general project execution, development, review and delivery framework followed by First Gen Digital.",

      "This policy applies to website development, e-commerce platforms, custom web applications, automation, integrations, digital marketing and ongoing maintenance services.",

      "Project-specific deliverables, technical requirements, timelines and acceptance criteria are defined in the approved commercial proposal or Statement of Work (SOW).",
    ],
  },
  {
    id: "project-initiation",
    category: "Engagement Initiation",
    title: "Project Initiation & Scope Confirmation",
    paragraphs: [
      "Development activities commence after the project requirements, commercial terms and applicable initial payment have been confirmed.",

      "Before development begins, relevant business information, content, technical requirements and authorized access must be made available.",
    ],
    points: [
      "Confirm project objectives and business requirements.",
      "Approve the project scope and commercial proposal.",
      "Confirm applicable initial payment arrangements.",
      "Provide required content and authorized technical access.",
      "Establish project communication and review procedures.",
    ],
    note: {
      title: "Project Commencement",
      text: "The development schedule begins from the agreed commencement date after relevant project prerequisites have been satisfied.",
    },
  },
  {
    id: "delivery-timelines",
    category: "Delivery Planning",
    title: "Estimated Service Delivery Timelines",
    paragraphs: [
      "Delivery timelines depend on the approved development scope, technical complexity, integrations, client approvals and availability of required resources.",

      "The following service delivery matrix provides indicative planning estimates rather than guaranteed completion dates.",
    ],
    matrix: true,
  },
  {
    id: "development-lifecycle",
    category: "Project Execution",
    title: "Development Lifecycle & Milestone Reviews",
    paragraphs: [
      "Projects are implemented through structured development stages appropriate to their technical and operational requirements.",

      "Milestone reviews allow customers to evaluate progress, provide feedback and confirm agreed deliverables.",
    ],
    points: [
      "Requirements discovery and project planning.",
      "User interface design and technical architecture.",
      "Frontend and backend implementation.",
      "Integration and functional testing.",
      "Client review and agreed corrections.",
      "Production deployment and final handover.",
    ],
  },
  {
    id: "client-responsibilities",
    category: "Client Coordination",
    title: "Client Responsibilities & Approval Process",
    paragraphs: [
      "Clients are responsible for providing accurate business information, authorized content, required system access and timely feedback.",

      "Unless otherwise agreed, a proposed review period of 3–5 working days may be included in the project schedule.",

      "Delayed approvals or missing project materials may affect the estimated delivery date. Revised arrangements will be communicated when necessary.",
    ],
    points: [
      "Provide approved text, images and business assets.",
      "Ensure supplied materials may lawfully be used.",
      "Provide relevant platform access through secure channels.",
      "Review submitted designs and implemented functionality.",
      "Communicate requested changes clearly and promptly.",
    ],
  },
  {
    id: "quality-assurance",
    category: "Quality & Acceptance",
    title: "Quality Assurance & User Acceptance Testing",
    paragraphs: [
      "Development deliverables are reviewed against the agreed project requirements and defined acceptance criteria.",

      "Testing activities depend on the project scope and may include functional testing, responsive layout verification, integration testing and browser compatibility checks.",
    ],
    points: [
      "Functional validation of agreed features.",
      "Responsive desktop, tablet and mobile layout checks.",
      "Form validation and error handling review.",
      "Supported browser compatibility checks.",
      "Relevant integration and API verification.",
      "Client acceptance review before final delivery.",
    ],
    note: {
      title: "Acceptance Criteria",
      text: "Final acceptance is assessed against the approved project requirements. Additional functionality outside the agreed scope is handled through a separate change request.",
    },
  },
  {
    id: "scope-changes",
    category: "Change Management",
    title: "Scope Changes & Delivery Adjustments",
    paragraphs: [
      "Requirements introduced after project scope approval may require additional development effort, revised commercial terms or changes to the delivery schedule.",

      "The technical impact and associated commercial requirements will be reviewed before implementing additional work.",

      "Changes outside the approved scope will proceed after the revised arrangements have been agreed.",
    ],
  },
  {
    id: "deployment",
    category: "Production Delivery",
    title: "Production Deployment & Go-Live",
    paragraphs: [
      "Production deployment is performed according to the approved project requirements and agreed hosting environment.",

      "Deployment arrangements may depend on domain availability, hosting configuration, external platform approvals, payment gateway requirements and completion of agreed acceptance procedures.",
    ],
    points: [
      "Configure the agreed production environment.",
      "Connect the approved domain and hosting services.",
      "Verify production application configuration.",
      "Perform agreed pre-launch functionality checks.",
      "Complete deployment and relevant handover activities.",
    ],
    note: {
      title: "External Dependencies",
      text: "Third-party platform approvals, DNS propagation, hosting availability and external service interruptions may affect the final go-live schedule.",
    },
  },
  {
    id: "project-handover",
    category: "Asset Transfer",
    title: "Project Handover & Source Code Ownership",
    paragraphs: [
      "Project handover is completed according to the approved agreement, delivery scope and applicable payment arrangements.",

      "Source code ownership, repository access, software licensing and project-specific intellectual property rights are governed by the written agreement.",

      "Pre-existing components, reusable development tools, external libraries and third-party assets remain subject to their respective ownership and licensing terms.",
    ],
    points: [
      "Agreed production deployment.",
      "Relevant administration access.",
      "Project documentation where included.",
      "Source code or repository access where agreed.",
      "Relevant configuration and handover information.",
      "Operational guidance according to the approved scope.",
    ],
  },
  {
    id: "post-launch-support",
    category: "Service Continuity",
    title: "Post-Launch Support & Maintenance",
    paragraphs: [
      "Post-launch assistance and defect correction coverage are defined in the project-specific commercial agreement.",

      "Ongoing content updates, new functionality, platform upgrades, infrastructure management and recurring technical support may require a separate maintenance engagement.",

      "Maintenance services are available according to the selected monthly, annual or customized support arrangement.",
    ],
    note: {
      title: "Maintenance Coverage",
      text: "Post-delivery support does not automatically include unlimited modifications or new functionality. Applicable defect correction and maintenance responsibilities follow the approved agreement.",
    },
    link: {
      label: "Explore Maintenance & Support",
      path: "/services/maintenance",
    },
  },
  {
    id: "delivery-delays",
    category: "Delivery Dependencies",
    title: "Delivery Delays & External Circumstances",
    paragraphs: [
      "Project schedules may be affected by changes in requirements, unavailable content, delayed approvals, external integrations, infrastructure interruptions or circumstances outside reasonable operational control.",

      "Where a material delay occurs, the relevant circumstances and revised delivery arrangements will be communicated to the client.",

      "Any applicable contractual or statutory remedies remain unaffected.",
    ],
  },
  {
    id: "delivery-resolution",
    category: "Commercial Resolution",
    title: "Delivery Concerns & Policy Clarification",
    paragraphs: [
      "Customers may contact First Gen Digital regarding project progress, delivery expectations, acceptance concerns or outstanding deliverables.",

      "Delivery concerns will be reviewed against the approved project agreement and relevant development records.",

      "Cancellation and refund requests are handled according to our Cancellation and Refund Policy, the applicable agreement and legal requirements.",
    ],
    link: {
      label: "Read Cancellation & Refund Policy",
      path: "/refund-policy",
    },
  },
];

export const deliveryMatrix = [
  {
    service: "Landing Page",
    timeline: "5–7 working days",
    review: "Agreed design and content review",
    deliverables: "Responsive single-page website",
  },
  {
    service: "Professional Website",
    timeline: "10–15 working days",
    review: "Design and development review",
    deliverables: "Professional multi-page website",
  },
  {
    service: "Corporate Website",
    timeline: "15–25 working days",
    review: "Multiple agreed review stages",
    deliverables: "Extended corporate website",
  },
  {
    service: "Booking Website",
    timeline: "Scope-based schedule",
    review: "Booking workflow and functional review",
    deliverables: "Agreed appointment functionality",
  },
  {
    service: "E-Commerce Development",
    timeline: "Scope-based schedule",
    review: "Store and payment integration review",
    deliverables: "Agreed storefront and administration features",
  },
  {
    service: "Custom Web Applications",
    timeline: "Milestone-based schedule",
    review: "Functional and milestone acceptance reviews",
    deliverables: "Agreed business application functionality",
  },
  {
    service: "Automation & Integrations",
    timeline: "Integration-dependent",
    review: "Workflow and external API verification",
    deliverables: "Configured automation workflows",
  },
  {
    service: "Digital Marketing & SEO",
    timeline: "Agreed service period",
    review: "Campaign and activity reviews",
    deliverables: "Agreed marketing activities and reporting",
  },
  {
    service: "Maintenance & Support",
    timeline: "Monthly or annual engagement",
    review: "Agreed maintenance review process",
    deliverables: "Defined support and maintenance coverage",
  },
];

export const deliveryLifecycle = [
  {
    number: "01",
    title: "Discovery & Requirements",
    description:
      "Understand business objectives, required functionality and technical requirements.",
    output: "Project requirement summary",
  },
  {
    number: "02",
    title: "Scope & Commercial Approval",
    description:
      "Confirm deliverables, commercial terms, project milestones and estimated schedules.",
    output: "Approved project proposal",
  },
  {
    number: "03",
    title: "UI Design & Architecture",
    description:
      "Prepare the relevant user interface direction and technical implementation structure.",
    output: "Agreed design and architecture",
  },
  {
    number: "04",
    title: "Development & Integration",
    description:
      "Implement approved frontend, backend and integration requirements.",
    output: "Implemented project functionality",
  },
  {
    number: "05",
    title: "Testing & Client Review",
    description:
      "Validate agreed functionality and address feedback within the approved scope.",
    output: "Reviewed project deliverables",
  },
  {
    number: "06",
    title: "Deployment & Handover",
    description:
      "Complete approved production delivery, access transfer and relevant documentation.",
    output: "Final agreed project delivery",
  },
];

export const deliveryFAQs = [
  {
    question: "When does my project development begin?",
    answer:
      "Development begins from the agreed commencement date after project scope approval, applicable initial payment confirmation and receipt of required project materials.",
  },
  {
    question: "Are the listed delivery timelines guaranteed?",
    answer:
      "No. The listed durations are indicative estimates. Final schedules depend on project complexity, integrations, resource availability, client approvals and the approved proposal.",
  },
  {
    question: "Can I review the project during development?",
    answer:
      "Yes. Review stages and milestone demonstrations can be included according to the approved project development process.",
  },
  {
    question: "What happens if I request additional features?",
    answer:
      "Additional requirements will be reviewed for their technical impact, development effort, commercial cost and delivery schedule before implementation.",
  },
  {
    question: "Will I receive the source code?",
    answer:
      "Source code handover, ownership and repository access depend on the approved project agreement and applicable licensing arrangements.",
  },
  {
    question: "Do you handle hosting and deployment?",
    answer:
      "Deployment assistance may be included according to the approved package or proposal. Hosting, domain and external service charges are separate unless expressly included.",
  },
  {
    question: "What happens if the project delivery is delayed?",
    answer:
      "Relevant delays and revised delivery arrangements will be communicated to the client. Applicable contractual and legal remedies remain unaffected.",
  },
  {
    question: "Is post-launch maintenance included?",
    answer:
      "Post-launch assistance and defect correction coverage depend on the project agreement. Ongoing maintenance and additional development may require a separate support plan.",
  },
];