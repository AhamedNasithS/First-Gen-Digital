
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Zap,
    Layers,
    CheckCircle2,
    ArrowRight,
    Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

export const maintenancePlans = [
    {
        icon: ShieldCheck,
        name: "Essential Care",
        price: 1999,
        description:
            "Essential ongoing care for small business websites.",
        features: [
            "Monthly website health review",
            "Basic security configuration checks",
            "Software dependency review",
            "Up to 2 minor content update requests",
            "Basic functional issue investigation",
            "Email support",
        ],
        featured: false,
    },
    {
        icon: Zap,
        name: "Professional Care",
        price: 3999,
        description:
            "Regular technical attention for growing businesses.",
        features: [
            "Weekly website availability review",
            "Security and dependency maintenance",
            "Performance optimization review",
            "Up to 5 minor content update requests",
            "Backup configuration review",
            "Minor bug fixes within agreed scope",
            "Priority business-hours support",
        ],
        featured: true,
    },
    {
        icon: Layers,
        name: "Advanced Care",
        price: 6999,
        description:
            "Extended support for more demanding websites.",
        features: [
            "Daily availability monitoring configuration",
            "Regular security maintenance",
            "Detailed performance reviews",
            "Up to 10 minor content update requests",
            "Backup and recovery planning",
            "Supported integration maintenance",
            "Extended technical assistance",
            "Priority business-hours support",
        ],
        featured: false,
    },
];

export const ANNUAL_DISCOUNT = 0.1;

const formatPrice = (amount) =>
    new Intl.NumberFormat("en-IN").format(amount);

const PricingCard = ({ plan, annual, index }) => {
    const Icon = plan.icon;

    const yearlyPrice = Math.round(
        plan.price * 12 * (1 - ANNUAL_DISCOUNT)
    );

    const price = annual ? yearlyPrice : plan.price;

    return (
        <Reveal delay={index * 0.08} className="h-full">
            <article
                className={`relative flex h-full min-w-0 flex-col rounded-xl bg-white p-5 transition-all duration-300 sm:p-6 lg:p-8 ${plan.featured
                    ? "border-2 border-[#0055FF] shadow-lg shadow-blue-100/50"
                    : "border border-slate-200 hover:border-blue-200 hover:shadow-lg"
                    }`}
            >

                {plan.featured && (
                    <span className="absolute right-4 top-4 rounded-md bg-[#0055FF] px-2.5 py-1.5 text-[9px] font-semibold text-white">
                        Recommended
                    </span>
                )}

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Icon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#101828] sm:text-xl">
                    {plan.name}
                </h3>

                <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {plan.description}
                </p>

                {/* Pricing */}
                <div
                    aria-live="polite"
                    className="mt-6 border-y border-slate-100 py-5"
                >

                    <p className="text-[11px] text-slate-500">
                        Starting from
                    </p>

                    <div className="mt-1 flex flex-wrap items-baseline gap-1.5">

                        <span className="text-[34px] font-bold tracking-tight text-[#101828] sm:text-[38px]">
                            ₹{formatPrice(price)}
                        </span>

                        <span className="text-xs text-slate-500">
                            / {annual ? "year" : "month"}
                        </span>

                    </div>

                    {annual ? (
                        <div className="mt-3">

                            <p className="text-xs text-slate-400 line-through">
                                ₹{formatPrice(plan.price * 12)} / year
                            </p>

                            <p className="mt-1 text-[11px] font-semibold text-emerald-600">
                                Save ₹{formatPrice(plan.price * 12 - yearlyPrice)} annually
                            </p>

                        </div>
                    ) : (
                        <p className="mt-2 text-[10px] text-slate-500">
                            Monthly maintenance service fee
                        </p>
                    )}

                </div>

                <h4 className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#101828]">
                    Maintenance Coverage
                </h4>

                <ul className="mt-4 space-y-3.5">

                    {plan.features.map((feature) => (
                        <li
                            key={feature}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] sm:text-sm"
                        >
                            <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#0055FF]"
                            />

                            {feature}
                        </li>
                    ))}

                </ul>

                <div className="mt-auto pt-7">

                    <Link
                        to="/contact"
                        state={{
                            service: "Maintenance & Support",
                            package: plan.name,
                            estimatedPrice: formatPrice(price),
                            billingCycle: annual ? "annual" : "monthly",
                        }}
                        className={`group flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${plan.featured
                            ? "bg-[#0055FF] text-white hover:bg-blue-700"
                            : "bg-blue-50 text-[#0055FF] hover:bg-[#0055FF] hover:text-white"
                            }`}
                    >
                        Choose This Plan

                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>

                    <p className="mt-3 text-center text-[10px] text-slate-500">
                        Subject to website assessment.
                    </p>

                </div>

            </article>
        </Reveal>
    );
};

