"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { InpatientStatsCard } from "@/components/inpatient/InpatientStatsCard";
import { InpatientInfoCard } from "@/components/inpatient/InpatientInfoCard";
import { HospitalFilters } from "@/components/inpatient/HospitalFilters";
import { HospitalCard } from "@/components/inpatient/HospitalCard";
import { useInpatientStats } from "@/hooks/health/useInpatientData";
import { MAJOR_HOSPITALS } from "@/constants/health";

export default function InpatientPage() {
  const { stats, historical, isLoading, refetch } = useInpatientStats();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCluster, setSelectedCluster] = useState("");

  const handleRefresh = () => {
    refetch();
  };

  // Get unique clusters from historical data
  const clusters = useMemo(() => {
    const uniqueClusters = [...new Set(historical.map(h => h.cluster))];
    return uniqueClusters.sort();
  }, [historical]);

  // Filter hospitals based on search and cluster
  const filteredHospitals = useMemo(() => {
    return historical.filter(hospital => {
      const matchesSearch = hospital.hospital.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCluster = selectedCluster === "" || hospital.cluster === selectedCluster;
      return matchesSearch && matchesCluster;
    });
  }, [historical, searchTerm, selectedCluster]);

  // Group filtered hospitals by cluster and sort with major hospitals first
  const hospitalsByCluster = useMemo(() => {
    const grouped = filteredHospitals.reduce((acc, hospital) => {
      if (!acc[hospital.cluster]) {
        acc[hospital.cluster] = [];
      }
      acc[hospital.cluster].push(hospital);
      return acc;
    }, {} as Record<string, typeof filteredHospitals>);

    // Sort hospitals within each cluster: major hospitals first, then alphabetically
    Object.keys(grouped).forEach(cluster => {
      grouped[cluster].sort((a, b) => {
        const aIsMajor = MAJOR_HOSPITALS.includes(a.hospital as any);
        const bIsMajor = MAJOR_HOSPITALS.includes(b.hospital as any);
        
        // If both are major or both are not major, sort alphabetically
        if (aIsMajor === bIsMajor) {
          return a.hospital.localeCompare(b.hospital, 'zh-HK');
        }
        
        // Major hospitals come first
        return aIsMajor ? -1 : 1;
      });
    });

    return grouped;
  }, [filteredHospitals]);

  return (
    <div className="flex flex-col">
      <Header 
        title="住院服務量" 
        onRefresh={handleRefresh}
        isRefreshing={isLoading}
        showBackButton={true}
        backHref="/health"
      />

      <div className="flex-1 space-y-6 p-6">
        <InpatientStatsCard stats={stats} />
        <InpatientInfoCard lastUpdated={stats.latestYear} />

        {/* Filters */}
        <HospitalFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCluster={selectedCluster}
          onClusterChange={setSelectedCluster}
          clusters={clusters}
        />

        {/* Results count */}
        <div className="text-sm text-muted-foreground">
          顯示 {filteredHospitals.length} 間醫院
          {searchTerm && ` (搜尋: "${searchTerm}")`}
          {selectedCluster && ` (聯網: ${selectedCluster}醫院聯網)`}
        </div>

        {/* Hospitals grouped by cluster */}
        {Object.entries(hospitalsByCluster).map(([cluster, hospitals]) => (
          <div key={cluster} className="space-y-4">
            <h2 className="text-xl font-semibold">{cluster}醫院聯網</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hospitals.map((hospital, index) => (
                <HospitalCard key={index} hospital={hospital} />
              ))}
            </div>
          </div>
        ))}

        {/* No results */}
        {filteredHospitals.length === 0 && !isLoading && (
          <div className="text-center py-8 text-muted-foreground">
            沒有找到符合條件的醫院
          </div>
        )}
      </div>
    </div>
  );
}
