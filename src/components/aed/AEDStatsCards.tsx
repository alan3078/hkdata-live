"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ParsedAEDData } from "@/types/aed";
import { Activity, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { useMemo } from "react";

interface AEDStatsCardsProps {
  data: ParsedAEDData[];
  updateTime: string;
}

export function AEDStatsCards({ data, updateTime }: AEDStatsCardsProps) {
  const stats = useMemo(() => {
    const validT3Data = data.filter((d) => d.t3p50Minutes !== null);
    const validT45Data = data.filter((d) => d.t45p50Minutes !== null);

    const avgT3 =
      validT3Data.length > 0
        ? Math.round(
            validT3Data.reduce((acc, d) => acc + (d.t3p50Minutes || 0), 0) /
              validT3Data.length
          )
        : 0;

    const avgT45 =
      validT45Data.length > 0
        ? Math.round(
            validT45Data.reduce((acc, d) => acc + (d.t45p50Minutes || 0), 0) /
              validT45Data.length
          )
        : 0;

    const criticalHospitals = data.filter(
      (d) => d.t1wt.includes("搶救") || d.t2wt.includes("搶救")
    ).length;

    const longestWait = validT45Data.reduce((max, d) => {
      return (d.t45p50Minutes || 0) > (max.t45p50Minutes || 0) ? d : max;
    }, validT45Data[0]);

    return {
      totalHospitals: data.length,
      avgT3,
      avgT45,
      criticalHospitals,
      longestWait,
    };
  }, [data]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">急症室數目</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalHospitals}</div>
          <p className="text-xs text-muted-foreground">
            更新時間：{updateTime}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            第三類平均等候時間
          </CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.avgT3} 分鐘</div>
          <Badge variant={stats.avgT3 > 60 ? "warning" : "success"}>
            {stats.avgT3 > 60 ? "較長等候" : "正常"}
          </Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            第四五類平均等候時間
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.avgT45} 分鐘</div>
          <p className="text-xs text-muted-foreground">
            約 {Math.round(stats.avgT45 / 60 * 10) / 10} 小時
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">搶救中醫院</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.criticalHospitals}</div>
          <Badge variant={stats.criticalHospitals > 0 ? "critical" : "success"}>
            {stats.criticalHospitals > 0 ? "需注意" : "正常"}
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
