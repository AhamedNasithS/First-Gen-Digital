
import React from "react";
import {
  Search,
  LayoutGrid,
  ShoppingBag,
  CreditCard,
  Truck,
  UserRound,
  CheckCircle2,
  Heart,
  Package,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const shoppingSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "Help customers find relevant products through search, categories and organized navigation.",
    preview: "search",
  },
  {
    number: "02",
    icon: LayoutGrid,
    title: "Explore",
    description:
      "Present product information, images, pricing and available options in a clear format.",
    preview: "products",
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "Select",
    description:
      "Allow customers to choose variants, quantities and add products to their shopping cart.",
    preview: "cart",
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Checkout",
    description:
      "Simplify delivery information, payment selection and order confirmation.",
    preview: "checkout",
  },
  {
    number: "05",
    icon: Truck,
    title: "Track Orders",
    description:
      "Provide order details, fulfillment updates and delivery tracking where supported.",
    preview: "tracking",
  },
  {
    number: "06",
    icon: UserRound,
    title: "Reconnect",
    description:
      "Support repeat purchases with customer accounts, wishlists and relevant communications.",
    preview: "account",
  },
];

const JourneyPreview = ({ type }) => {
  return (
    <div
      aria-hidden="true"
      className="mt-4 flex min-h-[90px] items-center rounded-lg border border-slate-100 bg-white p-3 sm:min-h-[110px]"
    >

      {type === "search" && (
        <div className="w-full space-y-2">

          <div className="flex items-center gap-2 rounded-md border border-slate-200 p-2 text-[10px] text-slate-500">
            <Search size={13} className="text-[#0055FF]" />
            Search products...
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["All", "New", "Popular"].map((label) => (
              <span
                key={label}
                className="rounded bg-[#F5F7FA] px-2 py-1 text-[9px] text-slate-600"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      )}

      {type === "products" && (
        <div className="grid w-full grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div key={item}>
              <div className="flex h-12 items-center justify-center rounded bg-slate-100 text-slate-400">
                <Package size={19} strokeWidth={1.3} />
              </div>

              <div className="mt-2 h-1.5 rounded bg-slate-200" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-blue-200" />
            </div>
          ))}
        </div>
      )}

      {type === "cart" && (
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between gap-2">

            <span className="text-[10px] font-medium text-[#101828]">
              Quantity
            </span>

            <div className="flex items-center gap-3 rounded border border-slate-200 px-2 py-1 text-xs text-slate-600">
              <span>−</span>
              <span>1</span>
              <span>+</span>
            </div>

          </div>

          <div className="rounded bg-[#0055FF] py-2 text-center text-[10px] font-semibold text-white">
            Add to Cart
          </div>
        </div>
      )}

      {type === "checkout" && (
        <div className="w-full space-y-2">

          {["Online Payment", "Delivery Details"].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded bg-[#F5F7FA] p-2 text-[10px] text-slate-600"
            >
              <CheckCircle2 size={13} className="text-[#0055FF]" />
              {item}
            </div>
          ))}

          <div className="rounded bg-[#0055FF] py-2 text-center text-[10px] text-white">
            Checkout
          </div>
        </div>
      )}

      {type === "tracking" && (
        <div className="w-full">

          <div className="mb-4 flex items-center gap-2 text-[10px] font-semibold text-[#101828]">
            <Truck size={15} className="text-[#0055FF]" />
            Delivery Status Preview
          </div>

          <div className="flex items-center">
            {[0, 1, 2, 3].map((item) => (
              <React.Fragment key={item}>
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    item < 2 ? "bg-[#0055FF]" : "bg-slate-200"
                  }`}
                />

                {item !== 3 && (
                  <div
                    className={`h-[2px] flex-1 ${
                      item === 0 ? "bg-[#0055FF]" : "bg-slate-200"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-2 flex justify-between text-[8px] text-slate-500">
            <span>Ordered</span>
            <span>Shipped</span>
            <span>Delivered</span>
          </div>
        </div>
      )}

      {type === "account" && (
        <div className="w-full space-y-2">

          {[
            { icon: UserRound, label: "My Profile" },
            { icon: Package, label: "My Orders" },
            { icon: Heart, label: "My Wishlist" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded bg-[#F5F7FA] p-2 text-[10px] text-slate-600"
              >
                <Icon size={13} className="text-[#0055FF]" />
                {item.label}
              </div>
            );
          })}

        </div>
      )}

    </div>
  );
};

const ShoppingExperience = () => {
  return (
    <section
      id="shopping-experience"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mx-auto mb-7 max-w-2xl text-left sm:mb-10 sm:text-center">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Customer Shopping Experience
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Make every step of shopping feel effortless.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            From discovering products to completing
            purchases, every interaction should feel
            simple, connected and intuitive.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">

          {shoppingSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article className="group flex h-full flex-col rounded-xl border border-slate-200/40 bg-[#F5F7FA] p-4 transition-all hover:border-blue-200 hover:shadow-md sm:p-6">

                  <div className="flex items-center justify-between">

                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0055FF] text-xs font-bold text-white">
                      {step.number}
                    </div>

                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-slate-400 transition-colors group-hover:text-[#0055FF]"
                    />

                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#101828] sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.8] text-[#64748B] sm:text-sm">
                    {step.description}
                  </p>

                  <div className="mt-auto">
                    <JourneyPreview type={step.preview} />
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

export default ShoppingExperience;