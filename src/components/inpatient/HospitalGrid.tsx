import { HospitalHistoricalData } from "@/types/inpatient";
import { HospitalCard } from "./HospitalCard";

interface HospitalGridProps {
  data: HospitalHistoricalData[];
  loading: boolean;
}

export function HospitalGrid({ data, loading }: HospitalGridProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
        <span className="ml-2">載入中...</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.map((hospital, index) => (
        <HospitalCard key={index} hospital={hospital} />
      ))}
    </div>
  );
}
