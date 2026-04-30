"use client";

import { useState, useEffect } from "react";

export function CyberClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  const day = time
    .toLocaleDateString("en-US", { weekday: "short" })
    .toUpperCase();
  const month = time
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();
  const date = time.getDate().toString().padStart(2, "0");
  const year = time.getFullYear();

  return (
    <div className="font-mono text-white">
      <div className="text-6xl md:text-7xl font-bold tracking-wider leading-none">
        {hours}
        <span className="animate-pulse">:</span>
        {minutes}
        <span className="text-white/40 text-4xl ml-2">{seconds}</span>
      </div>
      <div className="text-sm tracking-[0.3em] text-white/50 mt-2">
        {day} {month} {date} {year}
      </div>
    </div>
  );
}
