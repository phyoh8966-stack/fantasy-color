"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Clock,
  Navigation,
  Send,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import RSVP from "./RSVP";

export default function VenueAndRSVP() {
  const { lang } = useLanguage();
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Chanayethazan+Township+Mandalay";

  return (
    <section
      id="venue"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0B0D17] px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Mobile Background (9:16) */}
      <img
        src="/venue-bg-mobile.jpg"
        alt="Enchanted Forest Glasshouse Venue Mobile Background"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-85 md:hidden"
      />

      {/* Desktop Background (16:9) */}
      <img
        src="/venue-bg.jpg"
        alt="Enchanted Forest Glasshouse Venue Desktop Background"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover opacity-85 md:block"
      />

      {/* Soft Gradient Overlay for Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/75 via-[#0B0D17]/50 to-[#0B0D17]/80" />

      {/* Centered Content Directly on Background (Same on Mobile & Desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-[380px] flex-col items-center text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
      >
        {/* Header Tag */}
        <p className="font-serif flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E2C275]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "mm"
              ? "နေရာနှင့် စာရင်းပေးသွင်းရန်"
              : "Venue, Map & RSVP"}
          </span>
          <Sparkles className="h-3.5 w-3.5" />
        </p>

        {/* Circular Venue Preview Image */}
        <div className="relative mt-6 h-44 w-44 rounded-full border-2 border-[#E2C275]/80 p-1.5 shadow-[0_0_30px_rgba(226,194,117,0.3)] sm:h-48 sm:w-48">
          <div className="h-full w-full overflow-hidden rounded-full bg-[#0B0D17]/60">
            <img
              src="/venue.jpg"
              alt="Ceremon Ballroom"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = "0";
              }}
            />
          </div>
        </div>

        {/* Venue Title */}
        <h2 className="font-script mt-6 text-5xl font-normal text-[#F5DE9B] drop-shadow-[0_3px_14px_rgba(0,0,0,0.95)]">
          Ceremon Ballroom
        </h2>

        {/* Location & Details Directly on Background */}
        <div className="mt-3 space-y-2 text-sm text-[#FFFDF7]/95">
          <p className="flex items-center justify-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#E2C275]" />
            <span>
              {lang === "mm"
                ? "ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့"
                : "Chanayethazan Township, Mandalay"}
            </span>
          </p>

          <div className="mx-auto my-3.5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#E2C275]/80 to-transparent" />

          <p className="flex items-center justify-center gap-1.5 text-xs sm:text-sm">
            <Calendar className="h-3.5 w-3.5 text-[#E2C275]" />
            <span>
              {lang === "mm"
                ? "ဒီဇင်ဘာ ၇ ရက်၊ ၂၀၂၆ (တနင်္လာနေ့)"
                : "December 7, 2026 • Monday"}
            </span>
          </p>
          <p className="flex items-center justify-center gap-1.5 text-xs sm:text-sm">
            <Clock className="h-3.5 w-3.5 text-[#E2C275]" />
            <span>
              {lang === "mm"
                ? "နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) ထိ"
                : "9:00 AM – 12:00 PM"}
            </span>
          </p>
        </div>

        {/* Action Pill Buttons */}
        <div className="mt-8 flex w-full max-w-[300px] flex-col gap-3">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E2C275]/80 bg-[#0B0D17]/55 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5DE9B] backdrop-blur-sm transition duration-300 hover:border-[#F5DE9B] hover:bg-[#E2C275]/20"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>
              {lang === "mm" ? "မြေပုံကြည့်ရန် (View Map)" : "View Map"}
            </span>
          </a>

          {/* နှိပ်လိုက်ရင် components/RSVP.tsx ကို အပေါ်မှာ ဖွင့်ပေးမည် */}
          <button
            type="button"
            onClick={() => setIsRsvpOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E2C275] via-[#F5DE9B] to-[#E2C275] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0D17] shadow-[0_6px_22px_rgba(226,194,117,0.4)] transition duration-300 hover:brightness-110 active:scale-95"
          >
            <Send className="h-3.5 w-3.5" />
            <span>
              {lang === "mm" ? "တက်ရောက်မည် (RSVP)" : "RSVP Now"}
            </span>
          </button>
        </div>
      </motion.div>

      {/* RSVP Pop-up Modal (Page မပြောင်းဘဲ ဒီနေရာမှာပဲ ပွင့်မယ်) */}
      <RSVP isOpen={isRsvpOpen} onClose={() => setIsRsvpOpen(false)} />
    </section>
  );
}
