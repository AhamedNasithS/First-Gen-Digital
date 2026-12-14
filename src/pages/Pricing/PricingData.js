import { maintenancePlans, ANNUAL_DISCOUNT } from "../Services/pages/Maintenance/components/MaintenancePricing";

export const websitePackages = [
  {
    id: "landing-page",
    label: "STARTER WEBSITE",
    name: "Landing Page",
    price: 12999,
    description:
      "A focused single-page website for businesses, campaigns and service promotions.",
    idealFor: "Small businesses & individual services",
    delivery: "5–7 working days",
    featured: false,
    features: [
      "2 pages website",
      "Responsive mobile design",
      "Professional UI development",
      "Contact enquiry form",
      "WhatsApp integration",
      "Basic SEO configuration",
      "Social media links",
      "Deployment assistance",
      "With Domain & Hosting",
    ],
  },
  {
    id: "professional-website",
    label: "BUSINESS WEBSITE",
    name: "Professional Website",
    price: 24999,
    description:
      "A complete professional website designed around your business and customer requirements.",
    idealFor: "Growing businesses & service providers",
    delivery: "10–15 working days",
    featured: true,
    features: [
      "Up to 6 website pages",
      "Custom responsive UI design",
      "Professional frontend development",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "On-page SEO configuration",
      "Google Analytics setup",
      "Performance optimization",
      "Deployment assistance",
    ],
  },
  {
    id: "corporate-website",
    label: "CORPORATE WEBSITE",
    name: "Corporate Website",
    price: 44999,
    description:
      "An extended digital presence for organizations with more detailed website requirements.",
    idealFor: "Organizations & established businesses",
    delivery: "15–25 working days",
    featured: false,
    features: [
      "Up to 12 website pages",
      "Advanced custom UI design",
      "Reusable website components",
      "Advanced enquiry forms",
      "Business integration assistance",
      "Technical SEO configuration",
      "Google Analytics and event tracking",
      "Performance optimization",
      "Deployment and handover",
    ],
  },
];

export const websiteComparison = [
  {
    label: "Website Pages",
    values: ["Up to 2", "Up to 6", "Up to 12"],
  },
  {
    label: "Custom UI Design",
    values: ["Standard", "Custom", "Advanced Custom"],
  },
  {
    label: "Mobile Responsive Design",
    values: [true, true, true],
  },
  {
    label: "Professional Development",
    values: [true, true, true],
  },
  {
    label: "Contact Enquiry Form",
    values: [true, true, true],
  },
  {
    label: "WhatsApp Integration",
    values: [true, true, true],
  },
  {
    label: "Social Media Integration",
    values: [true, true, true],
  },
  {
    label: "SEO Configuration",
    values: ["Basic", "On-Page", "Technical & On-Page"],
  },
  {
    label: "Google Analytics Setup",
    values: [false, true, true],
  },
  {
    label: "Custom Event Tracking",
    values: [false, false, true],
  },
  {
    label: "Performance Optimization",
    values: ["Basic", "Standard", "Advanced"],
  },
  {
    label: "Advanced Enquiry Forms",
    values: [false, false, true],
  },
  {
    label: "Business Integrations",
    values: ["Optional", "Optional", "Agreed Scope"],
  },
  {
    label: "Deployment Assistance",
    values: [true, true, true],
  },
  {
    label: "Domain & Hosting",
    values: [true, true, true],
  },
  {
    label: "Estimated Delivery",
    values: [
      "5–7 working days",
      "10–15 working days",
      "15–25 working days",
    ],
  },
];

