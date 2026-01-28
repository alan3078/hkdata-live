export interface HospitalBedData {
  "Financial Year": string;
  "Cluster": string;
  "Hospital": string;
  "Specialty": string;
  "Hospital Beds": number;
}

export interface HospitalHistoricalData {
  hospital: string;
  cluster: string;
  currentBeds: number;
  trend: number[];
  years: string[];
}

export interface InpatientStats {
  totalBeds: number;
  totalHospitals: number;
  totalClusters: number;
  latestYear: string;
}
