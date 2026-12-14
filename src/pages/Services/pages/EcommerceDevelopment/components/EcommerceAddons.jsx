
import React from "react";
import { Link } from "react-router-dom";
import {
  Layers,
  ListFilter,
  Tag,
  Heart,
  Star,
  MessageCircle,
  BarChart3,
  Wallet,
  Truck,
  ShoppingCart,
  Boxes,
  Workflow,
  ArrowRight,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const addons = [
  {
    icon: Layers,
    title: "Advanced Product Variants",
    description:
      "Complex product options, combinations and variant-specific pricing.",
  },
  {
    icon: ListFilter,
    title: "Advanced Product Filters",
    description:
      "Custom filters based on product attributes, categories and customer preferences.",
  },
  {
    icon: Tag,
    title: "Coupons & Discounts",
    description:
      "Promotional codes, discount rules and customized offers.",
  },
  {
    icon: Heart,
    title: "Wishlist & Favorites",
    description:
      "Allow customers to save products for future purchases.",
  },
  {
    icon: Star,
    title: "Product Reviews & Ratings",
    description:
      "Customer feedback, product ratings and review moderation.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Notifications",
    description:
      "Automated order confirmations and relevant customer updates.",
  },
  {
    icon: BarChart3,
    title: "Advanced Commerce Analytics",
    description:
      "Track product performance, purchase events and customer journeys.",
  },
  {
    icon: Wallet,
    title: "Multi-Currency Support",
    description:
      "Currency display and supported international payment configurations.",
  },
  {
    icon: Truck,
    title: "Advanced Shipping Integration",
    description:
      "Connect logistics providers, shipment tracking and delivery workflows.",
  },
  {
    icon: ShoppingCart,
    title: "Abandoned Cart Recovery",
    description:
      "Configured reminders for eligible customers who leave purchases incomplete.",
  },
  {
    icon: Boxes,
    title: "Advanced Inventory Management",
    description:
      "Stock alerts, warehouse-level inventory and custom stock workflows.",
  },
  {
    icon: Workflow,
    title: "Custom Business Integrations",
    description:
      "Connect supported CRM, accounting and business management systems.",
  },
];

const EcommerceAddons = () => {
  return (
    <section
      id="ecommerce-addons"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Section heading */}
        <Reveal className="mb-6 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Additional Commerce Features
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Build more functionality as your business grows.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Extend your online store with additional
            functionality and integrations based on
            your evolving commerce requirements.
          </p>

        </Reveal>

        {/* Responsive add-ons grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {addons.map((addon, index) => {
            const Icon = addon.icon;

            return (
              <Reveal
                key={addon.title}
                delay={(index % 3) * 0.07}
                className="h-full"
              >
                <Link
                  to="/contact"
                  state={{
                    service: "E-Commerce Development",
                    addon: addon.title,
                  }}
                  className="group flex h-full min-w-0 flex-col rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-3 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md sm:rounded-xl sm:p-5 lg:flex-row lg:items-start lg:gap-3"
                >

                  {/* Icon */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-100/60 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-10 sm:w-10">

                    <Icon size={19} strokeWidth={1.8} />

                  </div>

                  {/* Content */}
                  <div className="mt-3 flex min-w-0 flex-1 flex-col lg:mt-0">

                    <h3 className="break-words text-xs font-bold leading-snug text-[#101828] sm:text-sm">
                      {addon.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-[1.75] text-[#64748B] sm:text-xs">
                      {addon.description}
                    </p>

                    <div className="mt-auto pt-3">

                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0055FF] sm:text-xs">
                        Get Quote

                        <ArrowRight
                          size={13}
                          className="shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </span>

                    </div>
                  </div>

                </Link>
              </Reveal>
            );
          })}

        </div>

        {/* Information */}
        <Reveal className="mt-6">

          <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-2">

              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[#0055FF]"
              />

              <p className="text-xs leading-[1.8] text-[#64748B]">
                Additional features are quoted based on
                functionality, platform compatibility
                and third-party service requirements.
              </p>

            </div>

            <Link
              to="/contact"
              state={{
                service: "E-Commerce Development",
                requirement: "Custom Commerce Features",
              }}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
            >
              Discuss Custom Requirements

              <ArrowRight size={15} />
            </Link>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default EcommerceAddons;