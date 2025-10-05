import StatsCard from '../StatsCard';
import { DollarSign } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Revenue"
        value="$127,420"
        change="+12.5%"
        trend="up"
        icon={DollarSign}
        iconColor="bg-primary/10 text-primary"
      />
    </div>
  );
}
