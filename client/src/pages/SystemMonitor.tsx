import SystemMetricsCard from "@/components/SystemMetricsCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, CheckCircle, AlertTriangle, Database, Zap } from "lucide-react";

export default function SystemMonitor() {
  const services = [
    { name: "API Gateway", status: "operational", uptime: "99.99%", response: "45ms" },
    { name: "AI Processing Engine", status: "operational", uptime: "99.95%", response: "120ms" },
    { name: "Database Cluster", status: "operational", uptime: "100%", response: "12ms" },
    { name: "Trading Engine", status: "degraded", uptime: "98.50%", response: "230ms" },
    { name: "Blockchain Scanner", status: "operational", uptime: "99.92%", response: "89ms" }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">System Optimization Monitor</h1>
        <p className="text-muted-foreground">Real-time system performance and health monitoring</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-success/10 text-success rounded-lg">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">98.5%</h3>
              <p className="text-sm text-muted-foreground">Overall Health</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-success/20 text-success border-success/30">
            All Systems Operational
          </Badge>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">1.2M</h3>
              <p className="text-sm text-muted-foreground">Requests/Hour</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Average response time: 67ms</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blockchain-cyan/10 text-blockchain-cyan rounded-lg">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">456 GB</h3>
              <p className="text-sm text-muted-foreground">Data Processed</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Cache hit rate: 94.2%</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SystemMetricsCard />

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-6">Service Status</h3>
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.name} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  {service.status === 'operational' ? (
                    <CheckCircle className="w-5 h-5 text-success" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-warning" />
                  )}
                  <div>
                    <p className="font-medium">{service.name}</p>
                    <p className="text-xs text-muted-foreground">Uptime: {service.uptime}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant="outline"
                    className={service.status === 'operational' 
                      ? 'bg-success/20 text-success border-success/30'
                      : 'bg-warning/20 text-warning border-warning/30'
                    }
                  >
                    {service.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{service.response}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Recent System Events</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <Zap className="w-4 h-4 text-primary mt-1" />
            <div className="flex-1">
              <p className="text-sm font-medium">Cache optimization completed</p>
              <p className="text-xs text-muted-foreground">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <Activity className="w-4 h-4 text-success mt-1" />
            <div className="flex-1">
              <p className="text-sm font-medium">AI model updated successfully</p>
              <p className="text-xs text-muted-foreground">15 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-warning mt-1" />
            <div className="flex-1">
              <p className="text-sm font-medium">Trading engine performance degraded - investigating</p>
              <p className="text-xs text-muted-foreground">1 hour ago</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
