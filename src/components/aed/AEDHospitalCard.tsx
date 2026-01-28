"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ParsedAEDData } from "@/types/aed";
import { getWaitTimeSeverity } from "@/lib/utils";
import { Building2 } from "lucide-react";

const hospitalLogos: Record<string, string> = {
  // 廣華醫院
  "廣華醫院": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Tung_Wah_Group_of_Hospitals_logo.svg",
};

interface AEDHospitalCardProps {
  hospital: ParsedAEDData;
}

function getSeverityBadgeVariant(
  severity: "low" | "medium" | "high" | "critical" | "unknown"
) {
  const variantMap = {
    low: "success" as const,
    medium: "warning" as const,
    high: "destructive" as const,
    critical: "critical" as const,
    unknown: "unknown" as const,
  };
  return variantMap[severity];
}

export function AEDHospitalCard({ hospital }: AEDHospitalCardProps) {
  const isCritical =
    hospital.t1wt.includes("搶救") || hospital.t2wt.includes("搶救");

  const logoUrl = hospitalLogos[hospital.hospName];

  return (
    <Card className={isCritical ? "border-red-500 border-2" : ""}>
      <CardHeader className="flex flex-row items-center gap-3 pb-2">
        {logoUrl ? (
          <div className="h-10 w-10 overflow-hidden rounded-lg border bg-white">
            {/* Using img to keep it lightweight; the source is an SVG */}
            <img
              src={logoUrl}
              alt={`${hospital.hospName} 標誌`}
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>
        ) : (
          <div
            className={`rounded-lg p-2 ${
              isCritical ? "bg-red-500/20" : "bg-primary/10"
            }`}
          >
            <Building2
              className={`h-5 w-5 ${
                isCritical ? "text-red-500" : "text-primary"
              }`}
            />
          </div>
        )}
        <div className="flex-1">
          <CardTitle className="text-base">{hospital.hospName}</CardTitle>
          {isCritical && (
            <Badge variant="critical" className="mt-1">
              多名病人搶救中
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="space-y-1">
            <p className="text-muted-foreground">第三類(中位數)</p>
            <Badge
              variant={getSeverityBadgeVariant(
                getWaitTimeSeverity(hospital.t3p50Minutes)
              )}
            >
              {hospital.t3p50}
            </Badge>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">第三類(95%)</p>
            <Badge
              variant={getSeverityBadgeVariant(
                getWaitTimeSeverity(hospital.t3p95Minutes)
              )}
            >
              {hospital.t3p95}
            </Badge>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="space-y-1">
            <p className="text-muted-foreground">第四五類(中位數)</p>
            <Badge
              variant={getSeverityBadgeVariant(
                getWaitTimeSeverity(hospital.t45p50Minutes)
              )}
            >
              {hospital.t45p50}
            </Badge>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">第四五類(95%)</p>
            <Badge
              variant={getSeverityBadgeVariant(
                getWaitTimeSeverity(hospital.t45p95Minutes)
              )}
            >
              {hospital.t45p95}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
