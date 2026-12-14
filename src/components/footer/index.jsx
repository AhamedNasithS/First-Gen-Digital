
import React from "react";
import { Link, useLocation } from "react-router-dom";


import {
    ArrowRight,
    ArrowUpRight,
    Phone,
    Mail,
    MapPin,
    MessageCircle,
    Globe,
    Settings2,
} from "lucide-react";

import logo from "../../components/images/logo.svg";

import {
    openPrivacyPreferences,
} from "../../utils/privacyConsent";

// ======================================
// COMPANY LINKS
// ======================================

const companyLinks = [
    {
        label: "Home",
        path: "/",
    },
    {
        label: "About Us",
        path: "/company",
    },
    {
        label: "All Services",
        path: "/services",
    },
    {
        label: "Pricing",
        path: "/pricing",
    },
    {
        label: "Contact",
        path: "/contact",
    },
];

// ======================================
// SERVICE LINKS
// ======================================

const serviceLinks = [
    {
        label: "Website Development",
        path: "/services/website-development",
    },
    {
        label: "E-Commerce Development",
        path: "/services/ecommerce-development",
    },
    {
        label: "Web Applications",
        path: "/services/web-applications",
    },
    {
        label: "Automation & Integrations",
        path: "/services/automation",
    },
    {
        label: "Digital Marketing & SEO",
        path: "/services/digital-marketing",
    },
    {
        label: "Maintenance & Support",
        path: "/services/maintenance",
    },
];

// ======================================
// LEGAL LINKS
// ======================================

const legalLinks = [
    {
        label: "Terms & Conditions",
        path: "/terms-and-conditions",
    },
    {
        label: "Privacy Policy",
        path: "/privacy-policy",
    },
    {
        label: "Cancellation & Refund Policy",
        path: "/refund-policy",
    },
    {
        label: "Service Delivery Policy",
        path: "/service-delivery-policy",
    },
    {
        label: "Cookie Policy",
        path: "/cookie-policy",
    },
];

// ======================================
// BUSINESS CONTACT
// ======================================

const businessContact = {
    website: "https://www.firstgendigital.in/",
    email: "fisttgendigital2026@gmail.com",
    location: "Tamil Nadu, India",
    whatsapp: "919884322302",
    phones: [
        {
            label: "+91 98843 22302",
            value: "+919884322302",
        },
        {
            label: "+91 90034 79021",
            value: "+919003479021",
        },
    ],
};

// ======================================
// COMMON FOOTER LINK COMPONENT
// ======================================

