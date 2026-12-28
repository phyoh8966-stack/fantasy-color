"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Send, X, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

type RSVPProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function RSVP({ isOpen, onClose }: RSVPProps) {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const form = event.currentTarget;

    // Demo (နမူနာ) အတွက် ခဏစောင့်ပြီး အောင်မြင်ကြောင်း ပြမည်
    await new Promise((resolve) => setTimeout(resolve, 600));

    form.reset();
    setSubmitted(true);
    setSubmitting(false);

    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#5B6B4D", "#C8A96A", "#F3EAD8", "#3B3124"],
    });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D17]/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#C8A96A]/70 bg-[#F3EAD8] px-6 py-10 text-[#3B3124] shadow-[0_25px_70px_rgba(0,0,0,0.7)] sm:px-10 sm:py-12"
          >
            {/* Vintage Parchment / Botanical Background Image */}
            <img
              src="/rsvp-bg.jpg"
              alt="Vintage RSVP Card Background"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-35"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = "0";
              }}
            />

            {/* Soft Parchment Wash for Clear Readability */}
            <div className="pointer-events-none absolute inset-0 bg-[#F3EAD8]/60" />

            {/* Double Vintage Inner Border */}
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#7A684C]/45" />
            <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-dashed border-[#7A684C]/30" />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close RSVP"
              className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#7A684C]/50 bg-[#F3EAD8]/90 text-[#3B3124] transition hover:bg-[#3B3124] hover:text-[#F3EAD8]"
            >
              <X size={16} />
            </button>

            <div className="relative z-10">
              {/* Heading */}
              <div className="text-center">
                <h2 className="font-serif text-4xl font-light tracking-[0.22em] text-[#2F3B27] sm:text-5xl">
                  RSVP
                </h2>
                <p className="mt-2 font-serif text-xs uppercase tracking-[0.18em] text-[#5C4E3A]">
                  {lang === "mm"
                    ? "နိုဝင်ဘာ ၃၀ မတိုင်မီ အကြောင်းပြန်ပေးပါရန်"
                    : "Kindly respond by November 30, 2026"}
                </p>

                <div className="mx-auto my-5 flex items-center justify-center gap-3">
                  <span className="h-[1px] w-12 bg-[#7A684C]/50" />
                  <Sparkles className="h-3.5 w-3.5 text-[#5B6B4D]" />
                  <span className="h-[1px] w-12 bg-[#7A684C]/50" />
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <label className="block font-serif text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5A3E]">
                  {lang === "mm" ? "အမည်အပြည့်အစုံ (M) *" : "Name (M) *"}
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    className="mt-1 w-full border-b border-[#7A684C]/60 bg-transparent px-0 py-2 font-sans text-sm font-normal normal-case tracking-normal text-[#2B241A] placeholder-[#7A684C]/60 outline-none transition focus:border-[#2F3B27]"
                    placeholder={
                      lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your full name"
                    }
                  />
                </label>

                {/* Attendance Checkboxes (Vintage Style) */}
                <fieldset className="pt-1">
                  <legend className="mb-2.5 text-center font-serif text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5A3E]">
                    {lang === "mm" ? "တက်ရောက်မှု အတည်ပြုချက် *" : "Attendance *"}
                  </legend>
                  <div className="flex flex-col items-start justify-center gap-2.5 px-2 sm:flex-row sm:items-center sm:gap-6">
                    <label className="flex cursor-pointer items-center gap-2.5 font-serif text-xs text-[#3B3124] transition hover:text-[#2F3B27]">
                      <input
                        required
                        type="radio"
                        name="attendance"
                        value="Joyfully accepts"
                        className="h-3.5 w-3.5 accent-[#4A5A3E]"
                      />
                      <span>
                        {lang === "mm"
                          ? "ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်"
                          : "Joyfully Accepts"}
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2.5 font-serif text-xs text-[#3B3124] transition hover:text-[#2F3B27]">
                      <input
                        required
                        type="radio"
                        name="attendance"
                        value="Regretfully declines"
                        className="h-3.5 w-3.5 accent-[#4A5A3E]"
                      />
                      <span>
                        {lang === "mm" ? "မတက်ရောက်နိုင်ပါ" : "Regretfully Declines"}
                      </span>
                    </label>
                  </div>
                </fieldset>

                {/* Guests & Phone */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block font-serif text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5A3E]">
                    {lang === "mm" ? "လူဦးရေ" : "Guests"}
                    <select
                      name="guests"
                      defaultValue="1"
                      className="mt-1 w-full border-b border-[#7A684C]/60 bg-transparent py-2 font-sans text-sm font-normal normal-case tracking-normal text-[#2B241A] outline-none transition focus:border-[#2F3B27]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((number) => (
                        <option
                          key={number}
                          value={number}
                          className="bg-[#F3EAD8] text-[#2B241A]"
                        >
                          {lang === "mm"
                            ? `${number} ဦး`
                            : `${number} ${number === 1 ? "Guest" : "Guests"}`}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block font-serif text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5A3E]">
                    {lang === "mm" ? "ဖုန်းနံပါတ်" : "Phone"}
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      className="mt-1 w-full border-b border-[#7A684C]/60 bg-transparent px-0 py-2 font-sans text-sm font-normal normal-case tracking-normal text-[#2B241A] placeholder-[#7A684C]/60 outline-none transition focus:border-[#2F3B27]"
                      placeholder={lang === "mm" ? "09-..." : "Optional"}
                    />
                  </label>
                </div>

                {/* Wishes */}
                <label className="block font-serif text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5A3E]">
                  {lang === "mm" ? "ဆုမွန်ကောင်းစကား" : "Wishes for the Couple"}
                  <textarea
                    name="wish"
                    rows={3}
                    maxLength={500}
                    className="mt-1 w-full resize-y border-b border-[#7A684C]/60 bg-transparent px-0 py-2 font-sans text-sm font-normal normal-case leading-relaxed tracking-normal text-[#2B241A] placeholder-[#7A684C]/60 outline-none transition focus:border-[#2F3B27]"
                    placeholder={
                      lang === "mm"
                        ? "ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..."
                        : "Write your warm wishes..."
                    }
                  />
                </label>

                {/* Success Message */}
                {submitted && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#5B6B4D]/40 bg-[#5B6B4D]/15 px-4 py-3 text-center text-xs leading-relaxed text-[#2F3B27]"
                  >
                    {lang === "mm"
                      ? "ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို လက်ခံရရှိပါပြီ။"
                      : "Thank you! Your RSVP and warm wishes have been received."}
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-3 text-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#3B4A30] bg-[#3B4A30] px-10 py-3 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-[#F3EAD8] shadow-[0_8px_22px_rgba(47,59,39,0.28)] transition duration-300 hover:scale-[1.02] hover:bg-[#2F3B27] active:scale-95 disabled:opacity-50"
                  >
                    <span>
                      {submitting
                        ? lang === "mm"
                          ? "ပေးပို့နေပါသည်..."
                          : "Sending..."
                        : lang === "mm"
                        ? "အတည်ပြုပေးပို့မည်"
                        : "Send RSVP"}
                    </span>
                    <Send size={13} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
