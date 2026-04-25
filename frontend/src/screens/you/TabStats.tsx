import { useRelationsStore } from '../../store/relationsStore';

export function TabStats() {
  const relations = useRelationsStore(s => s.relations);
  const total = Object.keys(relations).length;
  const totalHi = Object.values(relations).reduce((s, r) => s + r.hiCount, 0);
  const totalMet = Object.values(relations).reduce((s, r) => s + r.metCount, 0);
  return (
    <div className="px-4 py-4 space-y-2">
      <Row label="Distinct villagers" value={total} />
      <Row label="Total HI sent" value={totalHi} />
      <Row label="Total MET encounters" value={totalMet} />
    </div>
  );
}
function Row({ label, value }: { label: string; value: number }) {
  return <div className="block-flat px-3 py-2 flex justify-between t-body"><span>{label}</span><span className="tabular-nums">{value}</span></div>;
}
