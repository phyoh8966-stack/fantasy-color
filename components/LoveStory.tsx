"use client";

import { motion } from "framer-motion";
import { BookOpen, Heart, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

type Chapter = {
  id: number;
  roman: string;
  dateMm: string;
  dateEn: string;
  titleMm: string;
  titleEn: string;
  descMm: string;
  descEn: string;
  image: string;
};

const chapters: Chapter[] = [
  {
    id: 1,
    roman: "I",
    dateMm: "မတ်လ • ၂၀၂၂",
    dateEn: "March 2022",
    titleMm: "ပထမဆုံး ဆုံတွေ့ခြင်း",
    titleEn: "The First Meeting",
    descMm:
      "မိတ်ဆွေတစ်ဦး၏ ပွဲလေးတစ်ခုတွင် အမှတ်မထင် စတင်တွေ့ဆုံခဲ့ကြပြီး စကားလုံးများစွာဖြင့် ရင်းနှီးခဲ့ကြပါသည်။",
    descEn:
      "Our paths crossed unexpectedly at a friend's gathering, where a simple conversation sparked the beginning of something unforgettable.",
    image: "/story-1.jpg",
  },
  {
    id: 2,
    roman: "II",
    dateMm: "အောက်တိုဘာ • ၂၀၂၂",
    dateEn: "October 2022",
    titleMm: "ချစ်သူဘဝ စတင်ခြင်း",
    titleEn: "Falling in Love",
    descMm:
      "မိုးဖွဲလေးများကျနေသည့် ညနေခင်းတစ်ခုတွင် အတူထိုင်ရင်း ဘဝခရီးကို အတူလျှောက်လှမ်းရန် ဆုံးဖြတ်ခဲ့ကြပါသည်။",
    descEn:
      "On a quiet rainy evening, we decided to walk hand in hand and turn our friendship into a timeless love story.",
    image: "/story-2.jpg",
  },
  {
    id: 3,
    roman: "III",
    dateMm: "ဖေဖော်ဝါရီ • ၂၀၂၆",
    dateEn: "February 2026",
    titleMm: "လက်ထပ်ခွင့်တောင်းခြင်း",
    titleEn: "The Proposal",
    descMm:
      "ကြယ်ရောင်တွေ လက်နေသည့် ညတစ်ညတွင် တစ်သက်တာ လက်တွဲဖော်အဖြစ် အတူရှိသွားရန် ကတိသစ္စာပြုခဲ့ကြပါသည်။",
    descEn:
      "Under a starry sky, with a simple ring and a heartfelt promise, we said yes to forever.",
    image: "/story-3.jpg",
  },
  {
    id: 4,
    roman: "IV",
    dateMm: "ဖေဖော်ဝါရီ • ၂၀၂၇",
    dateEn: "February 2027",
    titleMm: "ထာဝရ ခရီးစဉ်သစ်",
    titleEn: "Happily Ever After",
    descMm:
      "ချစ်ခင်ရသော မိဘဆွေမျိုး မိတ်ဆွေများရှေ့မှောက်တွင် ဘဝသစ်တစ်ခုကို အတူစတင်တော့မည် ဖြစ်ပါသည်။",
    descEn:
      "Surrounded by the love of our family and friends, we begin our newest and greatest chapter together.",
    image: "/story-4.jpg",
  },
];

export default function LoveStory() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-story"
      className="relative w-full overflow-hidden bg-[#0B0D17] px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Mobile Background (9:16) */}
      <img
        src="/love-story-bg-mobile.jpg"
        alt="Enchanted Forest Mobile Background"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-85 md:hidden"
      />

      {/* Desktop Background (16:9) */}
      <img
        src="/love-story-bg.jpg"
        alt="Enchanted Forest Desktop Background"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-cover opacity-85 md:block"
      />

      {/* Soft Gradient Overlay so text is readable directly on the forest background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/75 via-[#0B0D17]/50 to-[#0B0D17]/80" />

      <div className="relative z-10 mx-auto max-w-md">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <p className="font-serif flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[#E2C275] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {lang === "mm" ? "ကျွန်ုပ်တို့၏ ပုံပြင်စာအုပ်" : "Our Storybook"}
            </span>
            <BookOpen className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-script mt-2 text-5xl font-normal text-[#F5DE9B] drop-shadow-[0_3px_14px_rgba(0,0,0,0.95)] sm:text-6xl">
            Our Love Story
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#E2C275]/80" />
            <Sparkles className="h-3.5 w-3.5 text-[#E2C275]" />
            <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#E2C275]/80" />
          </div>
        </motion.div>

        {/* Same Centered Vertical Layout on BOTH Mobile & Desktop */}
        <div className="space-y-16">
          {chapters.map((chapter, index) => {
            const isLast = index === chapters.length - 1;

            return (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                {/* Arch-Framed Image */}
                <div className="w-full max-w-[290px] sm:max-w-[320px]">
                  <div className="relative rounded-t-full border border-[#E2C275]/75 p-2 shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-[#0B0D17]/40">
                      <img
                        src={chapter.image}
                        alt={chapter.titleEn}
                        className="h-full w-full object-cover transition duration-700 hover:scale-105"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.opacity =
                            "0";
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D17]/50 via-transparent to-transparent" />
                    </div>

                    {/* Floating Chapter Label */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275]/75 bg-[#0B0D17]/90 px-4 py-1 shadow-lg">
                      <span className="font-serif text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5DE9B]">
                        Chapter {chapter.roman}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Text Directly on Background */}
                <div className="mt-6 flex flex-col items-center px-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  <div className="flex items-center gap-2 text-[#E2C275]">
                    {isLast ? (
                      <Heart className="h-3.5 w-3.5 fill-[#F5DE9B] text-[#F5DE9B]" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 text-[#E2C275]" />
                    )}
                    <span className="font-serif text-xs font-semibold uppercase tracking-[0.22em]">
                      {lang === "mm" ? chapter.dateMm : chapter.dateEn}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-bold leading-snug tracking-wide text-[#F5DE9B]">
                    {lang === "mm" ? chapter.titleMm : chapter.titleEn}
                  </h3>

                  <div className="my-3.5 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#E2C275]/85 to-transparent" />

                  <p className="max-w-sm text-sm leading-relaxed text-[#FFFDF7]/95 sm:leading-7">
                    {lang === "mm" ? chapter.descMm : chapter.descEn}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
