
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ChevronRight,
    ShoppingBag,
    ShoppingCart,
    CreditCard,
    Package,
    Smartphone,
    CheckCircle2,
    Store,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const highlights = [
    { icon: Store, title: "Custom Storefront" },
    { icon: CreditCard, title: "Payment Integration" },
    { icon: Package, title: "Inventory Management" },
    { icon: Smartphone, title: "Mobile Commerce" },
];

const StorefrontPreview = () => {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <div className="relative min-w-0 pb-3 lg:pb-6">

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-blue-100/50 blur-[80px]"
            />

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl">

                {/* Browser navigation */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-[#F5F7FA] px-3 py-3 sm:px-5">

                    <div className="flex gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </div>

                    <span className="text-[10px] font-medium text-slate-500 sm:text-xs">
                        E-Commerce Storefront
                    </span>

                    <ShoppingCart size={16} className="text-[#0055FF]" />

                </div>

                {/* Reuse existing solution image */}
                {!imageFailed ? (
                    <img
                        src={`${process.env.PUBLIC_URL}/images/ecommerce-development/ecommerce.webp`}
                        alt="Illustrative e-commerce storefront and shopping interface"
                        onError={() => setImageFailed(true)}
                        fetchPriority="high"
                        className="aspect-[16/10] w-full object-cover"
                    />
                ) : (
                    <div className="p-3 sm:p-5">

                        <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#101828]">
                                Online Store
                            </span>

                            <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
                                Concept Preview
                            </span>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">

                            {[
                                {
                                    title: "Product Collection",
                                    color: "bg-stone-100",
                                },
                                {
                                    title: "Featured Products",
                                    color: "bg-blue-50",
                                },
                            ].map((product) => (
                                <div
                                    key={product.title}
                                    className="overflow-hidden rounded-lg border border-slate-200"
                                >
                                    <div className={`flex aspect-square items-center justify-center ${product.color}`}>
                                        <ShoppingBag
                                            size={48}
                                            strokeWidth={1}
                                            className="text-slate-400"
                                        />
                                    </div>

                                    <div className="p-3">
                                        <h3 className="text-xs font-semibold text-[#101828]">
                                            {product.title}
                                        </h3>

                                        <div className="mt-2 h-1.5 w-3/4 rounded bg-slate-200" />

                                        <div className="mt-3 rounded bg-[#0055FF] py-2 text-center text-[10px] font-medium text-white">
                                            View Product
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                )}

                {/* Capability indicators */}
                <div className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 p-3">

                    {["Products", "Checkout", "Orders"].map((item) => (
                        <div
                            key={item}
                            className="flex flex-col items-center gap-1.5 text-center"
                        >
                            <CheckCircle2 size={16} className="text-[#0055FF]" />

                            <span className="text-[10px] font-medium text-slate-600">
                                {item}
                            </span>
                        </div>
                    ))}

                </div>
            </div>

            {/* Order preview */}
            <div className="relative ml-auto -mt-2 w-full max-w-[290px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:p-4 lg:absolute lg:-bottom-5 lg:-right-3 lg:w-[52%]">

                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#101828]">
                        Order Summary
                    </h3>

                    <ShoppingCart size={16} className="text-[#0055FF]" />
                </div>

                <div className="mt-3 space-y-2.5">

                    {[
                        "Product Selection",
                        "Delivery Information",
                        "Payment Method",
                    ].map((item) => (
                        <div
                            key={item}
                            className="flex items-center justify-between gap-2 text-[10px] text-slate-500 sm:text-xs"
                        >
                            {item}

                            <CheckCircle2
                                size={13}
                                className="shrink-0 text-emerald-500"
                            />
                        </div>
                    ))}

                </div>

                <div className="mt-4 rounded-md bg-[#0055FF] px-3 py-2.5 text-center text-[11px] font-semibold text-white">
                    Checkout Preview
                </div>

            </div>
        </div>
    );
};

const EcommerceHero = () => {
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
                        E-Commerce Development
                    </span>
                </nav>

                <div className="grid items-center gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-8">

                    <div className="min-w-0">

                        <Reveal>
                            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0055FF] sm:text-xs">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                                E-Commerce Development
                            </span>

                            <h1 className="text-[34px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] min-[390px]:text-[39px] sm:text-[52px] xl:text-[64px]">
                                Build an online store that works for your business.
                            </h1>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#64748B] sm:mt-6 sm:text-lg">
                                Create a seamless digital shopping experience
                                with a modern storefront, connected payments,
                                inventory management and practical tools
                                to support your online business.
                            </p>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">

                                <Link
                                    to="/contact"
                                    state={{ service: "E-Commerce Development" }}
                                    className="group flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0055FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Discuss Your Store

                                    <ArrowRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const section = document.getElementById(
                                            "ecommerce-pricing"
                                        );

                                        const reducedMotion = window.matchMedia(
                                            "(prefers-reduced-motion: reduce)"
                                        ).matches;

                                        section?.scrollIntoView({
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
                        <StorefrontPreview />
                    </Reveal>

                </div>

                {/* Highlights */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-12 lg:grid-cols-4">

                    {highlights.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Reveal key={item.title} delay={index * 0.07} className="h-full">
                                <div className="flex h-full items-center gap-2.5 rounded-lg border border-slate-100 bg-white p-3 sm:p-4">

                                    <Icon
                                        size={19}
                                        className="shrink-0 text-[#0055FF]"
                                    />

                                    <span className="text-[11px] font-semibold leading-snug text-[#475467] sm:text-sm">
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

export default EcommerceHero;