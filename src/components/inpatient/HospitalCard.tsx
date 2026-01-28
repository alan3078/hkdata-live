import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import Sparkline from "@/components/charts/Sparkline";
import { HospitalBedData, HospitalHistoricalData } from "@/types/inpatient";
import { InpatientService } from "@/services/health/inpatientService";

interface HospitalCardProps {
  hospital: HospitalHistoricalData;
}

export function HospitalCard({ hospital }: HospitalCardProps) {
  const clusterColor = InpatientService.getHospitalTypeColor(hospital.cluster);
  
  // Calculate trend percentage (last 5 years vs previous 5 years)
  const recentYears = hospital.trend.slice(-5);
  const previousYears = hospital.trend.slice(-10, -5);
  const recentAvg = recentYears.reduce((a, b) => a + b, 0) / recentYears.length;
  const previousAvg = previousYears.length > 0 ? previousYears.reduce((a, b) => a + b, 0) / previousYears.length : recentAvg;
  const trendPercentage = previousAvg > 0 ? ((recentAvg - previousAvg) / previousAvg * 100) : 0;

  // Simulate current occupancy rate (this would come from real data)
  const occupancyRate = Math.min(85 + (hospital.currentBeds / 100), 120);
  
  // Get occupancy color based on urgency
  const getOccupancyColor = (rate: number) => {
    if (rate < 85) return 'bg-green-500';
    if (rate <= 95) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getOccupancyTextColor = (rate: number) => {
    if (rate < 85) return 'text-green-600';
    if (rate <= 95) return 'text-orange-600';
    return 'text-red-600';
  };

  // Create points for SVG line chart
  const createLinePath = () => {
    if (hospital.trend.length < 2) return '';
    
    const width = 80;
    const height = 40;
    const padding = 2;
    const maxValue = Math.max(...hospital.trend);
    const minValue = Math.min(...hospital.trend);
    const range = maxValue - minValue || 1;
    
    const points = hospital.trend.map((value, index) => {
      const x = padding + (index / (hospital.trend.length - 1)) * (width - 2 * padding);
      const y = padding + ((maxValue - value) / range) * (height - 2 * padding);
      return `${x},${y}`;
    });
    
    return `M ${points.join(' L ')}`;
  };

  const linePath = createLinePath();

    const TREND_EPSILON = 0.5; // percent threshold to consider 'flat'
    const trendClass =
      trendPercentage > TREND_EPSILON
        ? "text-green-600"
        : trendPercentage < -TREND_EPSILON
        ? "text-red-600"
        : "text-gray-500";

    const lineColorClass =
      trendPercentage > TREND_EPSILON
        ? "text-green-500"
        : trendPercentage < -TREND_EPSILON
        ? "text-red-500"
        : "text-gray-400";

    const dotFillClass =
      trendPercentage > TREND_EPSILON
        ? "fill-green-500"
        : trendPercentage < -TREND_EPSILON
        ? "fill-red-500"
        : "fill-gray-400";

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{hospital.hospital}</CardTitle>
            <Chip className={clusterColor}>
              {hospital.cluster}
            </Chip>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-2xl font-bold">{hospital.currentBeds.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">病床</div>
            </div>
              {/* Mini Sparkline (Recharts) */}
              <div className="w-20 h-10">
                <Sparkline data={hospital.trend} stroke={
                  trendPercentage > TREND_EPSILON ? '#16a34a' : trendPercentage < -TREND_EPSILON ? '#dc2626' : '#9ca3af'
                } dotColor={
                  trendPercentage > TREND_EPSILON ? '#16a34a' : trendPercentage < -TREND_EPSILON ? '#dc2626' : '#9ca3af'
                } width={80} height={40} />
              </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">專科：</span>
            <span className="font-medium">合計</span>
          </div>
          <div>
            <span className="text-muted-foreground">病床：</span>
            <span className="font-medium">{hospital.currentBeds.toLocaleString()}</span>
          </div>
        </div>
        
        {/* Current Occupancy Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>使用率</span>
            <span className={`font-medium ${getOccupancyTextColor(occupancyRate)}`}>
              {occupancyRate.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${getOccupancyColor(occupancyRate)}`}
              style={{ width: `${Math.min(occupancyRate, 100)}%` }}
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {occupancyRate < 85 && "穩定"}
            {occupancyRate >= 85 && occupancyRate <= 95 && "高壓力"}
            {occupancyRate > 95 && "過度擠迫/危急"}
          </div>
        </div>
        
        {/* Trend Information */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>歷史趨勢</span>
          <span className={trendPercentage >= 0 ? 'text-green-600' : 'text-red-600'}>
            {trendPercentage >= 0 ? '+' : ''}{trendPercentage.toFixed(1)}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
