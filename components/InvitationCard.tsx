"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function InvitationCard() {
  const { lang } = useLanguage();

  return (
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0B0D17] px-3 py-10 sm:px-6 sm:py-16">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl bg-[#0B0D17] shadow-[0_20px_60px_rgba(0,0,0,0.65)] ring-1 ring-[#E2C275]/25 md:max-w-[960px] lg:max-w-[1080px]"
      >
        {/* ================= MOBILE BACKGROUND (9:16) ================= */}
        <img
          src="/invitation-card-mobile.jpg"
          alt="Enchanted Forest Wedding Invitation Card"
          className="absolute inset-0 h-full w-full select-none object-cover md:hidden"
        />

        {/* ================= DESKTOP BACKGROUND (16:9) ================= */}
        <img
          src="/invitation-card-desktop.jpg"
          alt="Enchanted Forest Wedding Invitation Card"
          className="hidden h-auto w-full select-none object-cover md:block"
        />

        {/* Soft Gradient Overlay so text is readable directly on the image without a box */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/35 via-[#0B0D17]/50 to-[#0B0D17]/40 md:bg-[radial-gradient(ellipse_at_center,rgba(11,13,23,0.58)_0%,rgba(11,13,23,0.32)_60%,rgba(11,13,23,0.18)_100%)]" />

        {/* ================= CONTENT OVERLAY (DIRECT ON BACKGROUND) ================= */}
        <div className="relative z-10 flex min-h-[700px] flex-col items-center justify-center px-[12%] pb-[22%] pt-[22%] text-center md:absolute md:inset-0 md:min-h-0 md:px-[18%] md:pb-[10%] md:pt-[14%]">
          {/* Monogram */}
          <div className="mb-4 flex items-center justify-center gap-2.5 md:mb-6">
            <span className="h-[1px] w-7 bg-[#E2C275]/75 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] md:w-12" />
            <span className="font-script text-3xl leading-none text-[#F5DE9B] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:text-4xl">
              S{" "}
              <span className="font-serif text-base italic text-[#FFFDF7] md:text-lg">
                &amp;
              </span>{" "}
              A
            </span>
            <span className="h-[1px] w-7 bg-[#E2C275]/75 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] md:w-12" />
          </div>

          {/* ================= ဖုန်းမှာ အပေါ်/အောက် ၊ လက်တော့မှာ ဘယ်/ညာ ================= */}
          <div className="flex w-full flex-col items-center justify-center gap-5 md:grid md:grid-cols-2 md:items-center md:gap-10">
            {/* ---------- 1. COUPLE & PARENTS (Mobile: အပေါ် ၊ Desktop: ညာ) ---------- */}
            <div className="order-1 flex flex-col items-center justify-center md:order-2 md:border-l md:border-[#E2C275]/45 md:pl-10">
              {lang === "mm" ? (
                <div className="space-y-1.5 text-[#FFFDF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:space-y-2.5">
                  <h2 className="text-[11.5px] font-bold tracking-wide text-[#F5DE9B] sm:text-xs md:text-sm">
                    နှစ်ဖက်မိဘများ နှင့် အတူ
                  </h2>

                  <div className="mx-auto h-[1px] w-8 bg-[#E2C275]/65 md:w-10" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[10px] leading-[1.55] text-[#FFFDF7]/95 sm:text-[10.5px] md:text-xs">
                    <p>ဦးမင်းသိန်း + ဒေါ်ခင်သီတာ တို့၏ ညီ/မောင်၊</p>
                    <p>မောင်ကောင်းခန့်သူ ၏ အစ်ကို</p>
                    <p className="font-semibold text-[#FFFDF7]">
                      ဦးကျော်ဇော + ဒေါ်အေးမြတ်မွန် တို့၏သား
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="text-base font-bold tracking-wide text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-lg md:text-2xl">
                      မောင်ရှင်းသန့်ကိုကို
                    </h3>
                    <p className="text-[9.5px] font-medium text-[#F5DE9B]/90 sm:text-[10px] md:text-xs">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="text-[10px] font-semibold text-[#E2C275] md:text-xs">
                    နှင့်
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[10px] leading-[1.55] text-[#FFFDF7]/95 sm:text-[10.5px] md:text-xs">
                    <p>ဦးသီဟစိုး + ဒေါ်နွယ်နီအောင် တို့၏ညီမ</p>
                    <p className="font-semibold text-[#FFFDF7]">
                      ဦးတင်မောင် + ဒေါ်မေသူဇာ တို့၏ သမီး
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="text-base font-bold tracking-wide text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-lg md:text-2xl">
                      မအေးမြတ်နိုးမင်း
                    </h3>
                    <p className="text-[9.5px] font-medium text-[#F5DE9B]/90 sm:text-[10px] md:text-xs">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="mx-auto max-w-[250px] pt-1 text-[9px] leading-[1.6] text-[#FFFDF7]/90 sm:text-[10px] md:max-w-[300px] md:text-[11.5px]">
                    တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့
                    တက်ရောက်အားပေးကြပါရန် ဖိတ်ကြားအပ်ပါသည်။
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 text-[#FFFDF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:space-y-2.5">
                  <h2 className="font-serif text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5DE9B] sm:text-xs md:text-sm">
                    Together with their parents
                  </h2>

                  <div className="mx-auto h-[1px] w-8 bg-[#E2C275]/65 md:w-10" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[9.5px] leading-[1.5] text-[#FFFDF7]/95 sm:text-[10px] md:text-xs">
                    <p>Brother of U Min Thein &amp; Daw Khin Thidar</p>
                    <p className="font-semibold text-[#FFFDF7]">
                      Son of U Kyaw Zaw &amp; Daw Aye Myat Mon
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="font-script text-3xl font-normal leading-tight text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-4xl md:text-5xl">
                      Shin Thant Ko Ko
                    </h3>
                    <p className="font-serif text-[9.5px] italic text-[#F5DE9B]/90 sm:text-[10px] md:text-xs">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="font-serif text-[10px] italic text-[#E2C275] md:text-xs">
                    and
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[9.5px] leading-[1.5] text-[#FFFDF7]/95 sm:text-[10px] md:text-xs">
                    <p>Sister of U Thiha Soe &amp; Daw Nwe Ni Aung</p>
                    <p className="font-semibold text-[#FFFDF7]">
                      Daughter of U Tin Maung &amp; Daw May Thuzar
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="font-script text-3xl font-normal leading-tight text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-4xl md:text-5xl">
                      Aye Myat Noe Min
                    </h3>
                    <p className="font-serif text-[9.5px] italic text-[#F5DE9B]/90 sm:text-[10px] md:text-xs">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="font-serif mx-auto max-w-[250px] pt-1 text-[10px] italic leading-[1.5] text-[#FFFDF7]/95 sm:text-[10.5px] md:max-w-[300px] md:text-xs">
                    cordially invite you to grace their wedding ceremony with
                    your presence and blessings.
                  </p>
                </div>
              )}
            </div>

            {/* ---------- 2. DATE, TIME & VENUE (Mobile: အောက် ၊ Desktop: ဘယ်) ---------- */}
            <div className="order-2 flex w-full flex-col items-center justify-center border-t border-[#E2C275]/45 pt-4 md:order-1 md:border-t-0 md:pr-10 md:pt-0">
              {lang === "mm" ? (
                <div className="space-y-2.5 text-[#FFFDF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:space-y-4">
                  <div>
                    <p className="flex items-center justify-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#F5DE9B] sm:text-[10px] md:text-xs">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Save The Date</span>
                      <Sparkles className="h-2.5 w-2.5" />
                    </p>
                    <p className="font-serif mt-0.5 text-4xl font-light leading-none text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-5xl md:text-6xl">
                      07
                    </p>
                    <p className="mt-1 text-[10.5px] font-semibold tracking-wide text-[#FFFDF7] sm:text-xs md:text-sm">
                      ဒီဇင်ဘာ • ၂၀၂၆ (တနင်္လာနေ့)
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-10 bg-[#E2C275]/65 md:w-12" />

                  <div className="space-y-0.5 text-[10px] leading-[1.5] text-[#FFFDF7] sm:text-[10.5px] md:text-xs">
                    <p className="font-bold text-[#F5DE9B]">အချိန်</p>
                    <p>နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) ထိ</p>
                  </div>

                  <div className="space-y-0.5 text-[10px] leading-[1.5] text-[#FFFDF7] sm:text-[10.5px] md:text-xs">
                    <p className="font-bold text-[#F5DE9B]">နေရာ</p>
                    <p className="font-semibold text-[#FFFDF7]">Ceremon Ballroom</p>
                    <p className="text-[#FFFDF7]/90">
                      ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။
                    </p>
                  </div>

                  <div className="mx-auto max-w-[235px] border-t border-[#E2C275]/40 pt-2 text-[9px] italic leading-[1.55] text-[#FFFDF7]/90 sm:text-[9.5px] md:max-w-[260px] md:text-[11px]">
                    <p className="font-bold not-italic text-[#F5DE9B]">
                      ရှင်မဿဲခရစ်ဝင် ၁၉:၆
                    </p>
                    <p className="mt-0.5">
                      “ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်။”
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-[#FFFDF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:space-y-4">
                  <div>
                    <p className="font-serif flex items-center justify-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#F5DE9B] sm:text-[10px] md:text-xs">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Save The Date</span>
                      <Sparkles className="h-2.5 w-2.5" />
                    </p>
                    <p className="font-serif mt-0.5 text-4xl font-light leading-none text-[#F5DE9B] drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-5xl md:text-6xl">
                      07
                    </p>
                    <p className="font-serif mt-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FFFDF7] sm:text-xs md:text-sm">
                      December 2026 • Monday
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-10 bg-[#E2C275]/65 md:w-12" />

                  <div className="space-y-0.5 text-[10px] leading-[1.5] text-[#FFFDF7] sm:text-[10.5px] md:text-xs">
                    <p className="font-serif font-bold uppercase tracking-[0.16em] text-[#F5DE9B]">
                      Time
                    </p>
                    <p>9:00 AM – 12:00 PM</p>
                  </div>

                  <div className="space-y-0.5 text-[10px] leading-[1.5] text-[#FFFDF7] sm:text-[10.5px] md:text-xs">
                    <p className="font-serif font-bold uppercase tracking-[0.16em] text-[#F5DE9B]">
                      Venue
                    </p>
                    <p className="font-semibold text-[#FFFDF7]">Ceremon Ballroom</p>
                    <p className="text-[#FFFDF7]/90">
                      Chanayethazan Township, Mandalay.
                    </p>
                  </div>

                  <div className="font-serif mx-auto max-w-[235px] border-t border-[#E2C275]/40 pt-2 text-[9.5px] italic leading-[1.5] text-[#FFFDF7]/90 sm:text-[10px] md:max-w-[260px] md:text-xs">
                    <p className="font-bold not-italic text-[#F5DE9B]">
                      Matthew 19:6
                    </p>
                    <p className="mt-0.5">
                      “What God has joined together, let no one separate.”
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
