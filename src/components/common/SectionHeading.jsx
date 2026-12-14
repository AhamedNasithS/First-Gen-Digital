import React from "react";
import Reveal from "./Reveal";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) => {
  return (
    <Reveal
      className={`mb-10 lg:mb-12 ${
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0055FF] ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#101828] md:text-4xl lg:text-[44px]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#64748B] md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;