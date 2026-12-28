"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const contacts = [
  {
    role: "THE GROOM",
    roleMm: "သတို့သား",
    nameMm: "မောင်ရှင်းသန့်ကိုကို",
    nameEn: "Mg Shin Thant Ko Ko",
    phoneDisplay: "09-790 123 456",
    phoneHref: "tel:+959790123456",
    viberHref: "viber://chat?number=%2B959790123456",
  },
  {
    role: "THE BRIDE",
    roleMm: "သတို့သမီး",
    nameMm: "မအေးမြတ်နိုးမင်း",
    nameEn: "Ma Aye Myat Noe Min",
    phoneDisplay: "09-790 654 321",
    phoneHref: "tel:+959790654321",
    viberHref: "viber://chat?number=%2B959790654321",
  },
];

export default function ContactUs() {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B0D17] px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Mobile Background Image (9:16) */}
      <img
        src="/venue-bg-mobile.jpg"
        alt="Contact Background Mobile"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-80 md:hidden"
      />

      {/* Desktop Background Image (16:9) */}
      <img
        src="/venue-bg.jpg"
        alt="Contact Background Desktop"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover opacity-80 md:block"
      />

      {/* Soft Dark Gradient Overlay so text & glass card stand out */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/80 via-[#0B0D17]/50 to-[#0B0D17]/85" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          <p className="font-serif inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E2C275]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>GET IN TOUCH</span>
            <Sparkles className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-script mt-2 text-5xl font-normal text-[#F5DE9B] sm:text-6xl">
            {lang === "mm" ? "ဆက်သွယ်ရန်" : "Contact Us"}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#FFFDF7]/90 sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာပွဲနှင့် ပတ်သက်၍ မေးမြန်းစုံစမ်းလိုပါက မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်"
              : "For any inquiries regarding the wedding celebration, please feel free to reach out directly to the couple"}
          </p>
        </motion.div>

        {/* Fantasy Translucent Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#E2C275]/45 bg-[#0B0D17]/60 px-6 py-10 shadow-[0_22px_55px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-10 sm:py-12"
        >
          {/* Delicate Gold Inner Border */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#E2C275]/25" />

          {/* Corner Gold Accents */}
          <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#F5DE9B]/65" />
          <span className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#F5DE9B]/65" />
          <span className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#F5DE9B]/65" />
          <span className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#F5DE9B]/65" />

          {/* Top Header */}
          <div className="relative z-10 mb-8 text-center sm:mb-10">
            <p className="font-serif text-lg font-light tracking-[0.22em] text-[#F5DE9B] sm:text-2xl">
              SHIN THANT{" "}
              <span className="text-sm italic text-[#E2C275]">&amp;</span> AYE
              MYAT
            </p>
            <div className="mx-auto mt-3 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#E2C275]/75" />
              <Sparkles className="h-3.5 w-3.5 text-[#E2C275]" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#E2C275]/75" />
            </div>
            <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E2C275]/90">
              07 . 12 . 2026 • MANDALAY
            </p>
          </div>

          {/* 2-Column Contacts */}
          <div className="relative z-10 grid grid-cols-1 gap-8 divide-y divide-[#E2C275]/25 sm:grid-cols-2 sm:gap-8 sm:divide-x sm:divide-y-0">
            {contacts.map((person) => (
              <div
                key={person.role}
                className="pt-7 text-center first:pt-0 sm:px-4 sm:pt-0"
              >
                <p className="font-serif text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E2C275]">
                  {person.role}
                </p>
                {lang === "mm" && (
                  <span className="mt-1.5 inline-block rounded-full border border-[#E2C275]/35 bg-[#E2C275]/10 px-3 py-0.5 text-[10.5px] font-medium text-[#F5DE9B]">
                    {person.roleMm}
                  </span>
                )}

                <h3 className="font-serif mt-3 text-xl font-semibold tracking-wide text-[#FFFDF7] sm:text-2xl">
                  {lang === "mm" ? person.nameMm : person.nameEn}
                </h3>

                <p className="mt-1.5 font-mono text-sm font-medium tracking-wider text-[#F5DE9B]">
                  {person.phoneDisplay}
                </p>

                <div className="mt-5 flex items-center justify-center gap-3">
                  <a
                    href={person.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#E2C275] via-[#F5DE9B] to-[#E2C275] px-4 py-2.5 text-xs font-bold text-[#0B0D17] shadow-[0_6px_18px_rgba(226,194,117,0.3)] transition hover:brightness-110 active:scale-95"
                  >
                    <Phone size={13} />
                    <span>{lang === "mm" ? "ဖုန်းခေါ်ရန်" : "Call"}</span>
                  </a>

                  <a
                    href={person.viberHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E2C275]/65 bg-[#0B0D17]/60 px-4 py-2.5 text-xs font-medium text-[#F5DE9B] transition hover:border-[#F5DE9B] hover:bg-[#E2C275]/15 active:scale-95"
                  >
                    <MessageCircle size={13} className="text-[#E2C275]" />
                    <span>Viber</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
