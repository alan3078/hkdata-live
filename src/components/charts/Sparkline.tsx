"use client";

import React from "react";
import { LineChart, Line, XAxis, ResponsiveContainer } from "recharts";

interface SparklineProps {
  data: number[];
  stroke?: string;
  dotColor?: string;
  width?: number;
  height?: number;
}

export default function Sparkline({ data, stroke = "#3b82f6", dotColor = "#3b82f6", width = 80, height = 40 }: SparklineProps) {
  const chartData = data.map((v, i) => ({ value: v, index: i }));

  return (
    <div style={{ width, height }} className="overflow-visible">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis dataKey="index" hide />
          <Line
            type="monotone"
            dataKey="value"
            stroke={stroke}
            strokeWidth={2}
            dot={{ r: 1.5, stroke: 'none', fill: dotColor }}
            activeDot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
