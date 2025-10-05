import BattleArenaCard from "@/components/BattleArenaCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Target } from "lucide-react";
import StatsCard from "@/components/StatsCard";

export default function BattleArena() {
  const warriors = [
    { name: "CyberNinja", rank: 1, points: 15420 },
    { name: "HackMaster", rank: 2, points: 14230 },
    { name: "SecurityPro", rank: 3, points: 13150 },
    { name: "BugHunter99", rank: 4, points: 12340 },
    { name: "CodeBreaker", rank: 5, points: 11890 },
    { name: "VulnFinder", rank: 6, points: 10540 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Cyber Warrior Battle Arena</h1>
        <p className="text-muted-foreground">Compete with elite security researchers worldwide</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <StatsCard
          title="Your Rank"
          value="#42"
          change="+8 positions"
          trend="up"
          icon={Trophy}
          iconColor="bg-trading-gold/10 text-trading-gold"
        />
        <StatsCard
          title="Total Points"
          value="8,420"
          change="+340"
          trend="up"
          icon={Zap}
          iconColor="bg-ai-purple/10 text-ai-purple"
        />
        <StatsCard
          title="Win Rate"
          value="68%"
          change="+12%"
          trend="up"
          icon={Target}
          iconColor="bg-success/10 text-success"
        />
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Active Challenges</h2>
          <p className="text-sm text-muted-foreground">Participate in live security challenges to earn points</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/30 hover-elevate transition-all cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">Web Application Security</h3>
            <p className="text-sm text-muted-foreground mb-4">Find vulnerabilities in a simulated e-commerce platform</p>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="bg-success/20 text-success border-success/30">
                500 points
              </Badge>
              <span className="text-xs text-muted-foreground">24 participants</span>
            </div>
          </div>
          <div className="p-6 bg-ai-purple/10 rounded-lg border border-ai-purple/30 hover-elevate transition-all cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">API Security Challenge</h3>
            <p className="text-sm text-muted-foreground mb-4">Exploit REST API authentication weaknesses</p>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="bg-success/20 text-success border-success/30">
                750 points
              </Badge>
              <span className="text-xs text-muted-foreground">18 participants</span>
            </div>
          </div>
        </div>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Leaderboard</h2>
          <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
            Top 50
          </Badge>
        </div>
        <div className="space-y-3">
          {warriors.map((warrior, index) => (
            <BattleArenaCard
              key={index}
              warrior={warrior}
              isActive={warrior.rank === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
