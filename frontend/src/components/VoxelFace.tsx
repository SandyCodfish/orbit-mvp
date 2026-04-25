import { VOXEL_PATTERNS } from '../data/voxelPatterns';

export function VoxelFace({ pattern, size = 48 }: { pattern: string; size?: number }) {
  const p = VOXEL_PATTERNS[pattern] ?? VOXEL_PATTERNS.you;
  const cellSize = size / 12;
  const cells = [];
  for (let i = 0; i < 144; i++) {
    const ch = p.cells[i] ?? '.';
    const color = ch === '.' ? 'transparent' : p.palette[Number(ch) % 6];
    cells.push(
      <div
        key={i}
        data-cell
        style={{ background: color, width: cellSize, height: cellSize }}
      />
    );
  }
  return (
    <div
      className="grid"
      style={{ width: size, height: size, gridTemplateColumns: `repeat(12, ${cellSize}px)` }}
      aria-hidden
    >
      {cells}
    </div>
  );
}
