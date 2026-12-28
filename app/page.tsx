"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import CountdownTimer from "@/components/CountdownTimer";
import InvitationCard from "@/components/InvitationCard";
import LoveStory from "@/components/LoveStory";
import Venue from "@/components/VenueAndRSVP";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import BlessingMessage from "@/components/BlessingMessage";
import MusicPlayer from "@/components/MusicPlayer";
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import GoldParticles from "@/components/GoldParticles";
import {
  LanguageProvider,
  LanguageToggleButton,
} from "@/components/LanguageContext";

const WEDDING_DATE = "2026-12-07T09:00:00+06:30";

function WeddingContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showControls, setShowControls] = useState(false);

  // /#venue ဖြင့် ပြန်ဝင်လာလျှင် ဖိတ်စာကို အလိုအလျောက် ဖွင့်ပေးပြီး Venue နေရာသို့ တန်းရောက်သွားစေမည်
  useEffect(() => {
    if (window.location.hash === "#venue") {
      setIsOpen(true);
      setShowControls(true);

      setTimeout(() => {
        document.getElementById("venue")?.scrollIntoView({
          behavior: "auto",
        });
      }, 250);
    }
  }, []);

  const startBackgroundMusic = () => {
    const audio = (document.getElementById("bg-audio") ||
      document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    startBackgroundMusic();

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main className="min-h-screen bg-[#0B0D17] text-[#FFFDF7] transition-colors duration-500 selection:bg-[#E2C275]/30 selection:text-[#F5DE9B]">
      {/* Video ပြီးလို့ စာပေါ်လာမှ ဘေးကဟာတွေ ပေါ်မယ် */}
      {showControls && (
        <>
          <GoldParticles />
          <LanguageToggleButton />
        </>
      )}

      {/* MusicPlayer (audio element ရှိနေအောင် hidden နဲ့ ဖွက်ထားမယ်၊ showControls မှ ပြမယ်) */}
      <div className={showControls ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* MAIN CONTENT */}
      <Hero
        onOpenInvitation={handleOpenInvitation}
        isOpen={isOpen}
        onStartMusic={startBackgroundMusic}
        onVideoEnded={() => {
          setShowControls(true);
          setIsOpen(true);
        }}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="main-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Countdown Section (အဖြူဘောင်မပါဘဲ Full-bleed Dark Background) */}
            <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#0B0D17]">
              <CountdownTimer date={WEDDING_DATE} />
            </section>

            <InvitationCard />
            <LoveStory />
            <Venue />
            <WeddingGift />
            <Gallery />
            <BlessingMessage />
            <ContactUs />
            <LoveNote />

            <footer className="border-t border-[#E2C275]/25 bg-[#0B0D17] py-12 text-center">
              <p className="font-serif text-sm italic tracking-widest text-[#E2C275]">
                Design By{" "}
                <span className="font-semibold not-italic text-[#F5DE9B]">
                  Surprise Handmade
                </span>
              </p>
              <div className="mt-2.5">
                <a
                  href="tel:09970360380"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2C275]/85 transition-colors duration-200 hover:text-[#F5DE9B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E2C275]" />
                  <span>09-970360380</span>
                </a>
              </div>
              <div className="mx-auto mt-4 h-0.5 w-10 rounded-full bg-[#E2C275]/45" />
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function WeddingPage() {
  return (
    <LanguageProvider>
      <WeddingContent />
    </LanguageProvider>
  );
}
