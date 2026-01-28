import { HospitalBedData, InpatientStats, HospitalHistoricalData } from "@/types/inpatient";

const API_URL = 'https://www.ha.org.hk/opendata/hosp-bed-tc.json';

// List of major hospitals in Hong Kong
const MAJOR_HOSPITALS = [
  "雅麗氏何妙齡那打素醫院",
  "明愛醫院", 
  "廣華醫院",
  "北區醫院",
  "北大嶼山醫院",
  "東區尤德夫人那打素醫院",
  "博愛醫院",
  "威爾斯親王醫院",
  "瑪嘉烈醫院",
  "伊利沙伯醫院",
  "瑪麗醫院",
  "律敦治醫院",
  "長洲醫院",
  "天水圍醫院",
  "將軍澳醫院",
  "屯門醫院",
  "基督教聯合醫院",
  "仁濟醫院"
];

export class InpatientService {
  static async fetchInpatientData(): Promise<HospitalBedData[]> {
    try {
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const jsonData: HospitalBedData[] = await response.json();
      
      if (!jsonData || !Array.isArray(jsonData)) {
        throw new Error('Invalid data format received');
      }
      
      return jsonData;
    } catch (error) {
      console.error("Error fetching inpatient data:", error);
      throw error;
    }
  }

  static groupHistoricalData(data: HospitalBedData[]): HospitalHistoricalData[] {
    // Group data by hospital and filter for "合計" records only
    const hospitalGroups = data
      .filter(item => 
        item.Specialty === "合計" && 
        !item.Hospital.includes("小計") && 
        item.Hospital !== "合計"
      )
      .reduce((acc, item) => {
        const hospitalName = item.Hospital;
        if (!acc[hospitalName]) {
          acc[hospitalName] = [];
        }
        acc[hospitalName].push(item);
        return acc;
      }, {} as Record<string, HospitalBedData[]>);

    // Convert to historical data format
    return Object.entries(hospitalGroups).map(([hospitalName, records]) => {
      // Sort by financial year
      records.sort((a, b) => a["Financial Year"].localeCompare(b["Financial Year"]));
      
      const years = records.map(r => r["Financial Year"]);
      const trend = records.map(r => r["Hospital Beds"]);
      const currentBeds = trend[trend.length - 1] || 0;
      const cluster = records[0]?.Cluster || "";

      return {
        hospital: hospitalName,
        cluster,
        currentBeds,
        trend,
        years
      };
    });
  }

  static categorizeHospitals(data: HospitalBedData[]): {
    major: HospitalBedData[];
    others: HospitalBedData[];
  } {
    // Find the latest financial year
    const years = [...new Set(data.map(item => item["Financial Year"]))].sort();
    const latestYear = years[years.length - 1];
    
    // Filter to only show "合計" (total) records for the latest year
    const hospitalTotals = data.filter(item => 
      item.Specialty === "合計" && 
      !item.Hospital.includes("小計") && 
      item.Hospital !== "合計" &&
      item["Financial Year"] === latestYear
    );

    // Separate major hospitals from others
    const major = hospitalTotals.filter(item => 
      MAJOR_HOSPITALS.includes(item.Hospital)
    );
    
    const others = hospitalTotals.filter(item => 
      !MAJOR_HOSPITALS.includes(item.Hospital)
    );

    // Sort each group alphabetically by hospital name
    major.sort((a, b) => a.Hospital.localeCompare(b.Hospital, 'zh-HK'));
    others.sort((a, b) => a.Hospital.localeCompare(b.Hospital, 'zh-HK'));

    return { major, others };
  }

  static calculateStats(data: HospitalBedData[]): InpatientStats {
    // Find the latest financial year
    const years = [...new Set(data.map(item => item["Financial Year"]))].sort();
    const latestYear = years[years.length - 1];
    
    // Filter to only use "合計" records for the latest year
    const hospitalTotals = data.filter(item => 
      item.Specialty === "合計" && 
      !item.Hospital.includes("小計") && 
      item.Hospital !== "合計" &&
      item["Financial Year"] === latestYear
    );

    const totalBeds = hospitalTotals.reduce((sum, item) => sum + item["Hospital Beds"], 0);
    const uniqueHospitals = new Set(hospitalTotals.map(item => item.Hospital)).size;
    const uniqueClusters = new Set(hospitalTotals.map(item => item.Cluster)).size;
    
    return { 
      totalBeds, 
      totalHospitals: uniqueHospitals,
      totalClusters: uniqueClusters,
      latestYear 
    };
  }

  static getHospitalTypeColor(cluster: string): string {
    if (cluster.includes("港島東")) return "bg-blue-500/10 text-blue-600 border-blue-200";
    if (cluster.includes("港島西")) return "bg-green-500/10 text-green-600 border-green-200";
    if (cluster.includes("九龍中")) return "bg-purple-500/10 text-purple-600 border-purple-200";
    if (cluster.includes("九龍東")) return "bg-orange-500/10 text-orange-600 border-orange-200";
    if (cluster.includes("九龍西")) return "bg-red-500/10 text-red-600 border-red-200";
    if (cluster.includes("新界東")) return "bg-teal-500/10 text-teal-600 border-teal-200";
    if (cluster.includes("新界西")) return "bg-indigo-500/10 text-indigo-600 border-indigo-200";
    return "bg-gray-500/10 text-gray-600 border-gray-200";
  }

  static getOccupancyColor(beds: number): string {
    // This is just for visual representation since we don't have occupancy data
    if (beds > 1000) return 'bg-red-500';
    if (beds > 500) return 'bg-yellow-500';
    return 'bg-green-500';
  }
}
