"use client";

import { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { CyberClock } from "./CyberClock";
import { SystemInfo } from "./SystemInfo";
import Waves from "../Waves";
import DecryptedText from "../DecryptedText";
import { LiveTerminal } from "./LiveTerminal";
import { NetworkGlobe } from "./NetworkGlobe";
import { ActivityMonitor } from "./ActivityMonitor";
import { ContactPanel } from "./ContactPanel";
import LetterGlitch from "../LetterGlitch";

export function CyberDashboard() {
  const dashRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!dashRef.current) return;

    const panels = dashRef.current.querySelectorAll(".cyber-panel");
    gsap.fromTo(
      panels,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.2,
      },
    );
  }, []);

  return (
    <div
      ref={dashRef}
      className="relative w-full min-h-screen bg-black overflow-hidden"
    >
      {/* LetterGlitch background */}
      <div className="absolute inset-0 z-0 opacity-[0.05]">
        <LetterGlitch
          glitchColors={["#acb5b1", "#8b8b8b", "#7e7e7e"]}
          glitchSpeed={120}
          centerVignette={false}
          outerVignette={true}
          smooth={true}
          characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        />
      </div>

      {/* Scanline overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.01)_2px,rgba(255,255,255,0.01)_4px)]" />

      {/* Dashboard content */}
      <div className="relative z-10 p-3 md:p-4 h-screen flex flex-col gap-3">
        {/* Top Bar */}
        <div className="cyber-panel flex items-center justify-between border border-white/15 px-4 py-2 bg-black/80">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/30 tracking-[0.2em]">
              PANEL
            </span>
            <span className="text-[10px] font-mono text-white/50">SYSTEM</span>
            <span className="text-[10px] font-mono text-white/50">
              TERMINAL
            </span>
          </div>
          <div className="text-[10px] font-mono text-white/30 tracking-[0.2em]">
            BHUVAN_GS://PORTFOLIO v2.0
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/50">
              MAIN SHELL
            </span>
            <span className="text-[10px] font-mono text-white/30 tracking-[0.2em]">
              NETWORK
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="flex-1 grid grid-cols-12 gap-3 min-h-0">
          {/* Left Sidebar */}
          <div className="col-span-12 md:col-span-3 flex flex-col gap-3 overflow-y-auto">
            {/* Clock */}
            <div className="cyber-panel border border-white/15 p-4 bg-black/80">
              <CyberClock />
            </div>

            {/* System Info */}
            <div className="cyber-panel bg-black/80 flex-1 overflow-y-auto">
              <SystemInfo />
            </div>

            {/* Contact */}
            <div className="cyber-panel bg-black/80">
              <ContactPanel />
            </div>
          </div>

          {/* Center - Waves */}
          <div className="col-span-12 md:col-span-6 flex flex-col gap-3 min-h-0">
            <div className="cyber-panel flex-1 bg-black/80 min-h-0 overflow-hidden border border-white/15 relative">
              <Waves
                lineColor="rgba(255, 255, 255, 0.15)"
                backgroundColor="transparent"
                waveSpeedX={0.02}
                waveSpeedY={0.01}
                waveAmpX={40}
                waveAmpY={20}
                xGap={12}
                yGap={36}
                friction={0.9}
                tension={0.01}
                maxCursorMove={120}
                style={{ width: "100%", height: "100%" }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <DecryptedText
                  text="explore ?"
                  speed={150}
                  maxIterations={30}
                  sequential={true}
                  revealDirection="start"
                  animateOn="view"
                  characters="abcdefghijklmnopqrstuvwxyz?!._ "
                  className="text-5xl md:text-7xl font-mono font-bold text-white tracking-[0.15em]"
                  encryptedClassName="text-white/30"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 md:col-span-3 flex flex-col gap-3 overflow-y-auto">
            {/* Network Status */}
            <div className="cyber-panel border border-white/15 p-3 bg-black/80">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase">
                  Network Status
                </span>
                <span className="text-[10px] font-mono text-white">
                  ● ONLINE
                </span>
              </div>
              <div className="space-y-1 text-[10px] font-mono">
                <div className="flex justify-between">
                  <span className="text-white/30">STATE</span>
                  <span className="text-white/80">IPv4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/30">PING</span>
                  <span className="text-white/80">37ms</span>
                </div>
              </div>
            </div>

            {/* Globe - Click to explore My World */}
            <div className="cyber-panel border border-white/15 p-3 bg-black/80">
              <NetworkGlobe onClick={() => router.push("/world")} />
            </div>

            {/* Activity Monitor */}
            <div className="cyber-panel border border-white/15 p-3 bg-black/80">
              <ActivityMonitor />
            </div>

            {/* Live Terminal */}
            <div className="cyber-panel border border-white/15 p-3 bg-black/80 flex-1 min-h-0 overflow-hidden">
              <LiveTerminal />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="cyber-panel border border-white/15 px-4 py-2 bg-black/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-white/30">
              INTERESTS:
            </span>
            {["Artificial Intelligence", "Cybersecurity", "Data Analytics"].map(
              (interest) => (
                <span
                  key={interest}
                  className="text-[9px] font-mono text-white/50 border border-white/10 px-2 py-0.5"
                >
                  {interest}
                </span>
              ),
            )}
          </div>
          <div className="text-[9px] font-mono text-white/20">
            © 2026 BHUVAN GS — ALL SYSTEMS OPERATIONAL
          </div>
        </div>
      </div>
    </div>
  );
}
