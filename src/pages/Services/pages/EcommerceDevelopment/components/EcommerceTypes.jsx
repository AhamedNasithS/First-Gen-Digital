
import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Store,
  Boxes,
  Code2,
  ArrowRight,
  CheckCircle2,
  Package,
  Users,
  Tag,
  Layers,
  Workflow,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const commerceTypes = [
  {
    number: "01",
    icon: ShoppingBag,
    category: "Retail Commerce",
    title: "Retail & Product Stores",
    description:
      "Sell physical products online through an organized storefront with convenient product discovery, checkout and order management.",
    features: [
      "Product and category management",
      "Product variants and filters",
      "Shopping cart and checkout",
      "Inventory and order management",
    ],
    preview: [
      { icon: Package, label: "Product Catalog", detail: "Products & categories" },
      { icon: Tag, label: "Product Variants", detail: "Sizes & options" },
      { icon: ShoppingBag, label: "Shopping Cart", detail: "Purchase experience" },
    ],
  },
  {
    number: "02",
    icon: Store,
    category: "Brand Commerce",
    title: "Direct-to-Consumer Stores",
    description:
      "Create a brand-focused shopping experience that helps your business connect directly with customers.",
    features: [
      "Custom branded storefront",
      "Product storytelling",
      "Customer accounts",
      "Marketing and analytics integration",
    ],
    preview: [
      { icon: Store, label: "Brand Storefront", detail: "Custom experience" },
      { icon: Users, label: "Customer Accounts", detail: "Direct relationships" },
      { icon: Tag, label: "Offers & Promotions", detail: "Flexible campaigns" },
    ],
  },
  {
    number: "03",
    icon: Boxes,
    category: "Business Commerce",
    title: "Wholesale & B2B Commerce",
    description:
      "Simplify business purchasing and wholesale operations through tailored commerce workflows and ordering tools.",
    features: [
      "Bulk product ordering",
      "Customer-specific pricing",
      "Business account management",
      "Quotation and enquiry workflows",
    ],
    preview: [
      { icon: Boxes, label: "Bulk Orders", detail: "Quantity-based purchases" },
      { icon: Users, label: "Business Accounts", detail: "Customer management" },
      { icon: Tag, label: "Flexible Pricing", detail: "Pricing rules" },
    ],
  },
  {
    number: "04",
    icon: Code2,
    category: "Custom Commerce",
    title: "Custom E-Commerce Platforms",
    description:
      "Build an online commerce platform around unique business models, specialized workflows and custom functionality.",
    features: [
      "Business-specific architecture",
      "Custom checkout workflows",
      "Third-party integrations",
      "Flexible administration tools",
    ],
    preview: [
      { icon: Layers, label: "Custom Modules", detail: "Business requirements" },
      { icon: Workflow, label: "Connected Workflows", detail: "API integrations" },
      { icon: Code2, label: "Custom Architecture", detail: "Flexible development" },
    ],
  },
];

const CommercePreview = ({ items }) => (
  <div className="rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-3 sm:p-4">

    <div className="mb-3 flex items-center justify-between gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
        Platform Capabilities
      </span>

      <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
        Concept
      </span>
    </div>

    <div className="space-y-2">

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex items-center gap-2.5 rounded-md bg-white p-2.5 sm:p-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-blue-50 text-[#0055FF]">
              <Icon size={16} strokeWidth={1.8} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#101828] sm:text-xs">
                {item.label}
              </p>

              <p className="mt-1 text-[10px] text-slate-500">
                {item.detail}
              </p>
            </div>

            <CheckCircle2
              size={14}
              className="shrink-0 text-[#0055FF]"
            />

          </div>
        );
      })}

    </div>
  </div>
);

const EcommerceTypes = () => {
  return (
    <section
      id="ecommerce-types"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            E-Commerce Solutions
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Different products. Different commerce requirements.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Choose a commerce development approach
            that aligns with your products, customers
            and business model.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">

          {commerceTypes.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.number}
                delay={(index % 2) * 0.1}
                className="h-full"
              >
                <article className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200/40 bg-white p-4 transition-shadow hover:shadow-lg sm:p-6 lg:rounded-2xl lg:p-8">

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#0055FF]">
                        {item.number}
                      </span>

                      <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
                      <Icon size={19} />
                    </div>

                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-[#101828] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-[1.8] text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0055FF]"
                        />

                        {feature}
                      </li>
                    ))}

                  </ul>

                  <div className="mt-auto pt-6">
                    <CommercePreview items={item.preview} />

                    <Link
                      to="/contact"
                      state={{
                        service: "E-Commerce Development",
                        commerceType: item.title,
                      }}
                      className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#0055FF] sm:text-sm"
                    >
                      Discuss Your Requirements

                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default EcommerceTypes;