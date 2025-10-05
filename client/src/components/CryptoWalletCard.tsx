import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wallet, TrendingUp, Search } from "lucide-react";

interface CryptoWalletCardProps {
  blockchain: string;
  address: string;
  balance: string;
  usdValue: string;
  status: 'tracked' | 'recovering' | 'recovered';
  lastActivity: string;
}

export default function CryptoWalletCard({ blockchain, address, balance, usdValue, status, lastActivity }: CryptoWalletCardProps) {
  const statusColors = {
    tracked: 'bg-primary/20 text-primary border-primary/30',
    recovering: 'bg-warning/20 text-warning border-warning/30',
    recovered: 'bg-success/20 text-success border-success/30'
  };

  return (
    <Card className="p-6 hover-elevate transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blockchain-cyan/10 text-blockchain-cyan rounded-lg">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{blockchain}</h3>
            <p className="text-xs text-muted-foreground font-mono">{address.slice(0, 16)}...{address.slice(-8)}</p>
          </div>
        </div>
        <Badge variant="outline" className={statusColors[status]}>
          {status.toUpperCase()}
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Balance</p>
          <p className="text-lg font-bold font-mono">{balance}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">USD Value</p>
          <p className="text-lg font-bold text-success">{usdValue}</p>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">Last activity: {lastActivity}</p>
        <Button size="sm" variant="outline" data-testid="button-scan-wallet">
          <Search className="w-4 h-4 mr-2" />
          Scan
        </Button>
      </div>
    </Card>
  );
}