const MaintenancePricing = ({
    title = "Choose the right level of support for your website.",
    description = "Flexible maintenance packages designed around your website's ongoing technical and operational needs.",
    eyebrow = "Website Maintenance Plans",
    sectionId = "maintenance-pricing",
}) => {
    const [annual, setAnnual] = useState(false);

    return (
        <section
            id={sectionId}
            className="scroll-mt-24 bg-white py-10 sm:py-16"
        >
            <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

                <Reveal className="mx-auto mb-7 max-w-3xl text-center sm:mb-10">

                    <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">

                        <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />

                        {eyebrow}

                    </span>

                    <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
                        {title}
                    </h2>

                    <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
                        {description}
                    </p>

                </Reveal>

                {/* Billing selector */}
                <Reveal className="mb-7 flex justify-center sm:mb-10">

                    <div className="inline-flex max-w-full items-center gap-1 rounded-xl border border-slate-200 bg-[#F5F7FA] p-1.5">

                        <button
                            type="button"
                            aria-pressed={!annual}
                            onClick={() => setAnnual(false)}
                            className={`min-h-[40px] rounded-lg px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${!annual
                                ? "bg-[#0055FF] text-white shadow-sm"
                                : "text-slate-600 hover:text-[#0055FF]"
                                }`}
                        >
                            Monthly
                        </button>

                        <button
                            type="button"
                            aria-pressed={annual}
                            onClick={() => setAnnual(true)}
                            className={`flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${annual
                                ? "bg-[#0055FF] text-white shadow-sm"
                                : "text-slate-600 hover:text-[#0055FF]"
                                }`}
                        >
                            Annual

                            <span
                                className={`rounded px-1.5 py-1 text-[9px] ${annual
                                    ? "bg-white/20 text-white"
                                    : "bg-emerald-50 text-emerald-700"
                                    }`}
                            >
                                Save 10%
                            </span>

                        </button>

                    </div>

                </Reveal>

                {/* Pricing cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

                    {maintenancePlans.map((plan, index) => (
                        <PricingCard
                            key={plan.name}
                            plan={plan}
                            annual={annual}
                            index={index}
                        />
                    ))}

                </div>

                <Reveal className="mt-6">

                    <div className="rounded-xl border border-slate-200/60 bg-[#F5F7FA] p-4 sm:p-6">

                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                            <div className="flex items-start gap-3">

                                <Info
                                    size={19}
                                    className="mt-0.5 shrink-0 text-[#0055FF]"
                                />

                                <div>

                                    <h3 className="text-sm font-bold text-[#101828]">
                                        Need a custom maintenance plan?
                                    </h3>

                                    <p className="mt-2 max-w-3xl text-xs leading-[1.8] text-[#64748B]">
                                        E-commerce platforms, custom applications
                                        and websites with advanced integrations
                                        may require a tailored support agreement.
                                    </p>

                                </div>

                            </div>

                            <Link
                                to="/contact"
                                state={{
                                    service: "Maintenance & Support",
                                    package: "Custom Maintenance Plan",
                                }}
                                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
                            >
                                Request Custom Plan

                                <ArrowRight size={16} />
                            </Link>

                        </div>

                    </div>

                    <p className="mx-auto mt-5 max-w-4xl text-center text-[11px] leading-[1.8] text-slate-500">
                        Prices are indicative starting fees for eligible
                        websites. Hosting, domain renewals, third-party
                        subscriptions, major development work and
                        applicable taxes are separate unless included
                        in the agreed proposal.
                    </p>

                </Reveal>

            </div>
        </section>
    );
};

export default MaintenancePricing;