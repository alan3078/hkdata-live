import { useQuery } from "@tanstack/react-query";
import { InpatientService } from "@/services/health/inpatientService";
import { HospitalBedData, InpatientStats, HospitalHistoricalData } from "@/types/inpatient";

export function useInpatientData() {
  return useQuery<HospitalBedData[]>({
    queryKey: ["inpatient", "data"],
    queryFn: InpatientService.fetchInpatientData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 10 * 60 * 1000, // 10 minutes
  });
}

export function useInpatientStats() {
  const { data: inpatientData, ...rest } = useInpatientData();
  
  const stats = inpatientData ? InpatientService.calculateStats(inpatientData) : {
    totalBeds: 0,
    totalHospitals: 0,
    totalClusters: 0,
    latestYear: ""
  } as InpatientStats;

  const categorized = inpatientData ? InpatientService.categorizeHospitals(inpatientData) : {
    major: [],
    others: []
  };

  const historical = inpatientData ? InpatientService.groupHistoricalData(inpatientData) : [];

  return {
    stats,
    data: inpatientData,
    categorized,
    historical,
    ...rest
  };
}
