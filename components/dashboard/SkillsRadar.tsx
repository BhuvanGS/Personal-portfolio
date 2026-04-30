"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";

const SKILLS = [
  { skill: "Machine Learning", level: 85 },
  { skill: "Cybersecurity", level: 80 },
  { skill: "Frontend Dev", level: 75 },
  { skill: "Data Analysis", level: 82 },
  { skill: "AI/ML", level: 88 },
  { skill: "RDBMS", level: 70 },
];

export function SkillsRadar() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 280;
    const height = 280;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 100;
    const levels = 5;
    const total = SKILLS.length;
    const angleSlice = (Math.PI * 2) / total;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const g = svg
      .append("g")
      .attr("transform", `translate(${centerX},${centerY})`);

    // Grid circles
    for (let i = 1; i <= levels; i++) {
      g.append("circle")
        .attr("r", (radius / levels) * i)
        .attr("fill", "none")
        .attr("stroke", "#ffffff")
        .attr("stroke-opacity", 0.1 + i * 0.04)
        .attr("stroke-width", 0.5);
    }

    // Axis lines
    SKILLS.forEach((_, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", radius * Math.cos(angle))
        .attr("y2", radius * Math.sin(angle))
        .attr("stroke", "#ffffff")
        .attr("stroke-opacity", 0.15)
        .attr("stroke-width", 0.5);
    });

    // Axis labels
    SKILLS.forEach((d, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const labelRadius = radius + 20;
      g.append("text")
        .attr("x", labelRadius * Math.cos(angle))
        .attr("y", labelRadius * Math.sin(angle))
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "middle")
        .attr("fill", "#ffffff")
        .attr("font-size", "8px")
        .attr("font-family", "monospace")
        .attr("opacity", 0.6)
        .text(d.skill);
    });

    // Data area
    const radarLine = d3
      .lineRadial<{ skill: string; level: number }>()
      .radius((d) => (d.level / 100) * radius)
      .angle((_, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    const dataWithClose = [...SKILLS, SKILLS[0]];

    // Glow area
    g.append("path")
      .datum(dataWithClose)
      .attr("d", radarLine as never)
      .attr("fill", "#ffffff")
      .attr("fill-opacity", 0)
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2)
      .attr("stroke-opacity", 0)
      .transition()
      .duration(2000)
      .delay(500)
      .attr("fill-opacity", 0.06)
      .attr("stroke-opacity", 0.7);

    // Data points
    SKILLS.forEach((d, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const r = (d.level / 100) * radius;
      g.append("circle")
        .attr("cx", r * Math.cos(angle))
        .attr("cy", r * Math.sin(angle))
        .attr("r", 0)
        .attr("fill", "#ffffff")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 1)
        .transition()
        .duration(1000)
        .delay(800 + i * 150)
        .attr("r", 3);
    });

    // Center dot
    g.append("circle")
      .attr("r", 2)
      .attr("fill", "#ffffff")
      .attr("opacity", 0.5);
  }, []);

  return (
    <div className="w-full">
      <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-2">
        Skill Matrix
      </div>
      <svg ref={svgRef} className="w-full h-auto" />
    </div>
  );
}
