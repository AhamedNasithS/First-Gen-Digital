
export const businessContact = {
  name: "First Gen Digital",
  email: "fisttgendigital2026@gmail.com",
  phone: "+91 98843 22302",
  secondaryPhone: "+91 90034 79021",
  whatsapp: "919884322302",
  website: "https://www.firstgendigital.in/",
  domain: "firstgendigital.in",
};

export const enquiryTypes = [
  "New Project",
  "Website Design & Development",
  "E-Commerce Development",
  "Custom Web Applications",
  "Automation & Integrations",
  "Digital Marketing & SEO",
  "Social Media Management",
  "Google Analytics",
  "Maintenance & Support",
  "Pricing Enquiry",
  "General Enquiry",
];

export const getWhatsAppUrl = (
  message = "Hi First Gen Digital, I would like to discuss my business requirements."
) =>
  `https://wa.me/${businessContact.whatsapp}?text=${encodeURIComponent(
    message
  )}`;

export const contactFAQs = [
  {
    question: "How can I discuss a new project?",
    answer:
      "You can complete our contact form or connect with us directly through WhatsApp. Share your business requirements and we can discuss an appropriate digital solution.",
  },
  {
    question:
      "Can I request a quotation before making a payment?",
    answer:
      "Yes. You can request an initial consultation and project quotation before making any development payment. Final pricing and payment terms are agreed before starting the project.",
  },
  {
    question: "Can I contact you through WhatsApp?",
    answer:
      "Yes. You can connect with us through our business WhatsApp number for project discussions, general enquiries and maintenance requirements.",
  },
  {
    question: "Can you support my existing website?",
    answer:
      "Yes. We can assess your existing website and discuss suitable maintenance, performance improvements, technical corrections or additional development requirements.",
  },
  {
    question:
      "What information should I provide for a project enquiry?",
    answer:
      "Share your business type, project objectives, required functionality, preferred timeline, estimated budget and existing website details if available.",
  },
  {
    question: "Do you provide remote development services?",
    answer:
      "Yes. Project discussions, development coordination, progress reviews and technical handovers can be managed remotely according to the agreed project requirements.",
  },
];