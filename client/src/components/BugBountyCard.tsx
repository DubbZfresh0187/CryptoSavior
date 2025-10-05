import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, DollarSign } from "lucide-react";

interface BugBountyCardProps {
  title: string;
  platform: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  reward: string;
  status: 'active' | 'scanning' | 'submitted' | 'paid';
  description: string;
}

export default function BugBountyCard({ title, platform, severity, reward, status, description }: BugBountyCardProps) {
  const severityColors = {
    critical: 'bg-danger/20 text-danger border-danger/30',
    high: 'bg-warning/20 text-warning border-warning/30',
    medium: 'bg-blockchain-cyan/20 text-blockchain-cyan border-blockchain-cyan/30',
    low: 'bg-muted/20 text-muted-foreground border-muted/30'
  };

  const statusColors = {
    active: 'bg-success/20 text-success border-success/30',
    scanning: 'bg-ai-purple/20 text-ai-purple border-ai-purple/30',
    submitted: 'bg-primary/20 text-primary border-primary/30',
    paid: 'bg-trading-gold/20 text-trading-gold border-trading-gold/30'
  };

  return (
    <Card className="p-6 hover-elevate transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={severityColors[severity]}>
              {severity.toUpperCase()}
            </Badge>
            <Badge variant="outline" className={statusColors[status]}>
              {status.toUpperCase()}
            </Badge>
            <span className="text-sm text-muted-foreground">{platform}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-success" />
          <span className="text-lg font-bold text-success">{reward}</span>
        </div>
        <Button size="sm" variant="outline" data-testid="button-view-details">
          <ExternalLink className="w-4 h-4 mr-2" />
          View Details
        </Button>
      </div>
    </Card>
  );
}
