const PALETTE = [
  { id: 'stone', cn: '石', color: '#9aa1a8', unlocked: true },
  { id: 'crystal', cn: '晶', color: '#9ef977', unlocked: true },
  { id: 'copper', cn: '铜', color: '#d97c4f', unlocked: false },
  { id: 'obsidian', cn: '黑曜石', color: '#1a1c1c', unlocked: false },
  { id: 'sap', cn: '树液', color: '#fbc02d', unlocked: false },
  { id: 'bone', cn: '骨', color: '#f4ecd6', unlocked: false },
  { id: 'iron', cn: '铁', color: '#5a5a5a', unlocked: false },
  { id: 'jade', cn: '玉', color: '#5fa886', unlocked: false },
];

export function TabCrafting() {
  return (
    <div className="px-4 py-4">
      <p className="t-body-sm text-ink/60 mb-3">Materials unlock as you meet new villagers. Each material recolors your map halo.</p>
      <div className="grid grid-cols-4 gap-2">
        {PALETTE.map(m => (
          <div key={m.id} className={`block-flat p-2 flex flex-col items-center ${m.unlocked ? '' : 'opacity-40'}`}>
            <div className="w-12 h-12 border-[3px] border-ink" style={{ background: m.color }} />
            <span className="t-label mt-1">{m.id}</span>
            <span className="t-body-sm text-ink/60">{m.cn}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
