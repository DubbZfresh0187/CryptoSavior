import StatsCard from "@/components/StatsCard";
import { Card } from "@/components/ui/card";
import { DollarSign, TrendingUp, Shield, Wallet } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function RevenueCenter() {
  const revenueStreams = [
    { source: "Bug Bounties", amount: "$45,230", percentage: 42, trend: "+12.5%" },
    { source: "Trading Profits", amount: "$32,140", percentage: 30, trend: "+24.8%" },
    { source: "Wallet Recoveries", amount: "$18,650", percentage: 17, trend: "+8.2%" },
    { source: "Arena Rewards", amount: "$11,400", percentage: 11, trend: "+15.3%" }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Revenue Generation Center</h1>
        <p className="text-muted-foreground">Track all revenue streams and earnings in real-time</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$127,420"
          change="+12.5%"
          trend="up"
          icon={DollarSign}
          iconColor="bg-success/10 text-success"
        />
        <StatsCard
          title="This Month"
          value="$18,943"
          change="+18.2%"
          trend="up"
          icon={TrendingUp}
          iconColor="bg-primary/10 text-primary"
        />
        <StatsCard
          title="Bounty Earnings"
          value="$45,230"
          change="+12.5%"
          trend="up"
          icon={Shield}
          iconColor="bg-ai-purple/10 text-ai-purple"
        />
        <StatsCard
          title="Crypto Recovery"
          value="$18,650"
          change="+8.2%"
          trend="up"
          icon={Wallet}
          iconColor="bg-blockchain-cyan/10 text-blockchain-cyan"
        />
      </div>

      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Revenue Breakdown</h2>
        <div className="space-y-6">
          {revenueStreams.map((stream) => (
            <div key={stream.source}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{stream.source}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-success font-semibold">{stream.trend}</span>
                  <span className="text-lg font-bold">{stream.amount}</span>
                </div>
              </div>
              <Progress value={stream.percentage} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">{stream.percentage}% of total revenue</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">Monthly Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Revenue Target</span>
                <span className="text-sm font-bold">$18,943 / $25,000</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Bug Bounties</span>
                <span className="text-sm font-bold">23 / 30</span>
              </div>
              <Progress value={77} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Successful Trades</span>
                <span className="text-sm font-bold">45 / 50</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">Top Earners This Month</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">XSS Vulnerability - HackerOne</span>
              <span className="text-sm font-bold text-success">$5,000</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">AAPL Trading Profit</span>
              <span className="text-sm font-bold text-success">$3,240</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">SQL Injection - Bugcrowd</span>
              <span className="text-sm font-bold text-success">$3,200</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <span className="text-sm">ETH Wallet Recovery</span>
              <span className="text-sm font-bold text-success">$2,850</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
