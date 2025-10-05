import StatsCard from "@/components/StatsCard";
import BugBountyCard from "@/components/BugBountyCard";
import CryptoWalletCard from "@/components/CryptoWalletCard";
import TradingSignalCard from "@/components/TradingSignalCard";
import SystemMetricsCard from "@/components/SystemMetricsCard";
import { DollarSign, Shield, Wallet, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Welcome to BugReaper SUPREME X OMEGA</h1>
        <p className="text-muted-foreground">Your AI-powered cybersecurity and trading command center</p>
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
          title="Active Bounties"
          value="23"
          change="+8"
          trend="up"
          icon={Shield}
          iconColor="bg-primary/10 text-primary"
        />
        <StatsCard
          title="Tracked Wallets"
          value="142"
          change="+15"
          trend="up"
          icon={Wallet}
          iconColor="bg-blockchain-cyan/10 text-blockchain-cyan"
        />
        <StatsCard
          title="Trading Profit"
          value="$8,943"
          change="+24.8%"
          trend="up"
          icon={TrendingUp}
          iconColor="bg-trading-gold/10 text-trading-gold"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Recent Bug Bounties</h2>
              <Button variant="outline" size="sm" data-testid="button-view-all-bounties">
                View All
              </Button>
            </div>
            <div className="space-y-4">
              <BugBountyCard
                title="XSS Vulnerability in API Gateway"
                platform="HackerOne"
                severity="critical"
                reward="$5,000"
                status="scanning"
                description="Cross-site scripting vulnerability discovered in authentication endpoint"
              />
              <BugBountyCard
                title="SQL Injection in User Portal"
                platform="Bugcrowd"
                severity="high"
                reward="$3,200"
                status="submitted"
                description="Database injection point found in search functionality"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">AI Trading Signals</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <TradingSignalCard
                symbol="AAPL"
                action="buy"
                confidence={87}
                currentPrice="$178.45"
                targetPrice="$195.00"
                aiAnalysis="Strong buy signal detected. Bullish momentum with support at $175."
              />
              <TradingSignalCard
                symbol="TSLA"
                action="sell"
                confidence={73}
                currentPrice="$242.80"
                targetPrice="$225.00"
                aiAnalysis="Bearish divergence detected. Consider taking profits at current levels."
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <SystemMetricsCard />
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Crypto Wallets</h2>
            <div className="space-y-4">
              <CryptoWalletCard
                blockchain="Ethereum"
                address="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4"
                balance="2.456 ETH"
                usdValue="$4,821.34"
                status="tracked"
                lastActivity="2 hours ago"
              />
              <CryptoWalletCard
                blockchain="Bitcoin"
                address="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
                balance="0.125 BTC"
                usdValue="$5,234.12"
                status="recovering"
                lastActivity="5 hours ago"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
