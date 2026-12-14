
import {
  Home,
  Building2,
  Layers,
  Terminal,
  Wallet,
  Code2,
  ShoppingBag,
  Zap,
  TrendingUp,
  ShieldCheck,
  Globe,
  CalendarCheck,
  MessageSquare,
  LayoutGrid,
  SlidersHorizontal,
  Mail,
} from "lucide-react";

export const navigation = [
  { label: "Home", path: "/", icon: Home },
  { label: "Company", path: "/company", icon: Building2 },
  { label: "Services", menu: "services", icon: Layers },
  // { label: "Solutions", menu: "solutions", icon: Network },
  // { label: "Our Work", path: "/our-work", icon: Terminal },
  { label: "Pricing", path: "/pricing", icon: Wallet },
];

export const mobileNavigation = [
  ...navigation,
  { label: "Contact", path: "/contact", icon: Mail },
];

export const services = [
  {
    title: "Development",
    items: [
      {
        title: "Website Design & Development",
        description:
          "Professional websites designed around your business goals.",
        path: "/services/website-development",
        icon: Code2,
      },
      {
        title: "E-Commerce Development",
        description:
          "Online stores with seamless shopping experiences.",
        path: "/services/ecommerce-development",
        icon: ShoppingBag,
      },
      {
        title: "Custom Web Applications",
        description:
          "Tailored software and business management systems.",
        path: "/services/web-applications",
        icon: Terminal,
      },
    ],
  },
  {
    title: "Growth & Technology",
    items: [
      {
        title: "Automation & Integrations",
        description:
          "Connect applications and automate business workflows.",
        path: "/services/automation",
        icon: Zap,
      },
      {
        title: "Digital Marketing & SEO",
        description:
          "Improve visibility and reach relevant customers.",
        path: "/services/digital-marketing",
        icon: TrendingUp,
      },
      // {
      //   title: "Social Media Management",
      //   description:
      //     "Build a consistent and measurable online presence.",
      //   path: "/services/social-media",
      //   icon: Share2,
      // },
      {
        title: "Maintenance & Support",
        description:
          "Keep digital platforms secure, updated and reliable.",
        path: "/services/maintenance",
        icon: ShieldCheck,
      },
    ],
  },
];

export const solutions = [
  {
    title: "Online Presence",
    items: [
      {
        title: "Business Websites",
        description: "Establish a professional online presence.",
        path: "/solutions/business-websites",
        icon: Globe,
      },
      {
        title: "Corporate Websites",
        description:
          "Present your organisation with clarity and credibility.",
        path: "/solutions/corporate-websites",
        icon: Building2,
      },
      {
        title: "E-Commerce Platforms",
        description: "Sell products and manage online orders.",
        path: "/solutions/ecommerce",
        icon: ShoppingBag,
      },
    ],
  },
  {
    title: "Business Operations",
    items: [
      {
        title: "Appointment & Booking Systems",
        description:
          "Simplify customer appointments and reservations.",
        path: "/solutions/booking-systems",
        icon: CalendarCheck,
      },
      {
        title: "WhatsApp Automation",
        description:
          "Automate confirmations and customer communication.",
        path: "/solutions/whatsapp-automation",
        icon: MessageSquare,
      },
      {
        title: "Business Management Systems",
        description:
          "Manage everyday operations with custom digital tools.",
        path: "/solutions/business-management",
        icon: LayoutGrid,
      },
      {
        title: "Custom Business Solutions",
        description:
          "Technology designed for specialised business requirements.",
        path: "/solutions/custom-solutions",
        icon: SlidersHorizontal,
      },
    ],
  },
];

export const megaMenuData = {
  services,
  solutions,
};
