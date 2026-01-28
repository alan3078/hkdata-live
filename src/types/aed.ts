export interface AEDWaitTimeData {
  hospName: string;
  t1wt: string;        // Triage Category 1 wait time (Critical)
  manageT1case: string;
  t2wt: string;        // Triage Category 2 wait time (Emergency)
  manageT2case: string;
  t3p50: string;       // Triage Category 3 median wait time (Urgent)
  t3p95: string;       // Triage Category 3 95th percentile wait time
  t45p50: string;      // Triage Category 4-5 median wait time (Semi-urgent/Non-urgent)
  t45p95: string;      // Triage Category 4-5 95th percentile wait time
}

export interface AEDResponse {
  waitTime: AEDWaitTimeData[];
  updateTime: string;
}

export interface ParsedAEDData extends AEDWaitTimeData {
  t3p50Minutes: number | null;
  t3p95Minutes: number | null;
  t45p50Minutes: number | null;
  t45p95Minutes: number | null;
  // Safe numeric fallbacks (0 when original is null) for filtering/sorting convenience
  t3p50MinutesSafe: number;
  t3p95MinutesSafe: number;
  t45p50MinutesSafe: number;
  t45p95MinutesSafe: number;
}
