"use client";

import { useEffect, useRef, useMemo } from "react";
import * as d3 from "d3";
import type { ParsedAEDData } from "@/types/aed";
import { getWaitTimeSeverity } from "@/lib/utils";

interface WaitTimeChartProps {
  data: ParsedAEDData[];
  metric: "t3p50Minutes" | "t3p95Minutes" | "t45p50Minutes" | "t45p95Minutes";
  title: string;
}

const severityColors = {
  low: "#10b981",
  medium: "#f59e0b",
  high: "#ef4444",
  critical: "#dc2626",
  unknown: "#6b7280",
};

export function WaitTimeChart({ data, metric, title }: WaitTimeChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const chartData = useMemo(() => {
    return data
      .filter((d) => d[metric] !== null)
      .map((d) => ({
        name: d.hospName,
        value: d[metric] as number,
        severity: getWaitTimeSeverity(d[metric]),
      }))
      .sort((a, b) => b.value - a.value);
  }, [data, metric]);

  useEffect(() => {
    if (!svgRef.current || chartData.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 100, left: 60 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const x = d3
      .scaleBand()
      .domain(chartData.map((d) => d.name))
      .range([0, width])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(chartData, (d) => d.value) || 0])
      .nice()
      .range([height, 0]);

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-45)")
      .style("text-anchor", "end")
      .style("font-size", "10px")
      .attr("fill", "currentColor");

    // Y Axis
    g.append("g")
      .call(d3.axisLeft(y).tickFormat((d) => `${d}分鐘`))
      .selectAll("text")
      .attr("fill", "currentColor");

    // Grid lines
    g.append("g")
      .attr("class", "grid")
      .call(
        d3
          .axisLeft(y)
          .tickSize(-width)
          .tickFormat(() => "")
      )
      .selectAll("line")
      .attr("stroke", "currentColor")
      .attr("stroke-opacity", 0.1);

    // Bars
    g.selectAll(".bar")
      .data(chartData)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d) => x(d.name) || 0)
      .attr("y", height)
      .attr("width", x.bandwidth())
      .attr("height", 0)
      .attr("fill", (d) => severityColors[d.severity])
      .attr("rx", 4)
      .transition()
      .duration(800)
      .attr("y", (d) => y(d.value))
      .attr("height", (d) => height - y(d.value));

    // Tooltip
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "d3-tooltip")
      .style("position", "absolute")
      .style("visibility", "hidden")
      .style("background-color", "var(--card)")
      .style("border", "1px solid var(--border)")
      .style("border-radius", "8px")
      .style("padding", "12px")
      .style("font-size", "12px")
      .style("color", "var(--foreground)")
      .style("box-shadow", "0 4px 6px -1px rgb(0 0 0 / 0.1)")
      .style("z-index", "1000");

    g.selectAll(".bar")
      .on("mouseover", function (event, d) {
        const data = d as { name: string; value: number; severity: string };
        d3.select(this).attr("opacity", 0.8);
        tooltip
          .style("visibility", "visible")
          .html(
            `<strong>${data.name}</strong><br/>等候時間: ${data.value} 分鐘`
          );
      })
      .on("mousemove", function (event) {
        tooltip
          .style("top", event.pageY - 10 + "px")
          .style("left", event.pageX + 10 + "px");
      })
      .on("mouseout", function () {
        d3.select(this).attr("opacity", 1);
        tooltip.style("visibility", "hidden");
      });

    return () => {
      tooltip.remove();
    };
  }, [chartData]);

  return (
    <div className="w-full">
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      <svg ref={svgRef} className="h-[400px] w-full" />
    </div>
  );
}
