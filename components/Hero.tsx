"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenInvitation?: () => void;
  isOpen?: boolean;
  onStartMusic?: () => void;
  onVideoEnded?: () => void;
}

export default function Hero({
  onStartMusic,
  onVideoEnded,
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Fairytale golden stardust particles
  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        left: `${(index * 37 + 8) % 100}%`,
        top: `${(index * 23 + 12) % 90}%`,
        delay: (index % 6) * 0.4,
        duration: 3 + (index % 4),
      })),
    []
  );

  function revealContent() {
    if (showContent) return;
    setShowContent(true);
    onVideoEnded?.();
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    // 14 စက္ကန့်ရောက်တာနဲ့ စာသားတွေနဲ့ Scroll ခလုတ် စပေါ်မယ်
    if (video && video.currentTime >= 14 && !showContent) {
      revealContent();
    }
  }

  function handlePlayVideo() {
    if (hasStarted) return;
    setHasStarted(true);

    if (onStartMusic) {
      onStartMusic();
    } else {
      const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
      if (audio) {
        if (audio.currentTime < 10) audio.currentTime = 10;
        audio.play().catch((err) => console.log("Play error:", err));
      }
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        revealContent();
      });
    } else {
      revealContent();
    }
  }

  return (
    <section
      onClick={handlePlayVideo}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col overflow-hidden bg-[#F7F4EC] text-center text-[#3A2F21]"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src="/hero-video.mp4"
        playsInline
        muted
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={revealContent}
        onError={revealContent}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Video မဖွင့်ရသေးခင် အောက်ခြေခလုတ် (Frosted Glass + Champagne Gold) */}
      {!hasStarted && !showContent && (
        <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* ခလုတ်ဘေးက ရွှေရောင်အလင်းလှိုင်း */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.1, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-1 rounded-full border border-[#D4AF37]/60 bg-[#FFFDF7]/20 blur-[2px]"
            />

            <span className="font-serif relative inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/80 bg-white/30 px-8 py-3 text-sm font-medium uppercase tracking-[0.26em] text-[#4A3B28] shadow-[0_10px_30px_rgba(180,145,70,0.28)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              <span>Tap To Open</span>
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
            </span>
          </motion.div>
        </div>
      )}

      {/* Stardust Particles + Soft Readability Overlay */}
      {showContent && (
        <>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0B0D17]/20 via-[#0B0D17]/35 to-[#0B0D17]/45 transition-opacity duration-1000" />
          {particles.map((p, index) => (
            <motion.span
              key={index}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 0.9, 0],
                scale: [0.5, 1.2, 0.5],
                y: [0, -18, -32],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute z-[2] h-1 w-1 rounded-full bg-[#F5DE9B] shadow-[0_0_8px_#E2C275]"
              style={{ left: p.left, top: p.top }}
            />
          ))}
        </>
      )}

      {/* Center Script Title Reveal */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-10 pt-16"
          >
            {/* 1. "The Wedding of" */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-base italic tracking-[0.26em] text-[#FFFDF7]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-lg"
            >
              The Wedding of
            </motion.p>

            {/* 2. Couple Names in Pinyon Script Font */}
            <div className="my-4 flex flex-col items-center sm:my-6">
              <motion.h1
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-script text-7xl font-normal leading-[1.05] tracking-wide text-[#F5DE9B] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-8xl md:text-9xl"
              >
                Shin Thant
              </motion.h1>

              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
                className="font-script my-1 text-5xl text-[#FFFDF7]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-6xl"
              >
                &amp;
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-script text-7xl font-normal leading-[1.05] tracking-wide text-[#F5DE9B] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-8xl md:text-9xl"
              >
                Aye Myat
              </motion.h1>
            </div>

            {/* 3. Divider + New Date + Royal Invitation Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
              className="mt-4 flex flex-col items-center sm:mt-6"
            >
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#F5DE9B]/70" />
                <Sparkles className="h-3.5 w-3.5 text-[#F5DE9B]" />
                <span className="h-[1px] w-10 bg-[#F5DE9B]/70" />
              </div>

              <p className="font-serif border-y border-[#F5DE9B]/35 px-5 py-1 text-base font-medium tracking-[0.36em] text-[#F5DE9B] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-lg">
                14 . 02 . 2027
              </p>

              <p className="font-serif mt-4 max-w-xs text-sm italic leading-6 tracking-[0.08em] text-[#FFFDF7]/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:max-w-sm sm:text-base">
                Request the pleasure of your company as we begin our forever
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator (Frosted Glass + Champagne Gold) */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8 }}
          onClick={(e) => {
            e.stopPropagation();
            document.getElementById("main-content")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="relative z-10 flex cursor-pointer flex-col items-center pb-7"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 rounded-full border border-[#F5DE9B]/60 bg-white/20 px-6 py-2 shadow-[0_0_20px_rgba(226,194,117,0.28)] backdrop-blur-md transition hover:border-[#F5DE9B] hover:bg-white/30"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-[#F5DE9B]" />
              <span className="font-serif text-xs font-medium uppercase tracking-[0.28em] text-[#FFFDF7] drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
                Scroll Down
              </span>
              <Sparkles className="h-3 w-3 text-[#F5DE9B]" />
            </div>
            <ChevronDown className="h-4 w-4 text-[#F5DE9B]" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
