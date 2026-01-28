"use client";

import { useQuery } from "@tanstack/react-query";
import type { AEDResponse, ParsedAEDData } from "@/types/aed";
import { parseWaitTime } from "@/lib/utils";

const AED_API_URL = "https://www.ha.org.hk/opendata/aed/aedwtdata2-tc.json";

async function fetchAEDData(): Promise<AEDResponse> {
  const response = await fetch(AED_API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch AED data");
  }
  return response.json();
}

export function useAEDData() {
  return useQuery({
    queryKey: ["aed-wait-time"],
    queryFn: fetchAEDData,
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 4 * 60 * 1000, // Data is fresh for 4 minutes
    select: (data): { waitTime: ParsedAEDData[]; updateTime: string } => {
      const parsedWaitTime = data.waitTime.map((item) => {
        const t3p50 = parseWaitTime(item.t3p50);
        const t3p95 = parseWaitTime(item.t3p95);
        const t45p50 = parseWaitTime(item.t45p50);
        const t45p95 = parseWaitTime(item.t45p95);

        return {
          ...item,
          t3p50Minutes: t3p50,
          t3p95Minutes: t3p95,
          t45p50Minutes: t45p50,
          t45p95Minutes: t45p95,
          t3p50MinutesSafe: t3p50 ?? 0,
          t3p95MinutesSafe: t3p95 ?? 0,
          t45p50MinutesSafe: t45p50 ?? 0,
          t45p95MinutesSafe: t45p95 ?? 0,
        };
      });
      return {
        waitTime: parsedWaitTime,
        updateTime: data.updateTime,
      };
    },
  });
}
