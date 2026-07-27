"use client";

import { motion } from "framer-motion";
import { whatsappHrefWithMessage } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappHrefWithMessage()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Eccoprime no WhatsApp"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_35px_-8px_rgba(37,211,102,0.7)]"
      style={{ height: 58, width: 58 }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </motion.a>
  );
}
