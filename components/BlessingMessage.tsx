"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Heart, Send, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface WishItem {
  id: string;
  name: string;
  message: string;
  time: string;
}

const DEFAULT_WISHES: WishItem[] = [
  {
    id: "1",
    name: "ဦးကျော်စွာ နှင့် ဒေါ်ခင်မာ",
    message:
      "မင်္ဂလာမောင်နှံ နှစ်ဦးသား ကြည်နူးအေးချမ်းတဲ့ ဘဝခရီးလေးကို အတူလျှောက်လှမ်းရင်း အိုအောင်မင်းအောင် ပေါင်းဖက်နိုင်ကြပါစေ။",
    time: "Just now",
  },
  {
    id: "2",
    name: "Htet Aung & Friends",
    message:
      "May your life together always be filled with gentle grace, endless laughter, and quiet happiness. Congratulations!",
    time: "2 hours ago",
  },
  {
    id: "3",
    name: "ဆုမြတ်နိုး",
    message:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ကြင်နာမှုတွေနဲ့ အမြဲတမ်း ပျော်ရွှင်အေးချမ်းတဲ့ မိသားစုဘဝလေး ဖြစ်ပါစေလို့ ဆုတောင်းပေးပါတယ်။",
    time: "5 hours ago",
  },
  {
    id: "4",
    name: "Kyaw Min & Su",
    message:
      "Wishing you a lifetime of love, understanding, and endless happy moments together.",
    time: "1 day ago",
  },
];

const INITIAL_VISIBLE = 4;

export default function BlessingMessage() {
  const { lang } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(DEFAULT_WISHES);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  useEffect(() => {
    const saved = localStorage.getItem("vvip_blessing_wishes");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      time: lang === "mm" ? "ယခုလေးတင်" : "Just now",
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("vvip_blessing_wishes", JSON.stringify(updated));

    setName("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const visibleWishes = wishes.slice(0, visibleCount);
  const hasMore = visibleCount < wishes.length;

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-[#0B0D17] px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Background Video (Enchanted Forest Path) with Mobile Fallback Poster */}
      <video
        src="/blessing-bg.mp4"
        poster="/venue-bg-mobile.jpg"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
      />

      {/* Soft Dark Gradient Overlay so text & form stay clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/80 via-[#0B0D17]/50 to-[#0B0D17]/85"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          <p className="font-serif inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E2C275]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>BLESSING MESSAGES</span>
            <Sparkles className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-script mt-2 text-5xl font-normal text-[#F5DE9B] sm:text-6xl">
            {lang === "mm" ? "မင်္ဂလာဆုတောင်းစကားများ" : "Wedding Blessings"}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#FFFDF7]/90 sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေးများ ရေးသားပေးပို့နိုင်ပါသည်"
              : "Leave a heartfelt note or blessing for the newlyweds"}
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#E2C275]/80" />
            <Sparkles className="h-3.5 w-3.5 text-[#E2C275]" />
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#E2C275]/80" />
          </div>
        </motion.div>

        {/* Wish Input Form (Transparent Glass + Delicate Gold Border) */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          onSubmit={handleSubmit}
          className="relative mx-auto mb-12 max-w-2xl rounded-2xl border border-[#E2C275]/45 bg-[#0B0D17]/55 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block font-serif text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2C275]">
                {lang === "mm" ? "လူကြီးမင်း၏ အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your name"}
                className="w-full border-b border-[#E2C275]/45 bg-transparent px-1 py-2.5 text-sm text-[#FFFDF7] placeholder:text-[#FFFDF7]/50 outline-none transition focus:border-[#F5DE9B]"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-serif text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2C275]">
                {lang === "mm" ? "ဆုတောင်းစကား *" : "Blessing Message *"}
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "mm"
                    ? "ကြည်နူးဖွယ် ဆုတောင်းစကားလေး ရေးသားပေးပါ..."
                    : "Write your warm wishes..."
                }
                className="w-full resize-y border-b border-[#E2C275]/45 bg-transparent px-1 py-2.5 text-sm leading-relaxed text-[#FFFDF7] placeholder:text-[#FFFDF7]/50 outline-none transition focus:border-[#F5DE9B]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5DE9B]">
                <Heart className="h-3.5 w-3.5 fill-[#F5DE9B] text-[#F5DE9B]" />
                {lang === "mm"
                  ? "ဆုတောင်းစကား ပေးပို့ပြီးပါပြီ"
                  : "Thank you for your blessing!"}
              </span>
            ) : (
              <span className="text-[11px] text-[#E2C275]/85">
                {wishes.length}{" "}
                {lang === "mm" ? "ခု ရေးသားထားပါသည်" : "blessings shared"}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E2C275] via-[#F5DE9B] to-[#E2C275] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0D17] shadow-[0_6px_22px_rgba(226,194,117,0.35)] transition hover:scale-[1.03] hover:brightness-110 active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === "mm" ? "ဆုတောင်းပို့မည်" : "Send Wish"}</span>
            </button>
          </div>
        </motion.form>

        {/* Wishes Grid (Translucent Cards over Video) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <AnimatePresence initial={false}>
            {visibleWishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative rounded-2xl border border-[#E2C275]/35 bg-[#0B0D17]/50 px-6 py-7 text-center shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:px-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <p className="text-[13px] leading-relaxed text-[#FFFDF7] sm:text-sm sm:leading-7">
                    “{item.message}”
                  </p>

                  <div className="mt-5">
                    <div className="mx-auto mb-3 h-[1px] w-10 bg-[#E2C275]/55" />
                    <p className="font-serif text-base font-medium tracking-wide text-[#F5DE9B]">
                      — {item.name}
                    </p>
                    <p className="mt-1 text-[10px] tracking-wider text-[#E2C275]/80">
                      {item.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Button */}
        {wishes.length > INITIAL_VISIBLE && (
          <div className="mt-8 text-center">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2C275]/65 bg-[#0B0D17]/65 px-6 py-2.5 text-xs font-medium text-[#F5DE9B] backdrop-blur-sm transition hover:border-[#F5DE9B] hover:bg-[#E2C275]/20"
              >
                <span>
                  {lang === "mm"
                    ? `ဆုတောင်းစာများ ထပ်ကြည့်ရန် (${wishes.length - visibleCount})`
                    : `Show More (${wishes.length - visibleCount} more)`}
                </span>
                <ChevronDown className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2C275]/65 bg-[#0B0D17]/65 px-6 py-2.5 text-xs font-medium text-[#F5DE9B] backdrop-blur-sm transition hover:border-[#F5DE9B] hover:bg-[#E2C275]/20"
              >
                <span>{lang === "mm" ? "ပြန်လည်သိမ်းဆည်းရန်" : "Show Less"}</span>
                <ChevronUp className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
