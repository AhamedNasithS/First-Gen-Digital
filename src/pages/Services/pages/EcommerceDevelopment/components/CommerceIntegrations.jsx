
import React from "react";
import { Link } from "react-router-dom";
import {
  CreditCard,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  Package,
  MapPin,
  Info,
} from "lucide-react";

import Reveal from "../../../../../components/common/Reveal";

const paymentProviders = [
  {
    name: "Razorpay",
    description: "Online payment integration",
  },
  {
    name: "Cashfree",
    description: "Payment gateway option",
  },
  {
    name: "Stripe",
    description: "Supported commerce payments",
  },
  {
    name: "PayPal",
    description: "Online payment option",
  },
];

const paymentFeatures = [
  "UPI, cards and supported payment methods",
  "Payment gateway checkout integration",
  "Payment status synchronization",
  "Order confirmation workflows",
  "Refund and transaction workflows",
  "Cash-on-delivery configuration",
];

const shippingFeatures = [
  "Shipping partner integrations",
  "Delivery charge configuration",
  "Serviceable location validation",
  "Shipment and tracking information",
  "Order fulfillment management",
  "Customer delivery notifications",
];

const fulfillmentSteps = [
  {
    icon: ShoppingCart,
    title: "Order Received",
    description: "Capture order information",
  },
  {
    icon: Package,
    title: "Prepare Shipment",
    description: "Manage fulfillment details",
  },
  {
    icon: Truck,
    title: "Shipping Partner",
    description: "Connect delivery operations",
  },
  {
    icon: MapPin,
    title: "Delivery Tracking",
    description: "Provide shipment updates",
  },
];

const FeatureList = ({ features }) => (
  <ul className="mt-5 space-y-3">

    {features.map((feature) => (
      <li
        key={feature}
        className="flex items-start gap-2 text-xs leading-relaxed text-[#475467] sm:text-sm"
      >
        <CheckCircle2
          size={15}
          className="mt-0.5 shrink-0 text-[#0055FF]"
        />

        {feature}
      </li>
    ))}

  </ul>
);

const IntegrationHeader = ({ icon: Icon, title, description }) => (
  <div>
    <div className="flex items-center gap-3">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0055FF] sm:h-12 sm:w-12">

        <Icon size={23} strokeWidth={1.8} />

      </div>

      <h3 className="text-lg font-bold leading-tight tracking-tight text-[#101828] sm:text-2xl">
        {title}
      </h3>

    </div>

    <p className="mt-4 text-[13px] leading-[1.8] text-[#64748B] sm:text-sm">
      {description}
    </p>
  </div>
);

const CommerceIntegrations = () => {
  return (
    <section
      id="commerce-integrations"
      className="bg-[#F5F7FA] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 max-w-3xl sm:mb-10">

          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Payments & Fulfillment
          </span>

          <h2 className="text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px]">
            Connect the essential tools your store needs.
          </h2>

          <p className="mt-4 text-sm leading-[1.8] text-[#64748B] sm:text-base">
            Integrate supported payment and shipping
            services to create connected commerce
            operations from checkout to delivery.
          </p>

        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">

          {/* Payment integrations */}
          <Reveal className="h-full">

            <article className="flex h-full flex-col rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6 lg:rounded-2xl lg:p-8">

              <IntegrationHeader
                icon={CreditCard}
                title="Payment Integrations"
                description="Connect appropriate payment gateways to support convenient online transactions and order payment workflows."
              />

              {/* Supported integration options */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">

                {paymentProviders.map((provider) => (
                  <div
                    key={provider.name}
                    className="min-w-0 rounded-lg border border-slate-200/50 bg-[#F5F7FA] p-3 transition hover:border-blue-200 sm:p-4"
                  >
                    <h4 className="text-sm font-bold text-[#101828] sm:text-base">
                      {provider.name}
                    </h4>

                    <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500 sm:text-xs">
                      {provider.description}
                    </p>
                  </div>
                ))}

              </div>

              <FeatureList features={paymentFeatures} />

              <div className="mt-auto pt-6">

                <div className="flex items-start gap-2 rounded-lg bg-blue-50/60 p-3 text-[11px] leading-relaxed text-slate-600">

                  <Info size={15} className="shrink-0 text-[#0055FF]" />

                  Payment provider availability, account
                  approval, transaction charges and supported
                  methods depend on the selected provider.

                </div>

              </div>

            </article>

          </Reveal>

          {/* Shipping integrations */}
          <Reveal delay={0.1} className="h-full">

            <article className="flex h-full flex-col rounded-xl border border-slate-200/50 bg-white p-4 sm:p-6 lg:rounded-2xl lg:p-8">

              <IntegrationHeader
                icon={Truck}
                title="Shipping & Fulfillment"
                description="Connect your store with appropriate delivery services and simplify order processing, shipment management and tracking."
              />

              {/* Workflow preview */}
              <div className="mt-5 space-y-2 rounded-lg bg-[#F5F7FA] p-3 sm:p-4">

                {fulfillmentSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className="flex items-center gap-3 rounded-md border border-slate-100 bg-white p-2.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-blue-50 text-[#0055FF]">

                        <Icon size={16} strokeWidth={1.8} />

                      </div>

                      <div className="min-w-0 flex-1">

                        <h4 className="text-[11px] font-semibold text-[#101828] sm:text-xs">
                          {step.title}
                        </h4>

                        <p className="mt-1 text-[10px] text-slate-500">
                          {step.description}
                        </p>

                      </div>

                      <span className="text-[10px] font-semibold text-[#0055FF]">
                        0{index + 1}
                      </span>

                    </div>
                  );
                })}

              </div>

              <FeatureList features={shippingFeatures} />

              <div className="mt-auto pt-6">

                <div className="flex items-start gap-2 rounded-lg bg-blue-50/60 p-3 text-[11px] leading-relaxed text-slate-600">

                  <Info size={15} className="shrink-0 text-[#0055FF]" />

                  Shipping integrations depend on your
                  delivery locations, logistics provider
                  and available API functionality.

                </div>

              </div>

            </article>

          </Reveal>

        </div>

        {/* Consultation link */}
        <Reveal className="mt-7 text-center">

          <Link
            to="/contact"
            state={{
              service: "E-Commerce Development",
              requirement: "Payment & Shipping Integrations",
            }}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-[#0055FF]"
          >
            Discuss Your Integration Requirements

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </Reveal>

      </div>
    </section>
  );
};

export default CommerceIntegrations;