export const specializedPackages = [
  {
    id: "booking-website",
    name: "Booking Website",
    label: "APPOINTMENT SOLUTIONS",
    price: 49999,
    type: "booking",
    description:
      "A professional website with appointment scheduling and business booking functionality.",
    features: [
      "Responsive business website",
      "Appointment scheduling",
      "Available time slot selection",
      "Customer booking form",
      "Booking administration interface",
      "Confirmation workflow",
    ],
    route: "/services/custom-web-applications",
  },
  {
    id: "ecommerce-website",
    name: "E-Commerce Website",
    label: "ONLINE COMMERCE",
    price: 59999,
    type: "commerce",
    description:
      "A complete online store designed around your products and customer purchasing journey.",
    features: [
      "Product catalogue",
      "Shopping cart and checkout",
      "Payment gateway integration",
      "Customer account functionality",
      "Order management",
      "Store administration dashboard",
    ],
    route: "/services/ecommerce",
  },
  {
    id: "custom-web-application",
    name: "Custom Web Application",
    label: "BUSINESS SOFTWARE",
    price: 149999,
    type: "application",
    description:
      "Purpose-built software for your business workflows, administration and operational requirements.",
    features: [
      "Custom application architecture",
      "Responsive application interfaces",
      "User authentication",
      "Role-based access",
      "Business workflow implementation",
      "Backend API development",
    ],
    route: "/services/web-applications",
  },
];

export const addons = [
  {
    id: "additional-page",
    name: "Additional Website Page",
    category: "Website",
    price: 1499,
    description:
      "Extend your existing website with an additional content page.",
  },
  {
    id: "advanced-form",
    name: "Advanced Enquiry Form",
    category: "Website",
    price: 2499,
    description:
      "Custom form fields, validation and supported submission workflows.",
  },
  {
    id: "whatsapp-automation",
    name: "WhatsApp Automation",
    category: "Automation",
    price: 4999,
    description:
      "Connect an existing application with an automated messaging workflow.",
  },
  {
    id: "payment-integration",
    name: "Payment Gateway Integration",
    category: "Integration",
    price: 7999,
    description:
      "Integrate a supported online payment provider.",
  },
  {
    id: "booking-automation",
    name: "Booking Automation",
    category: "Automation",
    price: 9999,
    description:
      "Connect appointment confirmations and reminder workflows.",
  },
  {
    id: "analytics",
    name: "Google Analytics Setup",
    category: "Marketing",
    price: 2499,
    description:
      "Configure Google Analytics 4 for your website.",
  },
  {
    id: "event-tracking",
    name: "Custom Event Tracking",
    category: "Marketing",
    price: 3499,
    description:
      "Configure agreed customer interaction and conversion events.",
  },
  {
    id: "seo",
    name: "Website SEO Configuration",
    category: "Marketing",
    price: 4999,
    description:
      "Review website metadata, structure and search accessibility.",
  },
  {
    id: "api",
    name: "Third-Party API Integration",
    category: "Integration",
    price: 14999,
    description:
      "Connect a supported external API with your website or application.",
  },
  {
    id: "performance",
    name: "Performance Optimization",
    category: "Website",
    price: 4999,
    description:
      "Review and improve relevant website loading indicators.",
  },
  {
    id: "business-profile",
    name: "Google Business Profile",
    category: "Marketing",
    price: 2999,
    description:
      "Business profile setup and optimization assistance for eligible businesses.",
  },
];

export const maintenanceOptions =
  maintenancePlans.map((plan, index) => ({
    id: ["essential", "professional", "advanced"][index],
    name: plan.name,
    price: plan.price,
  }));

export const ANNUAL_MAINTENANCE_DISCOUNT = ANNUAL_DISCOUNT;

export const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount);


export const projectFoundations = [
  ...websitePackages,
  ...specializedPackages,
];

export const includedAddonsByProject = {
  "landing-page": [],

  "professional-website": [
    "analytics",
    "performance",
  ],

  "corporate-website": [
    "advanced-form",
    "analytics",
    "event-tracking",
    "seo",
    "performance",
  ],

  "booking-website": [],

  "ecommerce-website": [
    "payment-integration",
  ],

  "custom-web-application": [],
};

export const getMaintenancePrice = (
  monthlyPrice,
  billingCycle
) => {
  if (billingCycle === "annual") {
    return Math.round(
      monthlyPrice *
        12 *
        (1 - ANNUAL_MAINTENANCE_DISCOUNT)
    );
  }

  return monthlyPrice;
};
