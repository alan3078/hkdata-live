"use client";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, ExternalLink, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const dataSources = [
  {
    name: "急症室等候時間",
    description: "香港醫院管理局提供的公立醫院急症室等候時間數據",
    url: "https://www.ha.org.hk/opendata/aed/aedwtdata2-tc.json",
    updateFrequency: "每 15 分鐘",
    status: "active",
    fields: [
      "醫院名稱",
      "第一類等候時間",
      "第二類等候時間",
      "第三類等候時間 (中位數/95%)",
      "第四五類等候時間 (中位數/95%)",
    ],
  },
];

export default function DataSourcesPage() {
  return (
    <div className="flex flex-col">
      <Header title="數據來源" />

      <div className="flex-1 space-y-6 p-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">已連接的數據源</h2>
          <p className="text-sm text-muted-foreground">
            本平台使用的開放數據來源列表
          </p>
        </div>

        <div className="grid gap-4">
          {dataSources.map((source) => (
            <Card key={source.name}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Database className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{source.name}</CardTitle>
                      <CardDescription>{source.description}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={source.status === "active" ? "success" : "secondary"}>
                    {source.status === "active" ? "運作中" : "停用"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium">API 端點</p>
                    <code className="mt-1 block rounded bg-muted p-2 text-xs break-all">
                      {source.url}
                    </code>
                  </div>
                  <div>
                    <p className="text-sm font-medium">更新頻率</p>
                    <div className="mt-1 flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {source.updateFrequency}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium">數據欄位</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {source.fields.map((field) => (
                      <Badge key={field} variant="outline">
                        {field}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      查看 API
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Future Data Sources */}
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">更多數據源即將推出</CardTitle>
            <CardDescription>
              我們正在整合更多香港開放數據，包括交通、天氣、環境等資訊
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
