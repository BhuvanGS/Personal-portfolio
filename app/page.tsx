"use client";

import { useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { IntroSequence } from "@/components/IntroSequence";
import { CyberDashboard } from "@/components/dashboard/CyberDashboard";

export default function Home() {
  const searchParams = useSearchParams();
  const skipIntro = searchParams.get("skip") === "1";
  const [showDashboard, setShowDashboard] = useState(skipIntro);

  const handleIntroComplete = useCallback(() => {
    setShowDashboard(true);
  }, []);

  return (
    <main className="w-full min-h-screen bg-black">
      {!showDashboard ? (
        <IntroSequence onComplete={handleIntroComplete} />
      ) : (
        <div className="animate-in fade-in duration-1000">
          <CyberDashboard />
        </div>
      )}
    </main>
  );
}
