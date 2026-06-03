"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl("Hello, I want to discuss a premium tiles, bathware or kitchen enquiry.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Open WhatsApp enquiry"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f51] text-white shadow-glow md:h-16 md:w-16"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}
