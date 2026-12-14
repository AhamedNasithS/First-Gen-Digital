
import React from "react";
import {
  Monitor,
  ShoppingBag,
  Package,
  CreditCard,
  Image as ImageIcon,
  CheckCircle2,
  Search,
  TrendingUp,
  CalendarDays,
  BarChart3,
  Users,
} from "lucide-react";

const PreviewWindow = ({ title, children }) => (
  <div className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">

    <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-[#F5F7FA] px-3 py-3">
      <div className="flex gap-1">
        {[0, 1, 2].map((item) => (
          <span
            key={item}
            className="h-1.5 w-1.5 rounded-full bg-slate-300"
          />
        ))}
      </div>

      <span className="text-[9px] font-semibold text-slate-500 sm:text-[11px]">
        {title}
      </span>

      <span className="rounded bg-blue-50 px-1.5 py-1 text-[8px] font-semibold text-[#0055FF]">
        Concept
      </span>
    </div>

    <div className="p-3 sm:p-4">{children}</div>
  </div>
);

const Skeleton = ({ className = "" }) => (
  <div className={`rounded bg-slate-200 ${className}`} />
);

const WebsitePreview = () => (
  <PreviewWindow title="Website Architecture">

    {/* Website navigation */}
    <div className="flex items-center justify-between gap-2 rounded border border-slate-100 px-2 py-2.5">
      <Skeleton className="h-2 w-12 bg-blue-200" />

      <div className="flex gap-2">
        {[0, 1, 2].map((item) => (
          <Skeleton key={item} className="h-1 w-5" />
        ))}
      </div>
    </div>

    {/* Website hero */}
    <div className="mt-2 grid grid-cols-2 items-center gap-3 rounded bg-[#F5F7FA] p-3 sm:p-4">
      <div>
        <Skeleton className="h-3 w-full bg-blue-200" />
        <Skeleton className="mt-2 h-2 w-4/5" />
        <Skeleton className="mt-2 h-1.5 w-full" />
        <Skeleton className="mt-1 h-1.5 w-2/3" />

        <div className="mt-3 h-4 w-14 rounded bg-[#0055FF]" />
      </div>

      <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-slate-200 text-slate-400">
        <ImageIcon size={28} strokeWidth={1.2} />
      </div>
    </div>

    {/* Website content cards */}
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="rounded border border-slate-100 bg-[#F5F7FA] p-2"
        >
          <div className="h-10 rounded bg-slate-200 sm:h-16" />
          <Skeleton className="mt-2 h-1.5 w-full" />
          <Skeleton className="mt-1 h-1.5 w-2/3" />
        </div>
      ))}
    </div>

    <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-500">
      <Monitor size={13} className="text-[#0055FF]" />
      Responsive website concept
    </div>
  </PreviewWindow>
);

