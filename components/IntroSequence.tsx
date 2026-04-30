"use client";

import { useState, useEffect } from "react";
import LetterGlitch from "./LetterGlitch";
import FuzzyText from "./FuzzyText";
import DecryptedText from "./DecryptedText";
import FaultyTerminal from "./FaultyTerminal";

const MESSAGES = [
  ">_  Establishing Connection...",
  ">_  Bypassing Firewall...",
  ">_  Injecting Payload...",
  ">_  SUCCESS !!!",
];

export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showLetterGlitch, setShowLetterGlitch] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showFaultyTerminal, setShowFaultyTerminal] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (currentMessageIndex < MESSAGES.length) {
      const timer = setTimeout(() => {
        setCurrentMessageIndex((prev) => prev + 1);
      }, 2500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setShowLetterGlitch(true);
        setShowFaultyTerminal(false);
        setTimeout(() => {
          setShowContent(true);
          // Transition to dashboard after showing name
          setTimeout(() => {
            onComplete();
          }, 3500);
        }, 3000);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentMessageIndex, onComplete]);

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* LetterGlitch Background */}
      {showLetterGlitch && (
        <div className="absolute inset-0 z-0 opacity-25 animate-in fade-in duration-3000">
          <LetterGlitch
            glitchColors={["#acb5b1", "#8b8b8b", "#7e7e7e"]}
            glitchSpeed={100}
            centerVignette={false}
            outerVignette={true}
            smooth={true}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789"
          />
        </div>
      )}

      {/* FaultyTerminal Background for terminal messages */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ${showFaultyTerminal ? "opacity-20" : "opacity-0"}`}
      >
        {isMounted && (
          <FaultyTerminal
            scale={1.5}
            gridMul={[2, 1]}
            digitSize={1.2}
            timeScale={0.6}
            pause={false}
            scanlineIntensity={0.5}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={0.6}
            chromaticAberration={0}
            dither={0}
            curvature={0.14}
            tint="#ffffff"
            mouseReact
            mouseStrength={0.5}
            pageLoadAnimation
            brightness={0.6}
          />
        )}
      </div>

      {/* Terminal Messages */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        {!showContent && (
          <div className="text-center space-y-8">
            {MESSAGES.slice(0, currentMessageIndex + 1).map(
              (message, index) => (
                <div key={index} className="flex justify-start pl-8">
                  <FuzzyText
                    fontSize="clamp(1.5rem, 4vw, 2.5rem)"
                    fontWeight={700}
                    color="#ffffff"
                    enableHover={true}
                    baseIntensity={0.1}
                    hoverIntensity={0.4}
                    fuzzRange={15}
                    direction="horizontal"
                    className=""
                  >
                    {message}
                  </FuzzyText>
                </div>
              ),
            )}
          </div>
        )}

        {/* Main content placeholder - will be replaced with actual portfolio */}
        {showContent && (
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex justify-center">
              <FuzzyText
                fontSize="clamp(3rem, 8vw, 7rem)"
                fontWeight={900}
                color="#ffffff"
                enableHover={true}
                baseIntensity={0.15}
                hoverIntensity={0.5}
                fuzzRange={20}
                direction="horizontal"
              >
                ACCESSING TERM!NAL
              </FuzzyText>
            </div>
            <div className="flex justify-center">
              <DecryptedText
                text="0xAFC8AB974E2D"
                speed={120}
                maxIterations={25}
                sequential={true}
                revealDirection="start"
                animateOn="view"
                characters="0123456789ABCDEF"
                className="text-xl md:text-2xl font-mono font-semibold text-white/50 tracking-[0.2em]"
                encryptedClassName="text-white/20"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
