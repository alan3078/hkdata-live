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
      const parsedWaitTime = data.waitTime.map((item) => ({
        ...item,
        t3p50Minutes: parseWaitTime(item.t3p50),
        t3p95Minutes: parseWaitTime(item.t3p95),
        t45p50Minutes: parseWaitTime(item.t45p50),
        t45p95Minutes: parseWaitTime(item.t45p95),
      }));
      return {
        waitTime: parsedWaitTime,
        updateTime: data.updateTime,
      };
    },
  });
}
