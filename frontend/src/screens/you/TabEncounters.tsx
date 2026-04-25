import { useRelationsStore } from '../../store/relationsStore';

export function TabEncounters() {
  const relations = useRelationsStore(s => s.relations);
  const entries = Object.entries(relations).sort((a, b) => (b[1].lastMetAt ?? 0) - (a[1].lastMetAt ?? 0));
  if (entries.length === 0) return <div className="px-4 py-4 t-body text-ink/60">No encounters yet — walk around.</div>;
  return (
    <ul className="px-4 py-4 space-y-2">
      {entries.map(([id, r]) => (
        <li key={id} className="block-flat px-3 py-2 flex justify-between">
          <span className="t-body">{id}</span>
          <span className="t-label">MET ×{r.metCount} · HI ×{r.hiCount}</span>
        </li>
      ))}
    </ul>
  );
}
