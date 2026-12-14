
import React from "react";
import {
  Store,
  ShoppingCart,
  Workflow,
  Smartphone,
  CreditCard,
  Layers,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const benefits = [
  {
    icon: Store,
    title: "Professional Storefront",
    description:
      "Present your products through a thoughtfully designed storefront aligned with your brand and business requirements.",
  },
  {
    icon: ShoppingCart,
    title: "Seamless Customer Journey",
    description:
      "Help customers discover products, compare options and complete purchases through intuitive shopping experiences.",
  },
  {
    icon: Workflow,
    title: "Connected Business Operations",
    description:
      "Manage products, inventory, orders and customer information through connected commerce tools.",
  },
  {
    icon: Smartphone,
    title: "Mobile Shopping Experience",
    description:
      "Create responsive shopping experiences that make browsing and purchasing convenient across devices.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment Integration",
    description:
      "Connect supported payment gateways and offer convenient payment methods based on your business needs.",
  },
  {
    icon: Layers,
    title: "Scalable Commerce Platform",
    description:
      "Build a flexible digital foundation that supports additional products, features and integrations as your business grows.",
  },
];

const EcommerceBenefits = () => {
  return (
    <section
      id="ecommerce-benefits"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        {/* Responsive heading */}
        <Reveal className="mb-6 grid items-end gap-4 lg:mb-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">

          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
              Why E-Commerce Matters
            </span>

            <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
              More than a store. A complete digital commerce experience.
            </h2>

            <p className="text-sm leading-[1.8] text-[#64748B] sm:text-base">
              A successful online store brings together
              product presentation, customer experience,
              payments and everyday business operations.
            </p>
          </div>

        </Reveal>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article className="group flex h-full items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FA] p-4 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg sm:flex-col sm:gap-0 sm:p-6 lg:p-7">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100/60 text-[#0055FF] transition-colors group-hover:bg-[#0055FF] group-hover:text-white sm:h-12 sm:w-12">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  <div className="min-w-0 sm:mt-4">

                    <h3 className="text-sm font-bold leading-snug text-[#101828] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                      {item.description}
                    </p>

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

export default EcommerceBenefits;
