"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, Gift, Sparkles } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function WeddingGift() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyDemoGiftInfo() {
    try {
      await navigator.clipboard.writeText(
        "KBZPay recipient: Aung Ko & May Thu (Demo)\nPhone: 09-XXXXXXXXX"
      );
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error("Unable to copy demo gift information.", error);
      setCopyError(true);
    }
  }

  return (
    <section
      id="wedding-gift"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#D9E0CA] px-4 py-16 text-center sm:px-6 sm:py-24"
    >
      {/* Sage Green Floral Ribbon Background Image */}
      <img
        src="/gift-bg.jpg"
        alt="Sage Green Wedding Gift Background"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      {/* Soft Light Wash so text & QR stay crystal clear */}
      <div className="pointer-events-none absolute inset-0 bg-[#E6EBD9]/25" />

      {/* Centered Content Directly on Background (Same on Mobile & Desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-[380px] flex-col items-center px-4 pt-12 pb-6 text-center sm:max-w-[440px] sm:pt-16"
      >
        {/* Icon */}
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#5B6B4D]/45 bg-[#F4F6EE]/80 text-[#3F4D34] shadow-sm">
          <Gift className="h-5 w-5" />
        </div>

        {/* Heading */}
        <p className="font-serif text-[10px] font-semibold uppercase tracking-[0.28em] text-[#4E5E42] sm:text-xs">
          With Love &amp; Gratitude
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-bold tracking-wide text-[#2F3B27] sm:text-3xl">
          {lang === "mm" ? "မင်္ဂလာလက်ဖွဲ့" : "Wedding Gift"}
        </h2>

        {/* Divider */}
        <div className="my-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-12 bg-[#5B6B4D]/45" />
          <Sparkles className="h-3.5 w-3.5 text-[#8A7542]" />
          <span className="h-[1px] w-12 bg-[#5B6B4D]/45" />
        </div>

        {/* Message */}
        <p className="max-w-[340px] text-xs leading-relaxed text-[#3F4A38] sm:text-sm sm:leading-6">
          {lang === "mm"
            ? "ချစ်ခင်ရပါသော မိတ်ဆွေများ၏ ကြွရောက်ချီးမြှင့်မှုသည် ကျွန်ုပ်တို့အတွက် အကောင်းဆုံး မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ မေတ္တာလက်ဆောင် ပေးပို့လိုပါက အောက်ပါ KBZPay ဖြင့် scan ဖတ်၍ ပေးပို့နိုင်ပါသည်။"
            : "Your presence and blessings are the greatest gift we could ask for. Should you wish to honor us with a wedding gift, you may kindly scan the KBZPay QR code below."}
        </p>

        {/* Clean QR Code Frame */}
        <div className="mx-auto mt-6 max-w-[200px] rounded-2xl border border-[#8A7542]/45 bg-white/95 p-2.5 shadow-[0_12px_30px_rgba(47,59,39,0.16)] sm:max-w-[215px]">
          <div className="overflow-hidden rounded-xl border border-[#5B6B4D]/20 bg-white">
            <Image
              src="/demo-kpay.png"
              alt="Demo KBZPay QR code"
              width={1792}
              height={2400}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Account Info */}
        <div className="mt-4 space-y-0.5">
          <p className="text-sm font-semibold tracking-wide text-[#2F3B27]">
            Aung Ko &amp; May Thu (Demo)
          </p>
          <p className="text-xs font-medium tracking-wider text-[#4E5E42]">
            09-XXXXXXXXX
          </p>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          onClick={copyDemoGiftInfo}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#3F4D34] bg-[#3F4D34] px-6 py-2.5 text-xs font-medium tracking-wide text-[#F7F9F2] shadow-[0_8px_20px_rgba(47,59,39,0.28)] transition duration-300 hover:scale-[1.03] hover:bg-[#2F3B27] active:scale-95"
        >
          {copied ? (
            <Check size={14} className="text-emerald-200" />
          ) : (
            <Copy size={14} className="text-[#F7F9F2]" />
          )}
          <span>
            {lang === "mm"
              ? "အကောင့်အချက်အလက် ကူးယူရန်"
              : "Copy gift account info"}
          </span>
        </button>

        {copied && (
          <p aria-live="polite" className="mt-2.5 text-xs font-medium text-[#2F3B27]">
            {lang === "mm"
              ? "အကောင့်အချက်အလက် ကူးယူပြီးပါပြီ။"
              : "Gift account info copied."}
          </p>
        )}

        {copyError && (
          <p aria-live="polite" className="mt-2.5 text-xs text-[#4E5E42]">
            {lang === "mm"
              ? "ကူးယူ၍မရပါ။ အကောင့်အမည်နှင့် ဖုန်းနံပါတ်ကို ကိုယ်တိုင်ရွေးချယ်ကူးယူပေးပါ။"
              : "Copy is unavailable. Please select the account name and phone number to copy them."}
          </p>
        )}
      </motion.div>
    </section>
  );
}
