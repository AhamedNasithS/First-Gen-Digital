
import React from "react";
import {
  Package,
  ShoppingCart,
  Boxes,
  Users,
  BarChart3,
  Settings,
  LayoutDashboard,
  CheckCircle2,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const managementFeatures = [
  {
    icon: Package,
    title: "Product Management",
    description:
      "Create and manage products, categories, variants, pricing and product information.",
  },
  {
    icon: ShoppingCart,
    title: "Order Management",
    description:
      "Review incoming orders, payment information, fulfillment and order status updates.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    description:
      "Organize stock information, product availability and inventory updates.",
  },
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Manage customer profiles, purchase history and relevant business communication.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description:
      "Review available sales, product and customer data through structured reports.",
  },
  {
    icon: Settings,
    title: "Store Settings",
    description:
      "Configure supported payment methods, delivery options and store preferences.",
  },
];

// Illustrative data only, not real customer records.
const sampleOrders = [
  {
    id: "DEMO-001",
    customer: "Sample Customer A",
    payment: "Paid",
    status: "Processing",
  },
  {
    id: "DEMO-002",
    customer: "Sample Customer B",
    payment: "Paid",
    status: "Shipped",
  },
  {
    id: "DEMO-003",
    customer: "Sample Customer C",
    payment: "Pending",
    status: "Awaiting Payment",
  },
  {
    id: "DEMO-004",
    customer: "Sample Customer D",
    payment: "Paid",
    status: "Delivered",
  },
];

const overviewModules = [
  { icon: Package, title: "Products", detail: "Catalog Management" },
  { icon: ShoppingCart, title: "Orders", detail: "Order Operations" },
  { icon: Users, title: "Customers", detail: "Customer Records" },
];

const PaymentStatus = ({ status }) => (
  <span
    className={`inline-block rounded-md px-2 py-1 text-[10px] font-semibold ${
      status === "Paid"
        ? "bg-emerald-50 text-emerald-700"
        : "bg-amber-50 text-amber-700"
    }`}
  >
    {status}
  </span>
);

const AdminDashboard = () => {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-white p-3 text-[#101828] shadow-2xl sm:p-6 lg:p-8">

      {/* Dashboard heading */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">

        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#0055FF] sm:text-xs">
            Store Administration
          </span>

          <h3 className="mt-1 text-lg font-bold tracking-tight sm:text-2xl">
            Operational Overview
          </h3>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF]">
          <LayoutDashboard size={21} />
        </div>

      </div>

      {/* Overview cards */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">

        {overviewModules.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-lg border border-slate-100 bg-[#F5F7FA] p-2.5 sm:p-5"
            >
              <Icon
                size={20}
                strokeWidth={1.8}
                className="text-[#0055FF]"
              />

              <h4 className="mt-3 break-words text-xs font-bold sm:text-lg">
                {item.title}
              </h4>

              <p className="mt-1 text-[9px] leading-relaxed text-slate-500 sm:text-xs">
                {item.detail}
              </p>
            </div>
          );
        })}

      </div>

      {/* Orders heading */}
      <div className="mb-3 mt-6 flex items-center justify-between gap-2">

        <h4 className="text-xs font-bold sm:text-sm">
          Order Management Preview
        </h4>

        <span className="rounded bg-blue-50 px-2 py-1 text-[9px] font-semibold text-[#0055FF]">
          Sample Data
        </span>

      </div>

      {/* Desktop order table */}
      <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block">

        <table className="w-full table-fixed text-left">

          <thead className="bg-[#F5F7FA]">
            <tr>
              {["Order ID", "Customer", "Payment", "Order Status"].map(
                (heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="p-3 text-xs font-semibold text-slate-500 lg:p-4"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {sampleOrders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-slate-100 transition-colors hover:bg-slate-50"
              >
                <td className="p-3 text-xs font-semibold text-[#0055FF] lg:p-4">
                  {order.id}
                </td>

                <td className="p-3 text-xs text-[#475467] lg:p-4">
                  {order.customer}
                </td>

                <td className="p-3 lg:p-4">
                  <PaymentStatus status={order.payment} />
                </td>

                <td className="p-3 text-xs text-slate-600 lg:p-4">
                  {order.status}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Mobile order cards */}
      <div className="space-y-2 md:hidden">

        {sampleOrders.slice(0, 3).map((order) => (
          <div
            key={order.id}
            className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3"
          >

            <div className="flex items-center justify-between gap-2">

              <span className="text-[11px] font-bold text-[#0055FF]">
                {order.id}
              </span>

              <PaymentStatus status={order.payment} />

            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-slate-600">

              <span>{order.customer}</span>

              <span className="font-medium">
                {order.status}
              </span>

            </div>
          </div>
        ))}

      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
        Illustrative administration dashboard.
        All displayed orders are fictional sample data.
      </p>

    </div>
  );
};

const StoreManagement = () => {
  return (
    <section
      id="store-management"
      className="bg-white lg:bg-[#0D1422]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 lg:py-24">

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0D1422] p-4 text-white sm:p-7 lg:rounded-none lg:p-0">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-700/15 blur-[100px]"
          />

          <Reveal className="mb-7 max-w-3xl lg:mb-12">

            <span className="mb-3 inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-blue-200 sm:text-xs">
              E-Commerce Administration
            </span>

            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[38px] lg:text-[46px]">
              Manage your business from one connected environment.
            </h2>

            <p className="mt-4 text-[13px] leading-[1.85] text-slate-400 sm:text-base">
              Go beyond the customer-facing storefront.
              Manage everyday commerce operations with
              administration tools designed around
              your business requirements.
            </p>

          </Reveal>

          {/* Dashboard */}
          <Reveal>
            <AdminDashboard />
          </Reveal>

          {/* Management modules */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-5">

            {managementFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >
                  <article className="group h-full min-w-0 rounded-lg border border-white/5 bg-white/[0.06] p-3 transition-colors hover:border-blue-500/30 hover:bg-white/10 sm:rounded-xl sm:p-6">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-3 text-xs font-semibold leading-snug text-white sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-[1.75] text-slate-400 sm:text-sm">
                      {item.description}
                    </p>

                  </article>
                </Reveal>
              );
            })}

          </div>

          <Reveal className="mt-6">
            <div className="flex items-start gap-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">

              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              Administration modules can be customized
              based on your store, business model and
              operational requirements.

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default StoreManagement;