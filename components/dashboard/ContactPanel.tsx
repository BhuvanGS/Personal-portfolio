"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const LINKS = [
  {
    label: "EMAIL",
    value: "gsbhuvan78@gmail.com",
    href: "mailto:gsbhuvan78@gmail.com",
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/bhuvan-gs",
    href: "https://www.linkedin.com/in/bhuvan-gs",
  },
  { label: "PHONE", value: "+91 9902680981", href: "tel:+919902680981" },
];

export function ContactPanel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const items = containerRef.current.querySelectorAll(".contact-item");
    gsap.fromTo(
      items,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.15,
        delay: 1,
        ease: "power2.out",
      },
    );
  }, []);

  return (
    <div ref={containerRef} className="border border-white/15 p-3">
      <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-3">
        Comms Channel
      </div>
      <div className="space-y-2">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item block opacity-0 group"
          >
            <div className="flex justify-between items-center py-1 border-b border-white/10 group-hover:border-white/25 transition-colors">
              <span className="text-[9px] font-mono text-white/30">
                {link.label}
              </span>
              <span className="text-[10px] font-mono text-white/60 group-hover:text-white transition-colors">
                {link.value}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
