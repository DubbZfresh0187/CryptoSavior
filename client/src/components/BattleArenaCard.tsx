import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Swords, Trophy, Zap } from "lucide-react";

interface Warrior {
  name: string;
  avatar?: string;
  rank: number;
  points: number;
}

interface BattleArenaCardProps {
  warrior: Warrior;
  isActive?: boolean;
}

export default function BattleArenaCard({ warrior, isActive }: BattleArenaCardProps) {
  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-trading-gold/20 text-trading-gold border-trading-gold/30';
    if (rank <= 3) return 'bg-primary/20 text-primary border-primary/30';
    if (rank <= 10) return 'bg-success/20 text-success border-success/30';
    return 'bg-muted/20 text-muted-foreground border-muted/30';
  };

  return (
    <Card className={`p-6 hover-elevate transition-all ${isActive ? 'border-primary' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="w-16 h-16 border-2 border-primary">
              <AvatarImage src={warrior.avatar} />
              <AvatarFallback>{warrior.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            {warrior.rank === 1 && (
              <div className="absolute -top-1 -right-1 p-1 bg-trading-gold rounded-full">
                <Trophy className="w-3 h-3 text-background" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">{warrior.name}</h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={getRankBadge(warrior.rank)}>
                Rank #{warrior.rank}
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Zap className="w-3 h-3" />
                {warrior.points.toLocaleString()} pts
              </span>
            </div>
          </div>
        </div>
        <Button size="sm" variant="outline" data-testid="button-challenge">
          <Swords className="w-4 h-4 mr-2" />
          Challenge
        </Button>
      </div>
    </Card>
  );
}
