import CryptoWalletCard from "@/components/CryptoWalletCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, ScanSearch } from "lucide-react";

export default function CryptoWallets() {
  const wallets = [
    {
      blockchain: "Ethereum",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb4",
      balance: "2.456 ETH",
      usdValue: "$4,821.34",
      status: "tracked" as const,
      lastActivity: "2 hours ago"
    },
    {
      blockchain: "Bitcoin",
      address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      balance: "0.125 BTC",
      usdValue: "$5,234.12",
      status: "recovering" as const,
      lastActivity: "5 hours ago"
    },
    {
      blockchain: "Polygon",
      address: "0x8Ba1f109551bD432803012645Ac136ddd64DBA72",
      balance: "1,234 MATIC",
      usdValue: "$823.45",
      status: "tracked" as const,
      lastActivity: "1 day ago"
    },
    {
      blockchain: "Solana",
      address: "7EcDhSYGxXyscszYEp35KHN8vvw3svAuLKTzXwCFLtV",
      balance: "45.2 SOL",
      usdValue: "$4,126.80",
      status: "recovered" as const,
      lastActivity: "3 days ago"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Multi-Blockchain Wallet Tracker</h1>
        <p className="text-muted-foreground">Track and recover lost crypto wallets across multiple blockchains</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex-1 w-full md:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search wallet address..."
                className="pl-10"
                data-testid="input-search-wallet"
              />
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" data-testid="button-scan-blockchain">
              <ScanSearch className="w-4 h-4 mr-2" />
              AI Scan
            </Button>
            <Button data-testid="button-add-wallet">
              <Plus className="w-4 h-4 mr-2" />
              Add Wallet
            </Button>
          </div>
        </div>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Tracked Wallets</h2>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
              142 Tracked
            </Badge>
            <Badge variant="outline" className="bg-warning/20 text-warning border-warning/30">
              8 Recovering
            </Badge>
            <Badge variant="outline" className="bg-success/20 text-success border-success/30">
              23 Recovered
            </Badge>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {wallets.map((wallet, index) => (
            <CryptoWalletCard key={index} {...wallet} />
          ))}
        </div>
      </div>
    </div>
  );
}
