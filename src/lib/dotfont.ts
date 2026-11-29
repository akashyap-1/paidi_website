/** 5×7 pixel glyphs for the dot-matrix wordmark. `#` is a lit pixel. */
const GLYPHS: Record<string, string[]> = {
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
};

export interface DotMatrix {
  /** Dots grouped by column, so a sweep can be staggered left to right. */
  columns: { x: number; ys: number[] }[];
  cols: number;
  rows: number;
}

/**
 * Lays a word out on a dot grid. Each font pixel becomes `scale × scale` dots,
 * which keeps the letters crisp at any width.
 */
export function dotMatrix(word: string, scale = 3, letterGap = 1): DotMatrix {
  const letters = Array.from(word.toUpperCase()).map((ch) => GLYPHS[ch] ?? GLYPHS.I!);
  const cols = (letters.length * 5 + (letters.length - 1) * letterGap) * scale;
  const rows = 7 * scale;
  const byColumn = new Map<number, number[]>();

  letters.forEach((glyph, letterIndex) => {
    const offset = letterIndex * (5 + letterGap);
    glyph.forEach((row, py) => {
      Array.from(row).forEach((cell, px) => {
        if (cell !== '#') return;
        for (let sx = 0; sx < scale; sx++) {
          for (let sy = 0; sy < scale; sy++) {
            const x = (offset + px) * scale + sx;
            const y = py * scale + sy;
            const column = byColumn.get(x) ?? [];
            column.push(y);
            byColumn.set(x, column);
          }
        }
      });
    });
  });

  const columns = Array.from(byColumn.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([x, ys]) => ({ x, ys }));
  return { columns, cols, rows };
}
