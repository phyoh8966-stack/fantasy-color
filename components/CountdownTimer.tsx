"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(targetTime: number): CountdownParts {
  const difference = Math.max(0, targetTime - Date.now());
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

export default function CountdownTimer({ date }: { date?: string }) {
  const [timeLeft, setTimeLeft] = useState<CountdownParts | null>(null);

  useEffect(() => {
    // Page ကို ပြန်ဖွင့်ကြည့်တိုင်း လက်ရှိအချိန်ကနေ ၁၀ ရက် (10 Days) ပေါင်းပြီး စရေမည်
    const targetTime = Date.now() + 10 * 86_400_000;

    const update = () => setTimeLeft(getTimeLeft(targetTime));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [date]);

  // ဖုန်းအတွက်သပ်သပ် နေရာချိန်ရန်
   // ဖုန်းအတွက်သပ်သပ် နေရာချိန်ရန်
  const mobileUnits = [
    {
      key: "days",
      value: timeLeft?.days ?? 10,
      pos: "left-[29.5%] top-[61.8%]",
    },
    {
      key: "hours",
      value: timeLeft?.hours ?? 0,
      pos: "left-[42.5%] top-[61.8%]",
    },
    {
      key: "minutes",
      value: timeLeft?.minutes ?? 0,
      pos: "left-[56.8%] top-[61.8%]",
    },
    {
      key: "seconds",
      value: timeLeft?.seconds ?? 0,
      pos: "left-[70.2%] top-[61.8%]",
    },
  ];


  // လက်တော့ / Desktop အတွက်သပ်သပ် နေရာချိန်ရန်
  const desktopUnits = [
    {
      key: "days",
      value: timeLeft?.days ?? 10,
      pos: "left-[41.3%] top-[61.6%]",
    },
    {
      key: "hours",
      value: timeLeft?.hours ?? 0,
      pos: "left-[46.9%] top-[61.6%]",
    },
    {
      key: "minutes",
      value: timeLeft?.minutes ?? 0,
      pos: "left-[52.7%] top-[61.6%]",
    },
    {
      key: "seconds",
      value: timeLeft?.seconds ?? 0,
      pos: "left-[58.5%] top-[61.6%]",
    },
  ];

  return (
    <div
      aria-label="Countdown to the wedding"
      className="relative mx-auto w-full max-w-[1440px] overflow-hidden bg-[#0B0D17]"
    >
      {/* Mobile View (9:16) */}
      <div className="relative aspect-[9/16] w-full md:hidden">
        <img
          src="/countdown-bg-mobile.jpg"
          alt="Wedding countdown background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {mobileUnits.map(({ key, value, pos }) => (
          <div
            key={key}
            className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center ${pos}`}
          >
            <motion.div
              key={value}
              initial={{ y: 3, opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-serif text-xl font-bold leading-none tracking-tight tabular-nums text-[#3A281A] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] sm:text-2xl"
            >
              {String(value).padStart(2, "0")}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Desktop / Laptop View (16:9) */}
      <div className="relative hidden aspect-[16/9] w-full md:block">
        <img
          src="/countdown-bg.jpg"
          alt="Wedding countdown background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {desktopUnits.map(({ key, value, pos }) => (
          <div
            key={key}
            className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center ${pos}`}
          >
            <motion.div
              key={value}
              initial={{ y: 4, opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-serif text-2xl font-bold leading-none tracking-tight tabular-nums text-[#3A281A] drop-shadow-[0_1px_3px_rgba(255,255,255,0.85)] lg:text-3xl"
            >
              {String(value).padStart(2, "0")}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
