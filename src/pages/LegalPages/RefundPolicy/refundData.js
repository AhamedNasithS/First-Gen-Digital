
export const refundMetadata = {
  version: "1.0",
  effectiveDate: "Pending approval",
  lastUpdated: "Pending approval",
  status: "Draft",
};

export const refundSections = [
  {
    id: "refund-scope",
    title: "Scope & Applicability",
    category: "Policy Framework",
    paragraphs: [
      "This Cancellation and Refund Policy describes the commercial arrangements applicable to services provided by First Gen Digital.",

      "This policy applies to website development, e-commerce development, custom web applications, automation, digital marketing and ongoing maintenance services.",

      "Cancellation and refund eligibility will be assessed according to the approved project agreement, completed work, expenses incurred and applicable legal requirements.",
    ],
  },
  {
    id: "project-cancellation",
    title: "Project Cancellation",
    category: "Cancellation Conditions",
    paragraphs: [
      "Clients may request cancellation of an active project by submitting a written request through our official business communication channels.",

      "Following receipt of a cancellation request, the project status, completed deliverables, outstanding obligations and commercial arrangements will be reviewed.",
    ],
    points: [
      "Provide the relevant project or invoice reference.",
      "Clearly communicate the cancellation request.",
      "Identify any pending deliverables or unresolved requirements.",
      "Complete applicable commercial settlement arrangements.",
    ],
    note: {
      title: "Written Confirmation",
      text: "Cancellation arrangements and their commercial impact will be communicated in writing according to the project agreement.",
    },
  },
  {
    id: "refund-eligibility",
    title: "Refund Eligibility Matrix",
    category: "Commercial Assessment",
    paragraphs: [
      "Refund eligibility is determined by the nature of the service, the stage of development, the amount paid and the value of completed work.",

      "The following matrix provides a general reference for assessing cancellation and refund requests.",
    ],
    matrix: true,
  },
  {
    id: "advance-payments",
    title: "Advance Payments & Milestone Settlement",
    category: "Financial Conditions",
    paragraphs: [
      "Advance payments may be allocated toward project discovery, resource planning, design, development and agreed third-party expenses.",

      "Where a project is cancelled, any amount retained will be assessed against completed work, agreed commitments and applicable contractual and legal obligations.",

      "Any eligible remaining amount will be considered for refund after the commercial assessment.",
    ],
    note: {
      title: "Transparent Settlement",
      text: "Advance payments are not automatically treated as entirely non-refundable. Refund eligibility depends on the circumstances and applicable agreement.",
    },
  },
  {
    id: "recurring-services",
    title: "Maintenance & Recurring Services",
    category: "Subscription Arrangements",
    paragraphs: [
      "Maintenance, technical support and digital marketing services may operate under monthly, annual or project-specific billing arrangements.",

      "Cancellation requests for recurring services will be reviewed according to the agreed notice period, active service period and services already delivered.",
    ],
    points: [
      "Future billing arrangements will be reviewed upon cancellation.",
      "Unused prepaid service periods may be considered during settlement.",
      "Completed maintenance and marketing activities will be accounted for.",
      "Any applicable notice period will follow the written agreement.",
    ],
  },
  {
    id: "third-party-charges",
    title: "Third-Party Charges & External Services",
    category: "External Dependencies",
    paragraphs: [
      "Projects may include domain registration, hosting, premium software, API subscriptions, messaging services and external platform expenses.",

      "Refunds relating to third-party purchases depend on the relevant provider's policies, recoverability of the amount and applicable legal requirements.",
    ],
    points: [
      "Domain registration and renewal charges.",
      "Hosting and infrastructure subscriptions.",
      "Premium software and licensed assets.",
      "Payment gateway and external platform charges.",
      "Advertising budgets already utilized.",
    ],
  },
  {
    id: "refund-processing",
    title: "Refund Assessment & Processing",
    category: "Settlement Procedure",
    paragraphs: [
      "Refund requests will be reviewed using relevant project information, payment records and the agreed commercial terms.",

      "Where a refund is approved, the eligible amount, refund method and expected processing arrangements will be communicated to the customer.",

      "Refunds will normally be returned through the original payment method where supported, or another verified and mutually agreed method.",
    ],
    note: {
      title: "Processing Time",
      text: "Processing depends on the commercial assessment, payment provider and banking procedures. Applicable legal or contractual deadlines will be observed.",
    },
  },
  {
    id: "provider-cancellation",
    title: "Cancellation by First Gen Digital",
    category: "Service Provider Responsibilities",
    paragraphs: [
      "Where First Gen Digital is unable to continue an engagement, the customer will be informed of the relevant circumstances and proposed resolution.",

      "The commercial settlement will consider completed deliverables, payments received, outstanding obligations and any applicable refund or other legal remedies.",

      "Eligible payments for undelivered services will be addressed according to the agreement and applicable law.",
    ],
  },
  {
    id: "disputes-resolution",
    title: "Disputes & Policy Clarification",
    category: "Commercial Resolution",
    paragraphs: [
      "Customers may raise concerns regarding cancellation decisions, refund calculations or outstanding commercial obligations through our official contact channels.",

      "First Gen Digital will seek to resolve such matters through clear communication and appropriate review of the relevant project records.",

      "Nothing in this policy limits any mandatory statutory rights or remedies available under applicable law.",
    ],
  },
];

