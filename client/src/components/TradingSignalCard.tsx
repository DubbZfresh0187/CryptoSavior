import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface TradingSignalCardProps {
  symbol: string;
  action: 'buy' | 'sell' | 'hold';
  confidence: number;
  currentPrice: string;
  targetPrice: string;
  aiAnalysis: string;
}

export default function TradingSignalCard({ symbol, action, confidence, currentPrice, targetPrice, aiAnalysis }: TradingSignalCardProps) {
  const actionColors = {
    buy: 'bg-success/20 text-success border-success/30',
    sell: 'bg-danger/20 text-danger border-danger/30',
    hold: 'bg-warning/20 text-warning border-warning/30'
  };

  const ActionIcon = action === 'buy' ? TrendingUp : action === 'sell' ? TrendingDown : Activity;

  return (
    <Card className="p-6 hover-elevate transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg ${action === 'buy' ? 'bg-success/10 text-success' : action === 'sell' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'}`}>
            <ActionIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">{symbol}</h3>
            <p className="text-sm text-muted-foreground">AI Trading Signal</p>
          </div>
        </div>
        <Badge variant="outline" className={actionColors[action]}>
          {action.toUpperCase()}
        </Badge>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Current</p>
          <p className="text-lg font-bold font-mono">{currentPrice}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Target</p>
          <p className="text-lg font-bold font-mono text-primary">{targetPrice}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Confidence</p>
          <p className="text-lg font-bold">{confidence}%</p>
        </div>
      </div>
      <div className="p-3 bg-muted/30 rounded-lg mb-4">
        <p className="text-sm text-muted-foreground">{aiAnalysis}</p>
      </div>
      <Button className="w-full" data-testid={`button-execute-${action}`}>
        Execute {action.toUpperCase()}
      </Button>
    </Card>
  );
}
