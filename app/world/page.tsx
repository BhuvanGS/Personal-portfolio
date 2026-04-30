"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import InfiniteMenu from "@/components/InfiniteMenu";
import LetterGlitch from "@/components/LetterGlitch";

function makeSvgImage(
  icon: string,
  label: string,
  sublabel: string,
  bg: string = "#111",
  golden: boolean = false,
) {
  const textColor = golden ? "#ffd700" : "white";
  const textDim = golden ? "rgba(255,215,0,0.5)" : "rgba(255,255,255,0.45)";
  const iconColor = golden ? "rgba(255,215,0,0.95)" : "rgba(255,255,255,0.9)";
  const borderColor = golden
    ? "rgba(255,215,0,0.25)"
    : "rgba(255,255,255,0.08)";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
    <rect width="400" height="400" fill="${bg}" rx="16"/>
    <rect x="1" y="1" width="398" height="398" fill="none" stroke="${borderColor}" rx="16" stroke-width="${golden ? "3" : "2"}"/>
    ${golden ? '<rect x="8" y="8" width="384" height="384" fill="none" stroke="rgba(255,215,0,0.08)" rx="12" stroke-width="1"/>' : ""}
    <text x="200" y="150" text-anchor="middle" font-family="monospace" font-size="72" fill="${iconColor}">${icon}</text>
    <text x="200" y="230" text-anchor="middle" font-family="monospace" font-size="28" font-weight="bold" fill="${textColor}">${label}</text>
    <text x="200" y="270" text-anchor="middle" font-family="monospace" font-size="14" fill="${textDim}">${sublabel}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const menuItems = [
  {
    image: makeSvgImage(
      "⚡",
      "PROJECTS",
      "EchoWatch · Syntheon · GhostShell",
      "#0a0a0a",
    ),
    link: "#projects",
    title: "PROJECTS",
    description:
      "EchoWatch, Syntheon, GhostShell — AI security, task automation, red-teaming",
  },
  {
    image: makeSvgImage(
      "◈",
      "SKILLS",
      "ML · Security · Frontend · Data",
      "#0d0d0d",
    ),
    link: "#skills",
    title: "SKILLS",
    description:
      "Machine Learning, Cybersecurity, Frontend Dev, RDBMS, Data Analysis",
  },
  {
    image: makeSvgImage("✉", "CONTACT", "gsbhuvan78@gmail.com", "#0a0a0a"),
    link: "mailto:gsbhuvan78@gmail.com",
    title: "CONTACT",
    description: "gsbhuvan78@gmail.com · +91 9902680981",
  },
  {
    image: makeSvgImage("?", "WHO AM I", "The person behind the code", "#111"),
    link: "/world/whoami",
    title: "WHO AM I",
    description: "Get to know Bhuvan GS",
  },
  {
    image: makeSvgImage(
      "⊞",
      "LINKEDIN",
      "linkedin.com/in/bhuvan-gs",
      "#0d0d0d",
    ),
    link: "https://www.linkedin.com/in/bhuvan-gs",
    title: "LINKEDIN",
    description: "Connect with me professionally",
  },
  {
    image: makeSvgImage("◎", "INTERESTS", "AI · Cybersecurity · Data", "#111"),
    link: "#interests",
    title: "INTERESTS",
    description: "Artificial Intelligence, Cybersecurity, Data Analytics",
  },
  {
    image: makeSvgImage(
      "🎓",
      "EDUCATION",
      "BCA Data Science · 2023-2026",
      "#0a0a0a",
    ),
    link: "#education",
    title: "EDUCATION",
    description: "Presidency University, Bangalore",
  },
  {
    image: makeSvgImage(
      "⬡",
      "VICTORIES",
      "Beatboxing · Speakers Club",
      "#0d0d0d",
    ),
    link: "#victories",
    title: "VICTORIES",
    description: "Beatboxing, Speakers & Anchors Club",
  },
];

export default function WorldPage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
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

      {/* Back button */}
      <button
        onClick={() => router.push("/?skip=1")}
        className="absolute top-4 left-4 z-20 text-[11px] font-mono text-white/40 hover:text-white transition-colors border border-white/15 hover:border-white/30 px-3 py-1.5 bg-black/60"
      >
        ← BACK TO DASHBOARD
      </button>

      {/* Title */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 text-center">
        <h1 className="text-xl font-mono font-bold text-white tracking-[0.3em]">
          MY WORLD
        </h1>
        <p className="text-[10px] font-mono text-white/30 mt-1 tracking-[0.2em]">
          DRAG TO EXPLORE
        </p>
      </div>

      {/* InfiniteMenu fullscreen */}
      <div className="absolute inset-0 z-10">
        {isMounted && <InfiniteMenu items={menuItems} />}
      </div>
    </main>
  );
}
