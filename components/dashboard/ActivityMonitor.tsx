"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export function ActivityMonitor() {
  const svgRef = useRef<SVGSVGElement>(null);
  const dataRef = useRef<number[]>(Array.from({ length: 60 }, () => 25));
  const [upSpeed, setUpSpeed] = useState("0.0");
  const [downSpeed, setDownSpeed] = useState("0.0");

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 280;
    const height = 80;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const xScale = d3.scaleLinear().domain([0, 59]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, 60]).range([height, 0]);

    const area = d3
      .area<number>()
      .x((_, i) => xScale(i))
      .y0(height)
      .y1((d) => yScale(d))
      .curve(d3.curveBasis);

    const line = d3
      .line<number>()
      .x((_, i) => xScale(i))
      .y((d) => yScale(d))
      .curve(d3.curveBasis);

    // Gradient
    const gradient = svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "activityGradient")
      .attr("x1", "0")
      .attr("y1", "0")
      .attr("x2", "0")
      .attr("y2", "1");

    gradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#ffffff")
      .attr("stop-opacity", 0.3);
    gradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#ffffff")
      .attr("stop-opacity", 0.02);

    const areaPath = svg.append("path").attr("fill", "url(#activityGradient)");

    const linePath = svg
      .append("path")
      .attr("fill", "none")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1.5)
      .attr("stroke-opacity", 0.8);

    function update() {
      dataRef.current.shift();
      dataRef.current.push(Math.random() * 40 + 10);

      areaPath.datum(dataRef.current).attr("d", area);
      linePath.datum(dataRef.current).attr("d", line);

      setUpSpeed((Math.random() * 5 + 1).toFixed(1));
      setDownSpeed((Math.random() * 15 + 5).toFixed(1));
    }

    update();
    const interval = setInterval(update, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-2">
        Network Traffic
      </div>
      <svg ref={svgRef} className="w-full h-auto" />
      <div className="flex justify-between text-[9px] font-mono text-white/30 mt-1">
        <span>UP: {upSpeed} MB/s</span>
        <span>DOWN: {downSpeed} MB/s</span>
      </div>
    </div>
  );
}
