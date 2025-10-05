import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, Database, Cpu, HardDrive } from "lucide-react";

interface MetricData {
  label: string;
  value: number;
  icon: typeof Activity;
  color: string;
}

export default function SystemMetricsCard() {
  const metrics: MetricData[] = [
    { label: "CPU Usage", value: 42, icon: Cpu, color: "text-primary" },
    { label: "Memory", value: 68, icon: Activity, color: "text-success" },
    { label: "Database", value: 34, icon: Database, color: "text-blockchain-cyan" },
    { label: "Storage", value: 56, icon: HardDrive, color: "text-ai-purple" }
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-6">System Performance</h3>
      <div className="space-y-6">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <metric.icon className={`w-4 h-4 ${metric.color}`} />
                <span className="text-sm text-muted-foreground">{metric.label}</span>
              </div>
              <span className="text-sm font-semibold">{metric.value}%</span>
            </div>
            <Progress value={metric.value} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  );
}
