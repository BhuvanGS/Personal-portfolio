"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ProfileCard from "@/components/ProfileCard";
import LetterGlitch from "@/components/LetterGlitch";

export default function WhoAmIPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out", delay: 0.2 },
    );
  }, []);

  return (
    <main className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* LetterGlitch background */}
      <div className="absolute inset-0 z-0 opacity-[0.04]">
        <LetterGlitch
          glitchColors={["#acb5b1", "#8b8b8b", "#7e7e7e"]}
          glitchSpeed={120}
          centerVignette={false}
          outerVignette={true}
          smooth={true}
          characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        />
      </div>

      {/* Scanline */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.01)_2px,rgba(255,255,255,0.01)_4px)]" />

      {/* Back button */}
      <button
        onClick={() => {
          window.location.href = "/world";
        }}
        className="fixed top-4 left-4 z-20 text-[11px] font-mono text-white/40 hover:text-white transition-colors border border-white/15 hover:border-white/30 px-3 py-1.5 bg-black/60"
      >
        ← BACK TO MY WORLD
      </button>

      {/* ProfileCard */}
      <div ref={containerRef} className="relative z-10">
        <ProfileCard
          avatarUrl="/me.jpeg"
          miniAvatarUrl="/me.jpeg"
          name="Bhuvan GS"
          title="Data Science · AI · Cybersecurity"
          handle="bhuvan_gs"
          status="Online"
          contactText="Contact"
          showUserInfo={true}
          enableTilt={true}
          behindGlowEnabled={false}
          onContactClick={() => window.open("mailto:gsbhuvan78@gmail.com")}
        />
      </div>
    </main>
  );
}
