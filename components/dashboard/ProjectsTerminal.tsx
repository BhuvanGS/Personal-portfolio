"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const PROJECTS = [
  {
    id: "ECHOWATCH",
    name: "EchoWatch",
    subtitle: "Multilayered AI Monitor",
    date: "JUL 25 - DEC 25",
    status: "DEPLOYED",
    description:
      "Comprehensive AI security and governance platform designed to monitor, evaluate, and control AI behavior in real-time. Features dual-layer guardian system — ASTGuardian for code analysis and ChatGuardian for independent AI behavior assessment.",
    tech: ["AI/ML", "Python", "Security", "Real-time"],
    metrics: { uptime: "99.7%", threats: "2.4K", scans: "180K" },
  },
  {
    id: "SYNTHEON",
    name: "Syntheon",
    subtitle: "AI Task Automation",
    date: "APR 7 - PRESENT",
    status: "ACTIVE",
    description:
      "System that eliminates manual ticketing by turning meetings into automatically generated, assigned, and evolving tasks. Context-aware engine for role-based task distribution, dependency resolution, and explainable decision-making.",
    tech: ["NLP", "RBAC", "Workflow", "Enterprise"],
    metrics: { tasks: "12K+", teams: "45", efficiency: "+340%" },
  },
  {
    id: "GHOSTSHELL",
    name: "GhostShell",
    subtitle: "Red-Team & Vuln Assessment",
    date: "SEP 25 - DEC 10",
    status: "DEPLOYED",
    description:
      "Automated red-teaming and vulnerability assessment platform. Operates like a virtual cybersecurity team with AI-driven analysis, structured testing workflows, and reporting modules to simulate real-world attack scenarios.",
    tech: ["Security", "AI", "Penetration", "Analysis"],
    metrics: { vulns: "850+", reports: "120", coverage: "94%" },
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.3 + index * 0.2,
        ease: "power2.out",
      },
    );
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="border border-white/15 hover:border-white/40 transition-all duration-300 cursor-pointer opacity-0"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-white/30">
              #{project.id}
            </span>
            <h3 className="text-sm font-mono font-bold text-white">
              {project.name}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-[9px] font-mono px-2 py-0.5 border ${project.status === "ACTIVE" ? "text-white border-white/30" : "text-white/70 border-white/20"}`}
            >
              {project.status}
            </span>
          </div>
        </div>

        <div className="text-[11px] font-mono text-white/40 mb-2">
          {project.subtitle} — {project.date}
        </div>

        {expanded && (
          <div className="mt-3 space-y-3 animate-in fade-in duration-300">
            <p className="text-[11px] font-mono text-white/60 leading-relaxed">
              {project.description}
            </p>

            <div className="flex gap-4">
              {Object.entries(project.metrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-sm font-mono font-bold text-white">
                    {value}
                  </div>
                  <div className="text-[8px] font-mono text-white/30 uppercase">
                    {key}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-1 mt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[8px] font-mono text-white/50 border border-white/10 px-1.5 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsTerminal() {
  const termRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    const terminalLines = [
      "> scanning project database...",
      "> found 3 active deployments",
      "> loading project manifests...",
      "> rendering project cards...",
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        setLines((prev) => [...prev, terminalLines[i]]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowProjects(true), 500);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={termRef} className="border border-white/15 h-full flex flex-col">
      {/* Terminal header */}
      <div className="flex items-center border-b border-white/15 px-3 py-2">
        <div className="flex gap-3">
          <span className="text-[10px] font-mono text-white font-bold">
            MAIN - projects
          </span>
          <span className="text-[10px] font-mono text-white/20">EMPTY</span>
          <span className="text-[10px] font-mono text-white/20">EMPTY</span>
          <span className="text-[10px] font-mono text-white/20">EMPTY</span>
        </div>
      </div>

      {/* Terminal content */}
      <div className="flex-1 p-3 overflow-y-auto scrollbar-thin">
        {/* Terminal output lines */}
        <div className="space-y-1 mb-4">
          {lines.map((line, i) => (
            <div key={i} className="text-[11px] font-mono text-white/50">
              {line}
            </div>
          ))}
        </div>

        {/* Project cards */}
        {showProjects && (
          <div className="space-y-3">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
