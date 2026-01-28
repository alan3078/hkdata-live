import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Parse Chinese time strings to minutes for comparison
export function parseWaitTime(timeStr: string): number | null {
  if (!timeStr || timeStr === "不適用" || timeStr.includes("搶救")) {
    return null;
  }

  // Handle "少於 15 分鐘" format
  if (timeStr.includes("少於")) {
    const match = timeStr.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  }

  // Handle "X 分鐘" format
  if (timeStr.includes("分鐘")) {
    const match = timeStr.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  }

  // Handle "X.X 小時" or "X 小時" format
  if (timeStr.includes("小時")) {
    const match = timeStr.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) * 60 : null;
  }

  return null;
}

// Get severity color based on wait time
export function getWaitTimeSeverity(minutes: number | null): "low" | "medium" | "high" | "critical" | "unknown" {
  if (minutes === null) return "unknown";
  if (minutes <= 30) return "low";
  if (minutes <= 60) return "medium";
  if (minutes <= 120) return "high";
  return "critical";
}

// Format time for display
export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} 分鐘`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} 小時`;
  }
  return `${hours} 小時 ${mins} 分鐘`;
}
