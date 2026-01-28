import { HospitalHistoricalData } from "@/types/inpatient";
import { HospitalCard } from "./HospitalCard";

interface OtherHospitalsSectionProps {
  hospitals: HospitalHistoricalData[];
  loading: boolean;
}

export function OtherHospitalsSection({ hospitals, loading }: OtherHospitalsSectionProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
        <span className="ml-2">載入中...</span>
      </div>
    );
  }

  if (hospitals.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">其他醫院</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hospitals.map((hospital, index) => (
          <HospitalCard key={index} hospital={hospital} />
        ))}
      </div>
    </div>
  );
}
