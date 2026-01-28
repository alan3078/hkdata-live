"use client";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ParsedAEDData } from "@/types/aed";
import { getWaitTimeSeverity } from "@/lib/utils";
import { Building2, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";

const hospitalLogos: Record<string, string> = {
  "廣華醫院": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Tung_Wah_Group_of_Hospitals_logo.svg",
};

interface AEDTableProps {
  data: ParsedAEDData[];
}

type SortField = "name" | "t3p50" | "t3p95" | "t45p50" | "t45p95";
type SortOrder = "asc" | "desc" | null;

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

export function AEDTable({ data }: AEDTableProps) {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);

  const sortedData = useMemo(() => {
    if (!sortField || !sortOrder) return data;

    return [...data].sort((a, b) => {
      let aValue: number | string;
      let bValue: number | string;

      switch (sortField) {
        case "name":
          aValue = a.hospName;
          bValue = b.hospName;
          break;
        case "t3p50":
          aValue = a.t3p50Minutes;
          bValue = b.t3p50Minutes;
          break;
        case "t3p95":
          aValue = a.t3p95Minutes;
          bValue = b.t3p95Minutes;
          break;
        case "t45p50":
          aValue = a.t45p50Minutes;
          bValue = b.t45p50Minutes;
          break;
        case "t45p95":
          aValue = a.t45p95Minutes;
          bValue = b.t45p95Minutes;
          break;
        default:
          return 0;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue, "zh-HK")
          : bValue.localeCompare(aValue, "zh-HK");
      }

      return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
    });
  }, [data, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortField(null);
        setSortOrder(null);
      }
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => {
    const isActive = sortField === field;
    const Icon = !isActive
      ? ArrowUpDown
      : sortOrder === "asc"
      ? ArrowUp
      : ArrowDown;

    return (
      <Button
        variant="ghost"
        size="sm"
        className="h-8 -ml-3 hover:bg-accent"
        onClick={() => handleSort(field)}
      >
        {children}
        <Icon className="ml-2 h-4 w-4" />
      </Button>
    );
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[200px]">
            <SortButton field="name">醫院名稱</SortButton>
          </TableHead>
          <TableHead>第一類</TableHead>
          <TableHead>第二類</TableHead>
          <TableHead>
            <SortButton field="t3p50">第三類(中位數)</SortButton>
          </TableHead>
          <TableHead>
            <SortButton field="t3p95">第三類(95%)</SortButton>
          </TableHead>
          <TableHead>
            <SortButton field="t45p50">第四五類(中位數)</SortButton>
          </TableHead>
          <TableHead>
            <SortButton field="t45p95">第四五類(95%)</SortButton>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedData.map((hospital) => {
          const logoUrl = hospitalLogos[hospital.hospName];
          
          return (
            <TableRow key={hospital.hospName}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  {logoUrl ? (
                    <div className="h-8 w-8 overflow-hidden rounded border bg-white flex-shrink-0">
                      <img
                        src={logoUrl}
                        alt={`${hospital.hospName} 標誌`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <span>{hospital.hospName}</span>
                </div>
              </TableCell>
            <TableCell>
              <Badge
                variant={
                  hospital.t1wt.includes("搶救") ? "critical" : "success"
                }
              >
                {hospital.t1wt}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  hospital.t2wt.includes("搶救") ? "critical" : "success"
                }
              >
                {hospital.t2wt}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={getSeverityBadgeVariant(
                  getWaitTimeSeverity(hospital.t3p50Minutes)
                )}
              >
                {hospital.t3p50}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={getSeverityBadgeVariant(
                  getWaitTimeSeverity(hospital.t3p95Minutes)
                )}
              >
                {hospital.t3p95}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={getSeverityBadgeVariant(
                  getWaitTimeSeverity(hospital.t45p50Minutes)
                )}
              >
                {hospital.t45p50}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={getSeverityBadgeVariant(
                  getWaitTimeSeverity(hospital.t45p95Minutes)
                )}
              >
                {hospital.t45p95}
              </Badge>
            </TableCell>
          </TableRow>
        );
        })}
      </TableBody>
    </Table>
  );
}
