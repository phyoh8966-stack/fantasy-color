"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

type GalleryPhoto = {
  id: number;
  src: string;
  captionMm: string;
  captionEn: string;
};

const photos: GalleryPhoto[] = [
  {
    id: 1,
    src: "/gallery-1.jpg",
    captionMm: "အမှတ်တရ ပထမဆုံး အခိုက်အတန့်",
    captionEn: "Our First Memory",
  },
  {
    id: 2,
    src: "/gallery-2.jpg",
    captionMm: "ထာဝရ အပြုံးလေးများ",
    captionEn: "Forever Smiles",
  },
  {
    id: 3,
    src: "/gallery-3.jpg",
    captionMm: "လက်တွဲမဖြုတ်ဘဲ အတူလျှောက်လှမ်းမည်",
    captionEn: "Hand in Hand",
  },
  {
    id: 4,
    src: "/gallery-4.jpg",
    captionMm: "ကျွန်ုပ်တို့၏ ပုံပြင်လေး",
    captionEn: "Our Fairytale",
  },
];

export default function Gallery() {
  const { lang } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#0B0D17]"
    >
      {/* ================= STICKY ARCHWAY BACKGROUND ================= */}
      {/* Scroll ဆွဲနေသမျှ မုခ်ဦးနောက်ခံပုံက အနောက်မှာ ငြိမ်ငြိမ်လေး ရှိနေမယ် */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Mobile Background (9:16) */}
        <img
          src="/gallery-bg-mobile.jpg"
          alt="Enchanted Forest Archway Mobile"
          className="h-full w-full select-none object-cover opacity-80 md:hidden"
        />

        {/* Desktop Background (16:9) */}
        <img
          src="/gallery-bg.jpg"
          alt="Enchanted Forest Archway Desktop"
          className="hidden h-full w-full select-none object-cover opacity-80 md:block"
        />

        {/* Subtle Dark Vignette so Photos Stand Out */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D17]/60 via-[#0B0D17]/35 to-[#0B0D17]/75" />
      </div>

      {/* ================= SCROLLING PHOTOS OVER THE ARCHWAY ================= */}
      {/* Sticky background ပေါ်ကို တက်နေအောင် -mt-[100dvh] သုံးထားပါတယ် */}
      <div className="relative z-10 -mt-[100dvh] flex flex-col items-center px-4 pb-28 pt-20 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          <p className="font-serif flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[#E2C275]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === "mm" ? "အမှတ်တရ ဓာတ်ပုံများ" : "Our Memories"}</span>
            <Sparkles className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-script mt-2 text-5xl font-normal text-[#F5DE9B] sm:text-6xl">
            Pre-Wedding Gallery
          </h2>
          <div className="mx-auto mt-3 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#E2C275]/80 to-transparent" />
        </motion.div>

        {/* Photos Appear One by One on Scroll (Same Centered Style on Mobile & Desktop) */}
        <div className="flex w-full max-w-[340px] flex-col items-center gap-24 sm:max-w-[360px] sm:gap-28">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 55, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setSelectedPhoto(photo)}
              className="group flex w-full cursor-pointer flex-col items-center text-center"
            >
              {/* Arch Frame */}
              <div className="relative w-full rounded-t-full border border-[#E2C275]/80 bg-[#0B0D17]/30 p-2 shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-[2px] transition duration-500 group-hover:border-[#F5DE9B]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[#0B0D17]/50">
                  <img
                    src={photo.src}
                    alt={photo.captionEn}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.opacity = "0";
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D17]/45 via-transparent to-transparent" />
                </div>

                {/* Small Number Tag at Top of Arch */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#E2C275]/80 bg-[#0B0D17]/90 px-3.5 py-0.5 shadow-md">
                  <span className="font-serif text-[10px] font-medium tracking-[0.2em] text-[#F5DE9B]">
                    0{index + 1}
                  </span>
                </div>
              </div>

              {/* Caption Directly on Background */}
              <figcaption className="mt-4 text-xs font-medium tracking-wide text-[#FFFDF7]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-sm">
                {lang === "mm" ? photo.captionMm : photo.captionEn}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* ================= LIGHTBOX (ပုံကိုနှိပ်ရင် အကြီးချဲ့ကြည့်ရန်) ================= */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D17]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E2C275]/50 bg-[#0B0D17]/80 text-[#F5DE9B] transition hover:border-[#F5DE9B] hover:bg-[#E2C275]/20"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-md overflow-hidden rounded-2xl border border-[#E2C275]/50 bg-[#0B0D17] p-2 shadow-2xl"
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.captionEn}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
              <p className="mt-2.5 pb-1 text-center text-xs text-[#F5DE9B] sm:text-sm">
                {lang === "mm" ? selectedPhoto.captionMm : selectedPhoto.captionEn}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
