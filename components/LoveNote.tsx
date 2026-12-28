"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function LoveNote() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-note"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0B0D17] px-4 py-20 text-center sm:px-6"
    >
      {/* Mobile Background (9:16) */}
      <img
        src="/lovenote-bg-mobile.jpg"
        alt="Enchanted Forest Love Note Mobile Background"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover md:hidden"
      />

      {/* Desktop Background (16:9) */}
      <img
        src="/lovenote-bg.jpg"
        alt="Enchanted Forest Love Note Desktop Background"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover md:block"
      />

      {/* Arch Card အလယ်အကွက်အတိအကျထဲ စာသားထည့်ထားသည့်အလွှာ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-[280px] flex-col items-center justify-center px-4 pt-12 pb-6 text-center sm:max-w-[330px] sm:pt-16"
      >
        <Sparkles className="mb-2.5 h-4 w-4 text-[#8A7542]" />

        <p className="font-serif text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5C4B68]">
          {lang === "mm" ? "မင်္ဂလာအမှတ်တရစကား" : "A Note of Love"}
        </p>

        <h2 className="font-script mt-1.5 text-4xl font-normal text-[#3A2B42] sm:text-5xl">
          Love Note
        </h2>

        <div className="my-3.5 flex items-center justify-center gap-2.5">
          <span className="h-[1px] w-8 bg-[#8A7542]/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#8A7542]" />
          <span className="h-[1px] w-8 bg-[#8A7542]/50" />
        </div>

        {lang === "mm" ? (
          <div className="space-y-3 text-[#3A2B42]">
            <p className="text-[12px] leading-[1.9] text-[#3A2B42] sm:text-[13.5px]">
              “လူ့ဘဝခရီးလမ်းမှာ အချစ်ဆုံးလူနဲ့ လက်တွဲခွင့်ရတာ အလှပဆုံး
              ကောင်းချီးမင်္ဂလာပါပဲ။ ကျွန်ုပ်တို့နှစ်ဦး၏ မင်္ဂလာနေ့ရက်မြတ်မှာ
              ပါဝင်ချီးမြှင့်ပေးကြတဲ့ တစ်ဦးချင်းစီတိုင်းကို
              နှလုံးသားထဲက ကျေးဇူးအထူးတင်ရှိပါသည်။”
            </p>

            <p className="pt-2 font-serif text-sm font-semibold tracking-wide text-[#5C4B68]">
              — ရှင်းသန့် &amp; အေးမြတ် —
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-[#3A2B42]">
            <p className="font-serif text-[13px] italic leading-[1.85] text-[#3A2B42] sm:text-[14.5px]">
              “In all the world, there is no heart for me like yours. Thank you
              for sharing in our joy and blessing the beginning of our forever
              together.”
            </p>

            <p className="pt-2 font-serif text-sm font-semibold tracking-wide text-[#5C4B68]">
              — Shin Thant &amp; Aye Myat —
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