const EcommercePreview = () => (
  <PreviewWindow title="E-Commerce Platform">

    <div className="grid grid-cols-2 gap-3">
      {["Product A", "Product B"].map((product) => (
        <div
          key={product}
          className="rounded-lg border border-slate-200 bg-[#F5F7FA] p-2.5"
        >
          <div className="flex aspect-[16/10] items-center justify-center rounded bg-slate-200 text-slate-400">
            <Package size={30} strokeWidth={1.3} />
          </div>

          <p className="mt-3 text-[11px] font-semibold text-[#101828]">
            {product}
          </p>

          <div className="mt-2 flex items-center justify-between gap-2">
            <Skeleton className="h-2 w-10 bg-blue-200" />

            <span className="rounded bg-emerald-50 px-1.5 py-1 text-[8px] font-medium text-emerald-600">
              In Stock
            </span>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-3 space-y-2">
      {[
        { icon: ShoppingBag, label: "Shopping Cart" },
        { icon: CreditCard, label: "Payment Integration" },
        { icon: Package, label: "Order Management" },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex items-center gap-2 rounded bg-[#F5F7FA] p-2.5"
          >
            <Icon size={15} className="text-[#0055FF]" />

            <span className="flex-1 text-[10px] font-medium text-[#101828] sm:text-xs">
              {item.label}
            </span>

            <CheckCircle2
              size={13}
              className="text-emerald-500"
            />
          </div>
        );
      })}
    </div>
  </PreviewWindow>
);

const ApplicationPreview = () => (
  <PreviewWindow title="Business Management System">

    <div className="grid grid-cols-3 gap-2">
      {["Customers", "Orders", "Reports"].map((item) => (
        <div
          key={item}
          className="rounded-md bg-[#F5F7FA] p-2.5"
        >
          <BarChart3 size={15} className="text-[#0055FF]" />

          <p className="mt-2 text-[10px] font-semibold text-[#101828]">
            {item}
          </p>

          <Skeleton className="mt-2 h-1.5 w-4/5" />
        </div>
      ))}
    </div>

    <div className="mt-4 overflow-hidden rounded-md border border-slate-100">
      <div className="grid grid-cols-[1fr_0.8fr_0.8fr] gap-2 bg-[#F5F7FA] px-2 py-3 text-[9px] font-semibold text-slate-500">
        <span>Module</span>
        <span>Access</span>
        <span>Status</span>
      </div>

      {[
        "Customers",
        "Appointments",
        "Inventory",
        "Reports",
      ].map((item, index) => (
        <div
          key={item}
          className="grid grid-cols-[1fr_0.8fr_0.8fr] items-center gap-2 border-t border-slate-100 px-2 py-3 text-[9px] sm:text-[11px]"
        >
          <span className="font-medium text-[#101828]">
            {item}
          </span>

          <span className="text-slate-500">
            {index % 2 === 0 ? "Admin" : "Team"}
          </span>

          <span className="w-fit rounded bg-blue-50 px-2 py-1 text-[8px] text-[#0055FF]">
            Module
          </span>
        </div>
      ))}
    </div>
  </PreviewWindow>
);

const MarketingPreview = () => (
  <PreviewWindow title="Marketing & SEO Overview">

    <div className="grid grid-cols-3 gap-2">
      {[
        { icon: Search, title: "Search" },
        { icon: TrendingUp, title: "Traffic" },
        { icon: Users, title: "Audience" },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-md bg-[#F5F7FA] p-3"
          >
            <Icon size={16} className="text-[#0055FF]" />

            <p className="mt-2 text-[10px] font-medium text-[#101828]">
              {item.title}
            </p>

            <svg viewBox="0 0 70 25" className="mt-2 w-full">
              <path
                d="M1 23 L15 14 L27 17 L42 7 L55 10 L69 2"
                fill="none"
                stroke="#0055FF"
                strokeWidth="1.7"
              />
            </svg>
          </div>
        );
      })}
    </div>

    <p className="mt-3 text-[10px] text-slate-500">
      Illustrative analytics preview — not actual results.
    </p>
  </PreviewWindow>
);

const SocialPreview = () => (
  <PreviewWindow title="Social Media Content Planner">

    <div className="flex items-center gap-2 text-xs font-semibold text-[#101828]">
      <CalendarDays size={15} className="text-[#0055FF]" />
      Content Schedule
    </div>

    <div className="mt-3 space-y-2">
      {[
        "Educational Content",
        "Product Awareness",
        "Audience Engagement",
      ].map((item, index) => (
        <div
          key={item}
          className="flex items-center gap-2 rounded border border-slate-100 bg-[#F5F7FA] p-2.5"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#0055FF]" />

          <span className="flex-1 text-[10px] font-medium text-[#101828]">
            {item}
          </span>

          <span className="rounded bg-blue-50 px-2 py-1 text-[8px] text-[#0055FF]">
            {["Plan", "Create", "Review"][index]}
          </span>
        </div>
      ))}
    </div>
  </PreviewWindow>
);

const previews = {
  website: WebsitePreview,
  ecommerce: EcommercePreview,
  application: ApplicationPreview,
  marketing: MarketingPreview,
  social: SocialPreview,
};

const ServicePreview = ({ type }) => {
  const Preview = previews[type];

  if (!Preview) return null;

  return (
    <div className="min-w-0 rounded-xl bg-[#F5F7FA] p-2.5 sm:p-4 lg:p-5">
      <Preview />
    </div>
  );
};

export default ServicePreview;