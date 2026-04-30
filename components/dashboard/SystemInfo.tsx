"use client";

import { useState, useEffect } from "react";

const TECH_STACK = [
  { name: "Machine Learning", load: 88 },
  { name: "Cybersecurity", load: 80 },
  { name: "Frontend Dev", load: 75 },
  { name: "RDBMS", load: 70 },
  { name: "Data Analysis", load: 82 },
  { name: "AI/ML Systems", load: 90 },
];

export function SystemInfo() {
  const [loads, setLoads] = useState(TECH_STACK.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoads(TECH_STACK.map((t) => t.load));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-4">
      <div className="border border-white/15 p-3">
        <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-3">
          System Profile
        </div>
        <div className="space-y-1 text-[11px] font-mono">
          <div className="flex justify-between">
            <span className="text-white/40">OPERATOR</span>
            <span className="text-white">BHUVAN GS</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">LOCATION</span>
            <span className="text-white/80">Bangalore, IN</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">STATUS</span>
            <span className="text-white">● ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">DEGREE</span>
            <span className="text-white/80">BCA Data Science</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">INSTITUTE</span>
            <span className="text-white/80 text-right text-[10px]">
              Presidency Univ
            </span>
          </div>
        </div>
      </div>

      <div className="border border-white/15 p-3">
        <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-3">
          Core Modules
        </div>
        <div className="space-y-2">
          {TECH_STACK.map((tech, i) => (
            <div key={tech.name}>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-white/60">{tech.name}</span>
                <span className="text-white">{loads[i]}%</span>
              </div>
              <div className="h-1 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-white/50 transition-all duration-[2000ms] ease-out"
                  style={{ width: `${loads[i]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-white/15 p-3">
        <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-3">
          Certifications
        </div>
        <div className="space-y-1 text-[10px] font-mono text-white/60">
          <div>▸ FreeCodeCamp Verified</div>
        </div>
      </div>

      <div className="border border-white/15 p-3">
        <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-3">
          Languages
        </div>
        <div className="flex flex-wrap gap-1">
          {["English", "Kannada", "Hindi", "Telugu"].map((lang) => (
            <span
              key={lang}
              className="text-[9px] font-mono text-white/60 border border-white/15 px-2 py-0.5"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