const FooterLinks = ({ title, links }) => {
    const location = useLocation();

    const handleLinkClick = (path) => {
        const currentPath = location.pathname.replace(/\/$/, "") || "/";
        const targetPath = path.replace(/\/$/, "") || "/";

        if (currentPath === targetPath) {
            // Already on the same page
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        } else {
            // Navigating to another page
            window.scrollTo({
                top: 0,
                behavior: "instant",
            });
        }
    };

    return (
        <nav
            aria-label={`${title} navigation`}
            className="min-w-0"
        >
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white sm:mb-5 sm:text-xs">
                {title}
            </h3>

            <ul className="space-y-3">
                {links.map((item) => (
                    <li key={item.path}>
                        <Link
                            to={item.path}
                            onClick={() => handleLinkClick(item.path)}
                            className="group inline-flex items-start gap-1.5 text-[13px] leading-relaxed text-slate-400 transition-colors duration-200 hover:text-white"
                        >
                            <span>{item.label}</span>

                            <ArrowUpRight
                                size={12}
                                aria-hidden="true"
                                className="mt-1 hidden shrink-0 text-blue-400 group-hover:inline-block"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

// ======================================
// COMMON CONTACT ICON COMPONENT
// ======================================

const ContactIcon = ({
    href,
    label,
    icon: Icon,
    external = false,
    whatsapp = false,
}) => {
    return (
        <a
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={
                external
                    ? "noopener noreferrer"
                    : undefined
            }
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:border-transparent hover:text-white ${whatsapp
                ? "hover:bg-emerald-600"
                : "hover:bg-[#0055FF]"
                }`}
        >

            <Icon
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
            />

        </a>
    );
};

// ======================================
// MAIN FOOTER COMPONENT
// ======================================

const Footer = () => {
    const whatsappUrl = `https://wa.me/${businessContact.whatsapp
        }?text=${encodeURIComponent(
            "Hi First Gen Digital, I would like to discuss my project requirements."
        )}`;

    return (
        <footer className="site-footer no-print relative isolate overflow-hidden bg-[#0D1422] text-white">

            {/* Background glow */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-700/10 blur-[100px]"
            />

            {/* Main container */}

            <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">

                {/* =========================
                    MAIN FOOTER
                ========================= */}

                <div className="grid grid-cols-2 gap-x-5 gap-y-9 pb-9 pt-10 sm:gap-x-8 sm:gap-y-10 sm:pb-12 sm:pt-14 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr] lg:gap-10 lg:pb-14 lg:pt-16 xl:gap-12">

                    {/* =========================
                        BRAND INFORMATION
                    ========================= */}

                    <div className="col-span-2 min-w-0 lg:col-span-1">

                        <Link
                            to="/"
                            aria-label="First Gen Digital home"
                            className="inline-flex items-center"
                        >

                            <img
                                src={logo}
                                alt="First Gen Digital"
                                className="h-11 w-auto max-w-[200px] object-contain sm:h-12"
                            />

                        </Link>

                        {/* Brand description */}

                        <p className="mt-5 max-w-[320px] text-sm leading-[1.85] text-slate-400">

                            Your technology partner for modern
                            websites, scalable web applications
                            and meaningful digital growth.
                            Building solutions that move
                            businesses forward.

                        </p>

                        {/* Business location */}

                        <div className="mt-5 flex items-center gap-2.5 text-xs text-slate-400">

                            <MapPin
                                size={16}
                                aria-hidden="true"
                                className="shrink-0 text-blue-400"
                            />

                            <span>
                                {businessContact.location}
                            </span>

                        </div>

                        {/* Contact shortcuts */}

                        <div className="mt-6 flex flex-wrap items-center gap-3">

                            <ContactIcon
                                href={businessContact.website}
                                label="Company website"
                                icon={Globe}
                            />

                            <ContactIcon
                                href={whatsappUrl}
                                label="Contact on WhatsApp"
                                icon={MessageCircle}
                                external
                                whatsapp
                            />

                            <ContactIcon
                                href={`mailto:${businessContact.email}`}
                                label="Send us an email"
                                icon={Mail}
                            />

                        </div>

                    </div>

                    {/* =========================
                        COMPANY NAVIGATION
                    ========================= */}

                    <FooterLinks
                        title="Company"
                        links={companyLinks}
                    />

                    {/* =========================
                        SERVICE NAVIGATION
                    ========================= */}

                    <FooterLinks
                        title="Services"
                        links={serviceLinks}
                    />

                    {/* =========================
                        CONTACT INFORMATION
                    ========================= */}

                    <div className="col-span-2 min-w-0 lg:col-span-1">

                        <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white sm:mb-5 sm:text-xs">

                            Get In Touch

                        </h3>

                        <p className="mb-5 max-w-[280px] text-[13px] leading-[1.8] text-slate-400">

                            Have a project in mind?
                            Let's talk about how we can help.

                        </p>

                        {/* Contact details */}

                        <div className="space-y-4">

                            {/* Phone numbers */}

                            {businessContact.phones.map(
                                (phone) => (
                                    <a
                                        key={phone.value}
                                        href={`tel:${phone.value}`}
                                        className="flex min-w-0 items-center gap-2.5 text-[13px] leading-relaxed text-slate-400 transition-colors hover:text-white"
                                    >

                                        <Phone
                                            size={15}
                                            aria-hidden="true"
                                            className="shrink-0 text-blue-400"
                                        />

                                        <span>
                                            {phone.label}
                                        </span>

                                    </a>
                                )
                            )}

                            {/* Business email */}

                            <a
                                href={`mailto:${businessContact.email}`}
                                className="flex min-w-0 items-start gap-2.5 text-[13px] leading-relaxed text-slate-400 transition-colors hover:text-white"
                            >

                                <Mail
                                    size={15}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-blue-400"
                                />

                                <span className="min-w-0 break-all">
                                    {businessContact.email}
                                </span>

                            </a>

                        </div>

                        {/* Project enquiry button */}

                        <Link
                            to="/contact"
                            state={{
                                service: "New Project",
                                subject: "New Project Enquiry",
                                requirement:
                                    "Project Consultation",
                            }}
                            className="group mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-3 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700 sm:w-auto"
                        >

                            Start Your Project

                            <ArrowRight
                                size={16}
                                aria-hidden="true"
                                className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                            />

                        </Link>

                    </div>

                </div>

                {/* =========================
                    LEGAL & POLICY NAVIGATION
                ========================= */}

                <div className="border-t border-white/10 py-6 sm:py-7">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">

                        {/* Legal heading */}

                        <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300 sm:text-[11px]">

                            Legal & Policies

                        </h3>

                        {/* All legal links */}

                        <nav
                            aria-label="Legal and policy navigation"
                            className="min-w-0 flex-1"
                        >

                            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 lg:justify-end">


                                {legalLinks.map((item) => (
                                    <li key={item.path}>
                                        <Link
                                            to={item.path}
                                            onClick={() => {
                                                window.scrollTo({
                                                    top: 0,
                                                    behavior: "instant",
                                                });
                                            }}
                                            className="inline-block text-[11px] leading-relaxed text-slate-400 transition-colors duration-200 hover:text-white sm:text-xs"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}

                                {/* Cookie preference management */}

                                <li>

                                    <button
                                        type="button"
                                        onClick={
                                            openPrivacyPreferences
                                        }
                                        className="inline-flex items-center gap-1.5 text-left text-[11px] leading-relaxed text-slate-400 transition-colors duration-200 hover:text-white sm:text-xs"
                                    >

                                        <Settings2
                                            size={13}
                                            aria-hidden="true"
                                            className="shrink-0 text-blue-400"
                                        />

                                        Cookie Preferences

                                    </button>

                                </li>

                            </ul>

                        </nav>

                    </div>

                </div>

                {/* =========================
                    COPYRIGHT SECTION
                ========================= */}

                <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-center sm:py-6 md:flex-row md:text-left">

                    <p className="text-[11px] leading-relaxed text-slate-400">

                        © {new Date().getFullYear()}{" "}
                        First Gen Digital.
                        All rights reserved.

                    </p>

                    <p className="text-[11px] leading-relaxed text-slate-500">

                        Designed & Developed by{" "}

                        <Link
                            to="/"
                            className="font-medium text-slate-300 transition-colors hover:text-white"
                        >

                            First Gen Digital

                        </Link>

                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;