export const refundMatrix = [
  {
    service: "Website Development",
    stage: "Before commencement",
    eligibility: "Eligible for assessment",
    condition:
      "Review advance payments and reasonable agreed expenses already incurred.",
  },
  {
    service: "Website Development",
    stage: "During development",
    eligibility: "Work-based assessment",
    condition:
      "Review completed work, agreed commitments and remaining unearned payments.",
  },
  {
    service: "E-Commerce Development",
    stage: "During implementation",
    eligibility: "Milestone-based assessment",
    condition:
      "Assess completed functionality and approved development milestones.",
  },
  {
    service: "Custom Web Applications",
    stage: "After milestone approval",
    eligibility: "Agreement-based assessment",
    condition:
      "Review accepted deliverables, remaining scope and contractual obligations.",
  },
  {
    service: "Maintenance & Support",
    stage: "Active billing period",
    eligibility: "Service-based assessment",
    condition:
      "Consider services delivered, prepaid periods and agreed cancellation terms.",
  },
  {
    service: "Digital Marketing",
    stage: "Active campaign",
    eligibility: "Campaign-based assessment",
    condition:
      "Review campaign activities, management charges and advertising expenditure.",
  },
  {
    service: "Third-Party Services",
    stage: "After external purchase",
    eligibility: "Provider-dependent",
    condition:
      "Subject to provider refund arrangements and applicable legal rights.",
  },
  {
    service: "Completed Deliverables",
    stage: "After final delivery",
    eligibility: "Agreement and law",
    condition:
      "Assess contractual terms, service deficiencies and applicable remedies.",
  },
];

export const refundProcess = [
  {
    number: "01",
    title: "Submit Your Request",
    description:
      "Send a written cancellation or refund request with your project details.",
  },
  {
    number: "02",
    title: "Project Assessment",
    description:
      "Review payment records, completed work and contractual commitments.",
  },
  {
    number: "03",
    title: "Commercial Resolution",
    description:
      "Communicate the assessed settlement and eligible refund arrangements.",
  },
  {
    number: "04",
    title: "Refund Processing",
    description:
      "Process any approved refund through an appropriate verified payment method.",
  },
];

export const refundFAQs = [
  {
    question: "Can I cancel my project before development starts?",
    answer:
      "Yes. You can submit a written cancellation request. Refund eligibility will depend on the approved agreement and any reasonable project expenses already incurred.",
  },
  {
    question: "Is my advance payment refundable?",
    answer:
      "Refund eligibility depends on the project stage, completed work, agreed commitments and applicable legal requirements. Advance payments are not automatically classified as entirely non-refundable.",
  },
  {
    question: "Can I cancel a project during development?",
    answer:
      "Yes. The completed work, approved milestones and remaining project requirements will be assessed before determining the appropriate commercial settlement.",
  },
  {
    question: "How long does refund processing take?",
    answer:
      "The expected processing timeline will be communicated after assessment. It depends on the circumstances, applicable deadlines and payment provider procedures.",
  },
  {
    question: "Can hosting and domain charges be refunded?",
    answer:
      "Third-party charges are subject to the relevant provider's refund arrangements, recoverability of the payment and applicable law.",
  },
  {
    question: "Can I cancel my monthly maintenance plan?",
    answer:
      "Yes. Cancellation arrangements depend on your agreed maintenance terms, notice period, active billing period and services already delivered.",
  },
  {
    question: "What happens if First Gen Digital cannot complete my project?",
    answer:
      "We will review the circumstances, completed deliverables and outstanding obligations to determine an appropriate resolution, including eligible refunds where applicable.",
  },
  {
    question: "How do I submit a refund request?",
    answer:
      "Use our Contact page or official business email. Include your project reference, relevant payment information and a clear description of your request.",
  },
];