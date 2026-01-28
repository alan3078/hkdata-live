import { Input } from "@/components/ui/input";
import { Chip } from "@/components/ui/chip";
import { Search } from "lucide-react";

interface HospitalFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCluster: string;
  onClusterChange: (cluster: string) => void;
  clusters: string[];
}

const CLUSTER_COLORS: Record<string, string> = {
  "港島東": "bg-blue-500/10 text-blue-600 border-blue-200 hover:bg-blue-500/20",
  "港島西": "bg-green-500/10 text-green-600 border-green-200 hover:bg-green-500/20",
  "九龍中": "bg-purple-500/10 text-purple-600 border-purple-200 hover:bg-purple-500/20",
  "九龍東": "bg-orange-500/10 text-orange-600 border-orange-200 hover:bg-orange-500/20",
  "九龍西": "bg-red-500/10 text-red-600 border-red-200 hover:bg-red-500/20",
  "新界東": "bg-teal-500/10 text-teal-600 border-teal-200 hover:bg-teal-500/20",
  "新界西": "bg-indigo-500/10 text-indigo-600 border-indigo-200 hover:bg-indigo-500/20",
};

export function HospitalFilters({
  searchTerm,
  onSearchChange,
  selectedCluster,
  onClusterChange,
  clusters
}: HospitalFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Field */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="搜尋醫院名稱..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Cluster Tags */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">醫院聯網</h3>
        <div className="flex flex-wrap gap-2">
          <Chip
            className={`cursor-pointer transition-all ${
              selectedCluster === "" 
                ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            onClick={() => onClusterChange("")}
          >
            全部
          </Chip>
          {clusters.map((cluster) => (
            <Chip
              key={cluster}
              className={`cursor-pointer transition-all border ${
                selectedCluster === cluster
                  ? CLUSTER_COLORS[cluster] || "bg-gray-500/10 text-gray-600 border-gray-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              onClick={() => onClusterChange(cluster)}
            >
              {cluster}醫院聯網
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}
