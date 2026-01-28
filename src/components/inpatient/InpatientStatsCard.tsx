import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bed, Users, Building2, Calendar } from "lucide-react";
import { InpatientStats } from "@/types/inpatient";

interface InpatientStatsCardProps {
  stats: InpatientStats;
}

export function InpatientStatsCard({ stats }: InpatientStatsCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">總病床數目</CardTitle>
          <Bed className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalBeds.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">全港醫院病床總數</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">醫院數目</CardTitle>
          <Building2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalHospitals}</div>
          <p className="text-xs text-muted-foreground">醫院總數</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">醫院聯網</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalClusters}</div>
          <p className="text-xs text-muted-foreground">醫院聯網數目</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">最新年度</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.latestYear}</div>
          <p className="text-xs text-muted-foreground">數據年份</p>
        </CardContent>
      </Card>
    </div>
  );
}
