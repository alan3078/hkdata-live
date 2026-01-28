"use client";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, BarChart3, Stethoscope, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { useAEDData } from "@/hooks/useAEDData";
import { Badge } from "@/components/ui/badge";

const healthNav = [
  {
    title: "醫療服務監測",
    subId: "services",
    icon: Stethoscope,
    items: [
      { label: "急症室等候時間", href: "/health/aed", status: "live" },
      { label: "住院服務量", status: "coming" },
    ],
  },
  {
    title: "流行病監測",
    subId: "epidemic",
    icon: Activity,
    items: [
      { label: "流感速遞", status: "coming" },
      { label: "COVID-19 數據回顧", status: "coming" },
      { label: "疫苗接種", status: "coming" },
    ],
  },
  {
    title: "公共衛生統計",
    subId: "statistics",
    icon: BarChart3,
    items: [
      { label: "出生/死亡統計", status: "coming" },
      { label: "註冊藥劑名單", status: "coming" },
      { label: "醫療開支", status: "coming" },
    ],
  },
];

export default function HealthCategoryPage() {
  const { data } = useAEDData();

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="衛生" showBackButton backHref="/" />

      <div className="flex-1 space-y-8 p-6 max-w-6xl mx-auto w-full">
        {/* Category Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center">
              <Activity className="h-8 w-8 text-red-500" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">衛生</h1>
              <p className="text-lg text-muted-foreground">Health</p>
            </div>
          </div>
          <p className="text-muted-foreground max-w-3xl">
            醫院管理局開放數據，包括急症室等候時間、醫院資訊及相關醫療服務數據視覺化
          </p>
        </div>

        {/* Real-time Status Card */}
        {data && (
          <Card className="bg-gradient-to-r from-red-500/10 to-red-500/5 border-red-500/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-6 w-6 text-red-500" />
                  <CardTitle>實時數據監控</CardTitle>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>最後更新：{data.updateTime}</span>
                </div>
              </div>
              <CardDescription>
                整合香港醫院管理局開放數據，提供即時醫療服務資訊
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* Health Sub-Categories */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">數據子分類</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {healthNav.map((section) => {
              const Icon = section.icon;
              return (
                <Card
                  key={section.subId}
                  className="hover:shadow-xl transition-all h-full border-border/60"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{section.title}</CardTitle>
                        <CardDescription>{section.subId}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {section.items.map((item) => (
                      item.href ? (
                        <Link key={item.label} href={item.href}>
                          <div className="flex items-center justify-between rounded-lg border px-3 py-2 hover:border-primary hover:text-primary transition-colors">
                            <span>{item.label}</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </Link>
                      ) : (
                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-lg border px-3 py-2 text-muted-foreground"
                        >
                          <span>{item.label}</span>
                          <Badge variant="secondary">即將推出</Badge>
                        </div>
                      )
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>關於醫療數據</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              本分類整合香港醫院管理局的開放數據，提供全港公立醫院的即時資訊和統計數據。
            </p>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">數據來源：</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>醫院管理局開放數據平台</li>
                <li>即時更新急症室等候時間</li>
                <li>醫院服務範圍與聯絡資訊</li>
                <li>歷史數據趨勢分析</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
