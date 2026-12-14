import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Sent from "../../utils/json/MailSent.json";
import LoadLottie from "../../components/loadLottie";

export default function BookingFormSuccess({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose?.();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex h-screen w-full items-center justify-center bg-black/70">
      <motion.div
        className="relative flex max-h-[90vh] w-11/12 flex-col items-center justify-center rounded-[10px] bg-[#0D1B3A] p-[15px] text-white md:h-[354px] md:w-[548px] md:rounded-[20px]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close success message"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <X size={20} />
        </button>

        <div className="mx-auto flex size-[80px] items-center justify-center md:size-[150px]">
          <LoadLottie animationData={Sent} loop={true} />
        </div>

        <div className="mt-1 text-center">
          <p className="text-[14px] font-bold text-white md:text-[20px]">
            🎉 Thank you for contacting FirstGen Digital!
          </p>

          <p className="mt-1 text-[12px] font-normal text-white/70 md:text-[14px]">
            We've received your request and will reach out within 24 hours.
          </p>
        </div>
      </motion.div>
    </div>
  );
}