"use client";

import { Header } from "@/components/layout/Header";
import { AEDTable } from "@/components/aed/AEDTable";
import { AEDStatsCards } from "@/components/aed/AEDStatsCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAEDData } from "@/hooks/useAEDData";
import { AlertCircle, Loader2, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function AEDPage() {
  const { data, isLoading, isError, error, refetch, isRefetching } = useAEDData();
  const [searchTerm, setSearchTerm] = useState("");
  const [showCriticalOnly, setShowCriticalOnly] = useState(false);
  const [showHighWaitTime, setShowHighWaitTime] = useState(false);

  const filteredData = useMemo(() => {
    if (!data) return [];
    let filtered = data.waitTime;

    if (searchTerm) {
      filtered = filtered.filter((hospital) =>
        hospital.hospName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (showCriticalOnly) {
      filtered = filtered.filter(
        (hospital) =>
          hospital.t1wt.includes("搶救") || hospital.t2wt.includes("搶救")
      );
    }

    if (showHighWaitTime) {
      filtered = filtered.filter(
        (hospital) => hospital.t3p50Minutes > 120 || hospital.t45p50Minutes > 180
      );
    }

    return filtered;
  }, [data, searchTerm, showCriticalOnly, showHighWaitTime]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">載入數據中...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
          <p className="mt-2 text-destructive">
            載入失敗：{error?.message || "未知錯誤"}
          </p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="flex flex-col">
      <Header
        title="急症室數據"
        onRefresh={() => refetch()}
        isRefreshing={isRefetching}
        showBackButton
        backHref="/health"
      />

      <div className="flex-1 space-y-6 p-6">
        <AEDStatsCards data={data.waitTime} updateTime={data.updateTime} />

        <Card>
          <CardHeader>
            <CardTitle>各醫院急症室等候時間</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="搜尋醫院名稱..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background px-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="critical"
                    checked={showCriticalOnly}
                    onCheckedChange={(checked) => setShowCriticalOnly(checked === true)}
                  />
                  <Label
                    htmlFor="critical"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    只顯示搶救中
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="highwait"
                    checked={showHighWaitTime}
                    onCheckedChange={(checked) => setShowHighWaitTime(checked === true)}
                  />
                  <Label
                    htmlFor="highwait"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    長等候時間
                  </Label>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              顯示 {filteredData.length} / {data.waitTime.length} 間醫院
            </div>

            <AEDTable data={filteredData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
