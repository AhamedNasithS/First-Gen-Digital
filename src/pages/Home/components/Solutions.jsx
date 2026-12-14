
import React from "react";
import {
  CheckCircle2,
  Monitor,
  ShoppingCart,
  CalendarDays,
  MessageCircle,
} from "lucide-react";

import Reveal from "../../../components/common/Reveal";

import businessImage from "../../../components/images/home/business-website.webp";
import ecommerceImage from "../../../components/images/home/ecommerce.webp";
import bookingImage from "../../../components/images/home/booking-system.webp";
import whatsappImage from "../../../components/images/home/whatsapp-automation.webp";

const solutions = [
  {
    id: "01",
    icon: Monitor,
    category: "Online Presence",
    title: "Business & Corporate Websites",
    description:
      "Create a strong digital presence with professional websites that communicate your brand, build trust and generate meaningful business opportunities.",
    features: [
      "Professional and responsive design",
      "Search engine optimized architecture",
      "Lead generation and enquiry integration",
    ],
    image: businessImage,
    path: "/solutions/business-websites",
  },
  {
    id: "02",
    icon: ShoppingCart,
    category: "Digital Commerce",
    title: "E-Commerce Platforms",
    description:
      "Launch and scale your online business with a seamless shopping experience, secure payments and powerful management tools.",
    features: [
      "Product and inventory management",
      "Secure payment gateway integrations",
      "Customer and order management",
    ],
    image: ecommerceImage,
    path: "/solutions/ecommerce",
  },
  {
    id: "03",
    icon: CalendarDays,
    category: "Business Operations",
    title: "Appointment & Booking Systems",
    description:
      "Simplify appointments, scheduling and reservations with intuitive booking platforms designed around your business operations.",
    features: [
      "Real-time availability and scheduling",
      "Automated booking confirmations",
      "Centralized appointment management",
    ],
    image: bookingImage,
    path: "/solutions/booking-systems",
  },
  {
    id: "04",
    icon: MessageCircle,
    category: "Connected Workflows",
    title: "WhatsApp & Business Automation",
    description:
      "Connect customer communication with your everyday business workflows through smart automation and integrated digital tools.",
    features: [
      "Automated WhatsApp notifications",
      "Customer communication workflows",
      "Third-party application integrations",
    ],
    image: whatsappImage,
    path: "/solutions/whatsapp-automation",
  },
];

const SolutionCard = ({ item, index }) => {
  const Icon = item.icon;
  const reversed = index % 2 !== 0;

  return (
    <Reveal>
      <article className="grid items-center gap-5 overflow-hidden rounded-xl bg-[#F5F7FA] p-3.5 sm:gap-7 sm:p-6 lg:grid-cols-2 lg:gap-14 lg:rounded-2xl lg:p-10">

        {/* Image: always first on mobile */}
        <div
          className={`group relative order-1 min-w-0 overflow-hidden rounded-lg bg-slate-200 lg:rounded-xl ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-[#0055FF] shadow-sm backdrop-blur-md sm:h-10 sm:w-10">
            <Icon size={18} strokeWidth={1.8} />
          </div>
        </div>

        {/* Content */}
        <div
          className={`order-2 min-w-0 px-0.5 sm:px-0 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >

          <span className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[#0055FF] sm:text-[11px]">
            Solution {item.id}

            <span className="h-1 w-1 rounded-full bg-blue-400" />

            {item.category}
          </span>

          <h3 className="mt-2.5 text-xl font-bold leading-[1.2] tracking-tight text-[#101828] sm:mt-3 sm:text-2xl lg:text-[30px]">
            {item.title}
          </h3>

          <p className="mt-3 text-xs leading-[1.8] text-[#64748B] sm:text-sm lg:text-base">
            {item.description}
          </p>

          <ul className="mt-4 space-y-2.5 sm:mt-5">

            {item.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[11px] leading-relaxed text-[#475467] sm:text-sm"
              >
                <CheckCircle2
                  size={15}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#0055FF]"
                />

                <span>{feature}</span>
              </li>
            ))}

          </ul>

          {/* <Link
            to={item.path}
            className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#0055FF] sm:mt-6 sm:text-sm"
          >
            Explore Solution

            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link> */}

        </div>
      </article>
    </Reveal>
  );
};

const Solutions = () => {
  return (
    <section
      id="solutions"
      className="bg-white py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">

        <Reveal className="mb-6 sm:mb-10">

          <span className="mb-3 inline-flex items-center justify-center w-full gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0055FF] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
            Our Solutions
          </span>

          <h2 className="max-w-[850px] text-[29px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] sm:text-[38px] lg:text-[46px] mx-auto text-center">
            Practical solutions for real-world challenges.
          </h2>

        </Reveal>

        <div className="space-y-4 sm:space-y-6">
          {solutions.map((item, index) => (
            <SolutionCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Solutions;