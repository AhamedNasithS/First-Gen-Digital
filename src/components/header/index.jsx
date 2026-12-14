
import React, {
    useState,
    useEffect,
    useRef,
} from "react";
import {
    Link,
    NavLink,
    useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    ChevronDown,
    Menu,
} from "lucide-react";

import DesktopMegaMenu from "./DesktopMegaMenu";
import MobileMenu from "./MobileMenu";
import { navigation } from "./navigationData";

import logo from "../../components/images/logo.svg";

const Header = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const headerRef = useRef(null);
    const mobileTriggerRef = useRef(null);
    const location = useLocation();

    const closeDesktopMenu = () => {
        setActiveMenu(null)
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const closeMobileMenu = () => {
        setMobileOpen(false);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
        mobileTriggerRef.current?.focus();
    };

    const toggleDesktopMenu = (menu) => {
        setActiveMenu((previous) =>
            previous === menu ? null : menu
        );
    };

    // Close menus whenever route changes.
    useEffect(() => {
        setActiveMenu(null);
        setMobileOpen(false);
    }, [location.pathname]);

    // Handle outside click and Escape key.
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                headerRef.current &&
                !headerRef.current.contains(event.target)
            ) {
                setActiveMenu(null);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setActiveMenu(null);
                setMobileOpen((previous) => {
                    if (previous) {
                        mobileTriggerRef.current?.focus();
                    }
                    return false;
                });
            }
        };

        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, []);

    // Prevent background scrolling while mobile menu is open.
    useEffect(() => {
        if (!mobileOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [mobileOpen]);

    // Reset menu state when switching screen sizes.
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(min-width: 1024px)"
        );

        const handleResize = () => {
            setActiveMenu(null);
            setMobileOpen(false);
        };

        mediaQuery.addEventListener("change", handleResize);

        return () => {
            mediaQuery.removeEventListener(
                "change",
                handleResize
            );
        };
    }, []);

    return (
        <>
            {/* Desktop background overlay */}
            <AnimatePresence>
                {activeMenu && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeDesktopMenu}
                        aria-hidden="true"
                        className="fixed inset-0 z-40 hidden bg-[#101828]/30 backdrop-blur-[4px] lg:block"
                    />
                )}
            </AnimatePresence>

            <header
                ref={headerRef}
                className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white"
            >
                <div className="mx-auto flex h-[66px] max-w-[1360px] items-center justify-between gap-5 px-4 sm:px-8 lg:h-[74px]">

                    {/* Brand Logo */}
                    <Link
                        to="/"
                        onClick={closeDesktopMenu}
                        className="flex shrink-0 items-center"
                    >
                        <div className="flex items-center justify-center rounded-lg md:rounded-xl bg-[#0D1422] pl-1.5 py-1.5 md:pl-2.5 md:py-2.5">
                            <img
                                src={logo}
                                alt="First Gen Digital"
                                className="h-6 w-auto object-contain sm:h-9"
                            />
                        </div>
                    </Link>

                    {/* Desktop navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-1 lg:flex xl:gap-4"
                    >
                        {navigation.map((item) => {
                            if (item.menu) {
                                const isOpen = activeMenu === item.menu;

                                const isActive =
                                    location.pathname.startsWith(
                                        `/${item.menu}`
                                    );

                                return (
                                    <button
                                        key={item.label}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={
                                            isOpen
                                                ? "desktop-mega-menu"
                                                : undefined
                                        }
                                        onClick={() =>
                                            toggleDesktopMenu(item.menu)
                                        }
                                        className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors xl:text-[15px] ${isOpen
                                                ? "bg-[#EEF2FF] text-[#0055FF]"
                                                : isActive
                                                    ? "text-[#0055FF]"
                                                    : "text-[#475467] hover:bg-slate-50 hover:text-[#0055FF]"
                                            }`}
                                    >
                                        {item.label}

                                        <ChevronDown
                                            size={15}
                                            strokeWidth={1.8}
                                            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>
                                );
                            }

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === "/"}
                                    onClick={closeDesktopMenu}
                                    className={({ isActive }) =>
                                        `relative whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors xl:text-[15px] ${isActive
                                            ? "text-[#101828] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-[#0055FF]"
                                            : "text-[#475467] hover:text-[#0055FF]"
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* Desktop contact button */}
                    <Link
                        to="/contact"
                        onClick={closeDesktopMenu}
                        className="hidden shrink-0 items-center justify-center gap-3 rounded-lg bg-[#0055FF] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#0044DD] active:scale-[0.98] lg:flex"
                    >
                        Let's Talk
                        <ArrowRight size={18} />
                    </Link>

                    {/* Mobile toggle */}
                    <button
                        ref={mobileTriggerRef}
                        type="button"
                        onClick={() => {
                            setActiveMenu(null);
                            setMobileOpen(true);
                        }}
                        aria-label="Open navigation"
                        aria-expanded={mobileOpen}
                        aria-controls={
                            mobileOpen ? "mobile-navigation" : undefined
                        }
                        className="flex size-8 md:h-11 md:w-11 items-center justify-center rounded-lg md:rounded-xl border border-slate-200 text-[#101828] transition hover:bg-slate-100 lg:hidden"
                    >
                        <Menu strokeWidth={1.8} className="size-4 md:size-6" />
                    </button>
                </div>

                {/* Desktop mega menu */}
                <AnimatePresence mode="wait">
                    {activeMenu && (
                        <DesktopMegaMenu
                            key={activeMenu}
                            type={activeMenu}
                            onClose={closeDesktopMenu}
                        />
                    )}
                </AnimatePresence>
            </header>

            {/* Mobile navigation */}
            <AnimatePresence>
                {mobileOpen && (
                    <MobileMenu
                        logo={logo}
                        onClose={closeMobileMenu}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;