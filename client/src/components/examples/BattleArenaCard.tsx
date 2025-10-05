import BattleArenaCard from '../BattleArenaCard';

export default function BattleArenaCardExample() {
  return (
    <div className="p-4 max-w-2xl space-y-4">
      <BattleArenaCard
        warrior={{ name: "CyberNinja", rank: 1, points: 15420 }}
        isActive={true}
      />
      <BattleArenaCard
        warrior={{ name: "HackMaster", rank: 2, points: 14230 }}
      />
    </div>
  );
}
