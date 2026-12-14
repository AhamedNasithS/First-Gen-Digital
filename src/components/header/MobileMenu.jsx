
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    ChevronDown,
    ChevronRight,
    ArrowRight,
    MessageCircle,
    Code2,
    Mail,
} from "lucide-react";
import {
    mobileNavigation,
    megaMenuData,
} from "./navigationData";

const MobileMenu = ({ onClose, logo }) => {
    const location = useLocation();
    const [expandedMenu, setExpandedMenu] = useState(null);

    const toggleAccordion = (menu) => {
        setExpandedMenu((previous) =>
            previous === menu ? null : menu
        );
    };

    return (
        <motion.aside
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex h-[100dvh] w-full flex-col bg-white lg:hidden"
        >
            {/* Mobile header */}
            <div className="flex items-center justify-between border-b border-slate-200 p-3 md:px-5 md:py-5">
                <Link
                    to="/"
                    onClick={onClose}
                    className="flex shrink-0 items-center"
                >
                    <div className="flex items-center justify-center rounded-lg md:rounded-xl bg-[#0D1422] pl-1.5 py-1.5 md:pl-2.5 md:py-2.5">
                        <img
                            src={logo}
                            alt="First Gen Digital"
                            className="h-6 w-auto object-contain sm:h-9 lg:h-10"
                        />
                    </div>
                </Link>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation"
                    className="rounded-lg p-1 text-[#101828] transition hover:bg-slate-100"
                >
                    <X className="size-4 md:size-6" />
                </button>
            </div>

            {/* Scrollable navigation */}
            <div
                className="flex-1 overflow-y-auto overscroll-contain px-3 py-2 md:px-5 md:py-4"
                data-lenis-prevent
            >
                <nav className="space-y-2">
                    {mobileNavigation.map((item) => {
                        const Icon = item.icon;
                        const isExpanded = expandedMenu === item.menu;

                        const isActive = item.path
                            ? item.path === "/"
                                ? location.pathname === "/"
                                : location.pathname.startsWith(item.path)
                            : location.pathname.startsWith(`/${item.menu}`);

                        if (item.menu) {
                            const menuItems = megaMenuData[item.menu].flatMap(
                                (group) => group.items
                            );

                            return (
                                <div
                                    key={item.label}
                                    className="overflow-hidden rounded-xl"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isExpanded}
                                        onClick={() => toggleAccordion(item.menu)}
                                        className={`flex w-full items-center justify-between rounded-xl px-2 py-2 md:px-4 md:py-4 font-semibold transition ${isExpanded || isActive
                                                ? "bg-[#F0F2F5] text-[#0055FF]"
                                                : "text-[#101828] hover:bg-slate-50"
                                            }`}
                                    >
                                        <span className="flex items-center gap-4">
                                            <Icon
                                                size={21}
                                                className={
                                                    isExpanded || isActive
                                                        ? "text-[#0055FF]"
                                                        : "text-slate-500"
                                                }
                                            />
                                            {item.label}
                                        </span>

                                        <ChevronDown
                                            size={18}
                                            className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden bg-[#F6F8FA]"
                                            >
                                                <div className="ml-4 border-l-2 border-blue-200 py-2 pl-4 pr-3">
                                                    {menuItems.map((subItem) => {
                                                        const isSubActive =
                                                            location.pathname === subItem.path;

                                                        return (
                                                            <Link
                                                                key={subItem.path}
                                                                to={subItem.path}
                                                                onClick={onClose}
                                                                className={`flex items-center gap-3 rounded-lg px-2 py-3.5 text-sm leading-relaxed transition ${isSubActive
                                                                        ? "font-semibold text-[#0055FF]"
                                                                        : "text-slate-600 hover:text-[#0055FF]"
                                                                    }`}
                                                            >
                                                                <span
                                                                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${isSubActive
                                                                            ? "bg-[#0055FF]"
                                                                            : "bg-slate-300"
                                                                        }`}
                                                                />

                                                                {subItem.title}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`flex items-center justify-between rounded-xl px-3 py-3 md:px-4 md:py-4 font-semibold transition ${isActive
                                        ? "bg-[#EEF2FF] text-[#0055FF]"
                                        : "text-[#101828] hover:bg-slate-50"
                                    }`}
                            >
                                <span className="flex items-center gap-4">
                                    <Icon
                                        size={21}
                                        className={
                                            isActive
                                                ? "text-[#0055FF]"
                                                : "text-slate-500"
                                        }
                                    />

                                    {item.label}
                                </span>

                                {item.path !== "/" && (
                                    <ChevronRight
                                        size={18}
                                        className="text-slate-500"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Promotional card */}
                <div className="relative mt-3 md:mt-5 overflow-hidden rounded-lg md:rounded-xl bg-[#0D1422] p-3 md:p-5 text-white">
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />

                    <div className="relative">
                        <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-blue-300">
                            Your Technology Partner
                        </p>

                        <h3 className="mt-1 md:mt-2 text-base md:text-lg font-semibold leading-snug">
                            Building digital experiences that move
                            businesses forward.
                        </h3>
                    </div>
                </div>
            </div>

            {/* Bottom contact actions */}
            <div className="shrink-0 space-y-3 border-t border-slate-200 bg-white px-5 py-5">
                <Link
                    to="/contact"
                    onClick={onClose}
                    className="flex items-center justify-center gap-3 rounded-xl bg-[#0055FF] px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700"
                >
                    Let's Talk
                    <ArrowRight size={20} />
                </Link>

                <a
                    href="https://wa.me/919884322302"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 font-semibold text-[#101828] transition hover:bg-slate-100"
                >
                    <MessageCircle
                        size={22}
                        className="text-[#25D366]"
                    />
                    Connect on WhatsApp
                </a>

                <div className="flex items-center justify-between gap-2 pt-2 text-slate-500">
                    <div className="flex items-center gap-5">
                        <Code2 size={19} />

                        <a
                            href="mailto:fisttgendigital2026@gmail.com"
                            aria-label="Email First Gen Digital"
                        >
                            <Mail size={19} />
                        </a>
                    </div>

                    <span className="text-xs font-medium">
                        firstgendigital.in
                    </span>
                </div>
            </div>
        </motion.aside>
    );
};

export default MobileMenu;