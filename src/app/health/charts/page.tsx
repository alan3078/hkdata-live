"use client";

import { Header } from "@/components/layout/Header";
import { WaitTimeChart } from "@/components/charts/WaitTimeChart";
import { HeatmapChart } from "@/components/charts/HeatmapChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAEDData } from "@/hooks/useAEDData";
import { AlertCircle, Loader2 } from "lucide-react";

export default function ChartsPage() {
  const { data, isLoading, isError, error, refetch, isRefetching } = useAEDData();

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
        title="圖表分析"
        onRefresh={() => refetch()}
        isRefreshing={isRefetching}
        showBackButton
        backHref="/health"
      />

      <div className="flex-1 space-y-6 p-6">
        <Tabs defaultValue="bar">
          <TabsList>
            <TabsTrigger value="bar">柱狀圖</TabsTrigger>
            <TabsTrigger value="heatmap">熱力圖</TabsTrigger>
          </TabsList>

          <TabsContent value="bar" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>第三類等候時間 (中位數)</CardTitle>
                </CardHeader>
                <CardContent>
                  <WaitTimeChart
                    data={data.waitTime}
                    metric="t3p50Minutes"
                    title=""
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>第三類等候時間 (95%)</CardTitle>
                </CardHeader>
                <CardContent>
                  <WaitTimeChart
                    data={data.waitTime}
                    metric="t3p95Minutes"
                    title=""
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>第四五類等候時間 (中位數)</CardTitle>
                </CardHeader>
                <CardContent>
                  <WaitTimeChart
                    data={data.waitTime}
                    metric="t45p50Minutes"
                    title=""
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>第四五類等候時間 (95%)</CardTitle>
                </CardHeader>
                <CardContent>
                  <WaitTimeChart
                    data={data.waitTime}
                    metric="t45p95Minutes"
                    title=""
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="heatmap">
            <Card>
              <CardHeader>
                <CardTitle>等候時間熱力圖</CardTitle>
              </CardHeader>
              <CardContent>
                <HeatmapChart data={data.waitTime} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
