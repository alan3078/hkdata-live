"use client";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/providers/ThemeProvider";
import { Moon, Sun, Monitor } from "lucide-react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col">
      <Header title="設定" />

      <div className="flex-1 space-y-6 p-6">
        <Card>
          <CardHeader>
            <CardTitle>外觀</CardTitle>
            <CardDescription>自訂平台的外觀主題</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                onClick={() => setTheme("light")}
                className="flex items-center gap-2"
              >
                <Sun className="h-4 w-4" />
                淺色
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                onClick={() => setTheme("dark")}
                className="flex items-center gap-2"
              >
                <Moon className="h-4 w-4" />
                深色
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                onClick={() => setTheme("system")}
                className="flex items-center gap-2"
              >
                <Monitor className="h-4 w-4" />
                跟隨系統
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>數據更新</CardTitle>
            <CardDescription>設定數據自動更新的頻率</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              目前設定為每 5 分鐘自動更新一次數據。此設定暫時無法修改。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>語言</CardTitle>
            <CardDescription>選擇介面語言</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="default">繁體中文</Button>
              <Button variant="outline" disabled>
                English (即將推出)
              </Button>
              <Button variant="outline" disabled>
                简体中文 (即將推出)
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>關於</CardTitle>
            <CardDescription>HK DataFlow 平台資訊</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <strong>版本：</strong> 1.0.0 (Prototype)
            </p>
            <p>
              <strong>技術棧：</strong> Next.js 14+, Tailwind CSS, Shadcn UI, D3.js,
              TanStack Query
            </p>
            <p>
              <strong>數據來源：</strong> 香港醫院管理局開放數據
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
