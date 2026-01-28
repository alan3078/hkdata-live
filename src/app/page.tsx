"use client";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    title: "衛生",
    titleEn: "Health",
    description: "醫院管理局數據、急症室等候時間、醫院資訊",
    icon: Activity,
    href: "/health",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
  },
  // Future categories can be added here
  // {
  //   title: "交通",
  //   titleEn: "Transport",
  //   description: "交通數據、路面情況、公共交通資訊",
  //   icon: Bus,
  //   href: "/transport",
  //   color: "text-blue-500",
  //   bgColor: "bg-blue-500/10",
  //   borderColor: "border-blue-500/20",
  // },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Header title="HK DataFlow" />

      <div className="flex-1 space-y-8 p-6 max-w-6xl mx-auto w-full">
        {/* Categories */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">數據分類</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.href} href={category.href}>
                  <Card
                    className={`hover:shadow-xl transition-all cursor-pointer h-full hover:scale-[1.02] border-2 ${category.borderColor}`}
                  >
                    <CardHeader className="space-y-4">
                      <div className={`w-16 h-16 rounded-2xl ${category.bgColor} flex items-center justify-center`}>
                        <Icon className={`h-8 w-8 ${category.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-1">{category.title}</CardTitle>
                        <p className="text-sm text-muted-foreground font-normal">
                          {category.titleEn}
                        </p>
                      </div>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm font-medium text-primary">
                        <span>進入分類</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* About Section */}
        <Card>
          <CardHeader>
            <CardTitle>關於平台</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              HK DataFlow 是一個香港政府開放數據視覺化平台，專注於將複雜的數據轉化為易於理解的圖表和資訊。
            </p>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">平台特色：</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>分類整理不同範疇的政府開放數據</li>
                <li>實時更新數據資訊</li>
                <li>互動式數據視覺化圖表</li>
                <li>深色/淺色主題切換</li>
                <li>響應式設計，支援各種裝置</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
