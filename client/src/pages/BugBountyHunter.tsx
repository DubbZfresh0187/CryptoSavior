import { useState } from "react";
import BugBountyCard from "@/components/BugBountyCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Play, Pause, Filter } from "lucide-react";

export default function BugBountyHunter() {
  const [isScanning, setIsScanning] = useState(false);

  const bounties = [
    {
      title: "XSS Vulnerability in API Gateway",
      platform: "HackerOne",
      severity: "critical" as const,
      reward: "$5,000",
      status: "scanning" as const,
      description: "Cross-site scripting vulnerability discovered in authentication endpoint"
    },
    {
      title: "SQL Injection in User Portal",
      platform: "Bugcrowd",
      severity: "high" as const,
      reward: "$3,200",
      status: "submitted" as const,
      description: "Database injection point found in search functionality"
    },
    {
      title: "CSRF Token Bypass",
      platform: "Synack",
      severity: "medium" as const,
      reward: "$1,800",
      status: "active" as const,
      description: "Cross-site request forgery protection can be bypassed"
    },
    {
      title: "Authentication Bypass",
      platform: "HackerOne",
      severity: "critical" as const,
      reward: "$7,500",
      status: "paid" as const,
      description: "Critical authentication bypass in admin panel"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">AI Bug Bounty Hunter</h1>
        <p className="text-muted-foreground">Autonomous vulnerability discovery and reporting</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex-1 w-full md:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search bug bounties..."
                className="pl-10"
                data-testid="input-search-bounties"
              />
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" data-testid="button-filter">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button
              onClick={() => setIsScanning(!isScanning)}
              className={isScanning ? 'bg-danger hover:bg-danger/90' : ''}
              data-testid="button-toggle-scan"
            >
              {isScanning ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Stop Scanning
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start AI Scan
                </>
              )}
            </Button>
          </div>
        </div>
        {isScanning && (
          <div className="mt-4 p-4 bg-ai-purple/10 border border-ai-purple/30 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-ai-purple rounded-full animate-pulse"></div>
              <p className="text-sm">AI scanning active targets for vulnerabilities...</p>
            </div>
          </div>
        )}
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Active Bounties</h2>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-success/20 text-success border-success/30">
              23 Active
            </Badge>
            <Badge variant="outline" className="bg-ai-purple/20 text-ai-purple border-ai-purple/30">
              8 Scanning
            </Badge>
            <Badge variant="outline" className="bg-trading-gold/20 text-trading-gold border-trading-gold/30">
              12 Paid
            </Badge>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {bounties.map((bounty, index) => (
            <BugBountyCard key={index} {...bounty} />
          ))}
        </div>
      </div>
    </div>
  );
}
