"use client";

import { Header } from "@/components/layout/Header";
import { AEDTable } from "@/components/aed/AEDTable";
import { AEDStatsCards } from "@/components/aed/AEDStatsCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useAEDData } from "@/hooks/useAEDData";
import { AlertCircle, Loader2, Search } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function AEDPage() {
  const { data, isLoading, isError, error, refetch, isRefetching } = useAEDData();
  const [searchTerm, setSearchTerm] = useState("");
  const [showCriticalOnly, setShowCriticalOnly] = useState(false);
  const [showHighWaitTime, setShowHighWaitTime] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxWaitTime, setMaxWaitTime] = useState(0);

  useEffect(() => {
    if (data) {
      const maxVal = Math.max(...data.waitTime.map(h => h.t45p50Minutes || 0));
      setMaxWaitTime(maxVal);
    }
  }, [data]);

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

    if (selectedCategory && maxWaitTime > 0) {
      filtered = filtered.filter((hospital) => {
        switch (selectedCategory) {
          case "t1":
            return hospital.t1wt.includes("搶救") || (hospital.t1p50Minutes && hospital.t1p50Minutes > maxWaitTime);
          case "t2":
            return hospital.t2wt.includes("搶救") || (hospital.t2p50Minutes && hospital.t2p50Minutes > maxWaitTime);
          case "t3":
            return hospital.t3p50Minutes > maxWaitTime;
          case "t45":
            return hospital.t45p50Minutes > maxWaitTime;
          default:
            return true;
        }
      });
    }

    return filtered;
  }, [data, searchTerm, showCriticalOnly, showHighWaitTime, selectedCategory, maxWaitTime]);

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

  const maxWaitTimeValue = Math.max(...data.waitTime.map(h => h.t45p50Minutes || 0));

  // Set default maxWaitTime to max if not set
  if (maxWaitTime === 0 && maxWaitTimeValue > 0) {
    setMaxWaitTime(maxWaitTimeValue);
  }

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
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search Box */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="搜尋醫院名稱..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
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

                {/* Category and Time Filter */}
                <div className="flex items-center gap-2">
                  <Select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-32"
                  >
                    <SelectItem value="">類別</SelectItem>
                    <SelectItem value="t1">T1</SelectItem>
                    <SelectItem value="t2">T2</SelectItem>
                    <SelectItem value="t3">T3</SelectItem>
                    <SelectItem value="t45">T4-5</SelectItem>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Slider
                      min={0}
                      max={maxWaitTimeValue}
                      value={maxWaitTime}
                      onValueChange={setMaxWaitTime}
                      className="w-40"
                    />
                    <span className="text-sm text-muted-foreground w-12 text-right">{maxWaitTime} 分</span>
                  </div>
                </div>
              </div>

              {/* Other Filters */}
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
