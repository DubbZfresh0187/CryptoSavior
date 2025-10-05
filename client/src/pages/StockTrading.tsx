import TradingSignalCard from "@/components/TradingSignalCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";
import StatsCard from "@/components/StatsCard";

export default function StockTrading() {
  const signals = [
    {
      symbol: "AAPL",
      action: "buy" as const,
      confidence: 87,
      currentPrice: "$178.45",
      targetPrice: "$195.00",
      aiAnalysis: "Strong buy signal detected. Bullish momentum with support at $175. RSI indicates oversold conditions."
    },
    {
      symbol: "TSLA",
      action: "sell" as const,
      confidence: 73,
      currentPrice: "$242.80",
      targetPrice: "$225.00",
      aiAnalysis: "Bearish divergence detected. Consider taking profits at current levels."
    },
    {
      symbol: "NVDA",
      action: "buy" as const,
      confidence: 92,
      currentPrice: "$485.20",
      targetPrice: "$520.00",
      aiAnalysis: "AI sector momentum strong. Technical breakout confirmed above resistance."
    },
    {
      symbol: "MSFT",
      action: "hold" as const,
      confidence: 65,
      currentPrice: "$378.90",
      targetPrice: "$380.00",
      aiAnalysis: "Neutral position. Wait for clearer signals before entering."
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">AI Stock Trading</h1>
        <p className="text-muted-foreground">Automated buy/sell signals powered by advanced AI analysis</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Trading Profit"
          value="$8,943"
          change="+24.8%"
          trend="up"
          icon={DollarSign}
          iconColor="bg-success/10 text-success"
        />
        <StatsCard
          title="Active Positions"
          value="12"
          change="+3"
          trend="up"
          icon={Activity}
          iconColor="bg-primary/10 text-primary"
        />
        <StatsCard
          title="Win Rate"
          value="78.4%"
          change="+5.2%"
          trend="up"
          icon={TrendingUp}
          iconColor="bg-success/10 text-success"
        />
        <StatsCard
          title="Total Trades"
          value="234"
          change="+45"
          trend="up"
          icon={Activity}
          iconColor="bg-trading-gold/10 text-trading-gold"
        />
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold mb-1">AI Trading Engine</h2>
            <p className="text-sm text-muted-foreground">Real-time market analysis and signal generation</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-success font-medium">Active</span>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-success/10 rounded-lg border border-success/30">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm text-muted-foreground">Buy Signals</span>
            </div>
            <p className="text-2xl font-bold text-success">8</p>
          </div>
          <div className="p-4 bg-danger/10 rounded-lg border border-danger/30">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-danger" />
              <span className="text-sm text-muted-foreground">Sell Signals</span>
            </div>
            <p className="text-2xl font-bold text-danger">3</p>
          </div>
          <div className="p-4 bg-warning/10 rounded-lg border border-warning/30">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-warning" />
              <span className="text-sm text-muted-foreground">Hold Signals</span>
            </div>
            <p className="text-2xl font-bold text-warning">5</p>
          </div>
        </div>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Active Trading Signals</h2>
          <Button variant="outline" data-testid="button-refresh-signals">
            Refresh Signals
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {signals.map((signal, index) => (
            <TradingSignalCard key={index} {...signal} />
          ))}
        </div>
      </div>
    </div>
  );
}
