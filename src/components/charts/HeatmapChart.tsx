"use client";

import { useEffect, useRef, useMemo } from "react";
import * as d3 from "d3";
import type { ParsedAEDData } from "@/types/aed";
import { getWaitTimeSeverity } from "@/lib/utils";

interface HeatmapChartProps {
  data: ParsedAEDData[];
}

const metrics = [
  { key: "t3p50Minutes" as const, label: "第三類(中位數)" },
  { key: "t3p95Minutes" as const, label: "第三類(95%)" },
  { key: "t45p50Minutes" as const, label: "第四五類(中位數)" },
  { key: "t45p95Minutes" as const, label: "第四五類(95%)" },
];

const severityColors = {
  low: "#10b981",
  medium: "#f59e0b",
  high: "#ef4444",
  critical: "#dc2626",
  unknown: "#374151",
};

export function HeatmapChart({ data }: HeatmapChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const heatmapData = useMemo(() => {
    const result: {
      hospital: string;
      metric: string;
      value: number | null;
      severity: "low" | "medium" | "high" | "critical" | "unknown";
    }[] = [];

    data.forEach((hospital) => {
      metrics.forEach((metric) => {
        const value = hospital[metric.key];
        result.push({
          hospital: hospital.hospName,
          metric: metric.label,
          value,
          severity: getWaitTimeSeverity(value),
        });
      });
    });

    return result;
  }, [data]);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 50, right: 30, bottom: 30, left: 180 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const cellHeight = 30;
    const height = data.length * cellHeight;

    const hospitals = data.map((d) => d.hospName);
    const metricLabels = metrics.map((m) => m.label);

    const g = svg
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const x = d3.scaleBand().domain(metricLabels).range([0, width]).padding(0.05);

    const y = d3
      .scaleBand()
      .domain(hospitals)
      .range([0, height])
      .padding(0.05);

    // X Axis (top)
    g.append("g")
      .call(d3.axisTop(x))
      .selectAll("text")
      .style("font-size", "11px")
      .attr("fill", "currentColor");

    // Y Axis
    g.append("g")
      .call(d3.axisLeft(y))
      .selectAll("text")
      .style("font-size", "11px")
      .attr("fill", "currentColor");

    // Cells
    g.selectAll(".cell")
      .data(heatmapData)
      .enter()
      .append("rect")
      .attr("class", "cell")
      .attr("x", (d) => x(d.metric) || 0)
      .attr("y", (d) => y(d.hospital) || 0)
      .attr("width", x.bandwidth())
      .attr("height", y.bandwidth())
      .attr("fill", (d) => severityColors[d.severity])
      .attr("rx", 4)
      .attr("opacity", 0)
      .transition()
      .duration(500)
      .delay((_, i) => i * 10)
      .attr("opacity", 1);

    // Text labels
    g.selectAll(".cell-text")
      .data(heatmapData)
      .enter()
      .append("text")
      .attr("class", "cell-text")
      .attr("x", (d) => (x(d.metric) || 0) + x.bandwidth() / 2)
      .attr("y", (d) => (y(d.hospital) || 0) + y.bandwidth() / 2)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .style("font-size", "10px")
      .style("fill", "white")
      .text((d) => (d.value !== null ? `${d.value}` : "-"));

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

    g.selectAll(".cell")
      .on("mouseover", function (event, d) {
        const cellData = d as { hospital: string; metric: string; value: number | null };
        d3.select(this).attr("stroke", "white").attr("stroke-width", 2);
        tooltip.style("visibility", "visible").html(
          `<strong>${cellData.hospital}</strong><br/>
           ${cellData.metric}: ${cellData.value !== null ? `${cellData.value} 分鐘` : "無資料"}`
        );
      })
      .on("mousemove", function (event) {
        tooltip
          .style("top", event.pageY - 10 + "px")
          .style("left", event.pageX + 10 + "px");
      })
      .on("mouseout", function () {
        d3.select(this).attr("stroke", "none");
        tooltip.style("visibility", "hidden");
      });

    return () => {
      tooltip.remove();
    };
  }, [data, heatmapData]);

  return (
    <div className="w-full overflow-x-auto">
      <svg ref={svgRef} className="w-full min-w-[600px]" />
    </div>
  );
}
