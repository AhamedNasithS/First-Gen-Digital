
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ChevronRight,
    Monitor,
    Smartphone,
    Zap,
    Search,
    ShieldCheck,
    Globe,
    LayoutGrid,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
    { icon: Smartphone, title: "Mobile-First Design" },
    { icon: Zap, title: "Performance Focused" },
    { icon: Search, title: "SEO-Friendly Structure" },
    { icon: ShieldCheck, title: "Reliable Development" },
];

const WebsiteMockup = () => {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <div className="relative min-w-0">

            <div className="pointer-events-none absolute -inset-8 rounded-full bg-blue-100/40 blur-[80px]" />

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">

                {/* Browser header */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#F5F7FA] px-4 py-3">

                    <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>

                    <div className="flex items-center gap-2 rounded-md bg-white px-4 py-1.5 text-[10px] text-slate-500 sm:text-xs">
                        <Globe size={12} />
                        Website Concept
                    </div>

                    <Monitor size={15} className="text-slate-400" />

                </div>

                {!imageFailed ? (
                    <img
                        src={`${process.env.PUBLIC_URL}/images/website-development/website-hero.webp`}
                        alt="Illustrative professional business website design"
                        onError={() => setImageFailed(true)}
                        fetchPriority="high"
                        className="aspect-[16/10] w-full object-cover"
                    />
                ) : (
                    <div className="bg-[#0D1422] p-5 text-white sm:p-8">

                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <span className="text-sm font-bold">
                                Your Business
                            </span>

                            <div className="flex gap-3 text-[10px] text-slate-400">
                                <span>Home</span>
                                <span>About</span>
                                <span>Services</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 items-center gap-4 py-8">

                            <div>
                                <span className="text-[9px] uppercase tracking-wider text-blue-300">
                                    Digital Experience
                                </span>

                                <h3 className="mt-3 text-xl font-bold sm:text-3xl">
                                    Build a stronger digital presence.
                                </h3>

                                <div className="mt-4 space-y-2">
                                    <div className="h-1.5 w-full rounded bg-white/20" />
                                    <div className="h-1.5 w-4/5 rounded bg-white/20" />
                                </div>

                                <div className="mt-5 w-fit rounded bg-[#0055FF] px-3 py-2 text-[10px]">
                                    Get Started
                                </div>
                            </div>

                            <div className="flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-slate-800">
                                <LayoutGrid
                                    size={64}
                                    strokeWidth={1}
                                    className="text-blue-300"
                                />
                            </div>

                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            {["Services", "Solutions", "Contact"].map((item) => (
                                <div
                                    key={item}
                                    className="rounded-lg border border-white/10 bg-white/5 p-3 text-center text-[10px]"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                    </div>
                )}

                <div className="grid grid-cols-3 divide-x divide-slate-100 bg-white p-3 sm:p-4">
                    {[
                        { icon: Zap, title: "Performance" },
                        { icon: Smartphone, title: "Responsive" },
                        { icon: Search, title: "SEO Ready" },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center"
                            >
                                <Icon size={16} className="text-[#0055FF]" />

                                <span className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                                    {item.title}
                                </span>
                            </div>
                        );
                    })}
                </div>

            </div>

            <div className="relative mx-auto -mt-1 flex w-[90%] items-center gap-3 rounded-b-xl border border-slate-200 bg-white p-3 shadow-md">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                    <Monitor size={20} />
                </div>

                <div>
                    <p className="text-xs font-bold text-[#101828]">
                        Professional Website Development
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                        Illustrative design concept
                    </p>
                </div>

            </div>
        </div>
    );
};

const WebsiteHero = () => {
    return (
        <section className="overflow-hidden bg-[#F5F7FA]">
            <div className="mx-auto max-w-[1360px] px-5 pb-8 sm:px-8 lg:pb-12">

                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-2 py-5 text-[11px] text-slate-500 sm:py-7 sm:text-xs"
                >
                    <Link to="/" className="hover:text-[#0055FF]">
                        Home
                    </Link>

                    <ChevronRight size={12} />

                    <Link to="/services" className="hover:text-[#0055FF]">
                        Services
                    </Link>

                    <ChevronRight size={12} />

                    <span aria-current="page" className="text-[#0055FF]">
                        Website Development
                    </span>
                </nav>

                <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-8">

                    <div className="min-w-0">

                        <Reveal>
                            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                                Website Design & Development
                            </span>

                            <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">
                                Your website should work as hard as your business.
                            </h1>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">
                                Build a professional digital presence with
                                responsive, fast and user-friendly websites
                                designed around your business goals,
                                customer needs and future growth.
                            </p>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                                <Link
                                    to="/contact"
                                    state={{ service: "Website Development" }}
                                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Discuss Your Website

                                    <ArrowRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const pricingSection =
                                            document.getElementById("website-pricing");

                                        const reducedMotion = window.matchMedia(
                                            "(prefers-reduced-motion: reduce)"
                                        ).matches;

                                        pricingSection?.scrollIntoView({
                                            behavior: reducedMotion ? "instant" : "smooth",
                                            block: "start",
                                        });
                                    }}
                                    className="flex min-h-[46px] items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition hover:border-blue-200 hover:text-[#0055FF]"
                                >
                                    Explore Pricing
                                </button>

                            </div>
                        </Reveal>

                    </div>

                    <Reveal direction="right">
                        <WebsiteMockup />
                    </Reveal>

                </div>

                {/* Capability highlights */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-10 lg:grid-cols-4">

                    {highlights.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal key={item.title} delay={index * 0.06}>
                                <div className="flex h-full items-center gap-2.5 rounded-lg bg-white p-3 sm:p-4">

                                    <Icon
                                        size={19}
                                        className="shrink-0 text-[#0055FF]"
                                    />

                                    <span className="text-[11px] font-semibold leading-snug text-[#475467] sm:text-xs">
                                        {item.title}
                                    </span>

                                </div>
                            </Reveal>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default WebsiteHero;