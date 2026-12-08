// A line diff in unified format: what a local file changed against the registry's copy.

interface Op {
  readonly kind: ' ' | '-' | '+';
  readonly text: string;
  readonly a: number;
  readonly b: number;
}

const MAX_CELLS = 16_000_000;

function edits(a: readonly string[], b: readonly string[]): Op[] | undefined {
  const n = a.length;
  const m = b.length;
  if ((n + 1) * (m + 1) > MAX_CELLS) return undefined;
  // lcs[i * (m + 1) + j]: the longest common run of lines between a[i..] and b[j..].
  const lcs = new Uint32Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i * (m + 1) + j] =
        a[i] === b[j]
          ? (lcs[(i + 1) * (m + 1) + j + 1] ?? 0) + 1
          : Math.max(lcs[(i + 1) * (m + 1) + j] ?? 0, lcs[i * (m + 1) + j + 1] ?? 0);
    }
  }
  const ops: Op[] = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      ops.push({ kind: ' ', text: a[i] ?? '', a: i++, b: j++ });
    } else if (j < m && (i === n || (lcs[i * (m + 1) + j + 1] ?? 0) >= (lcs[(i + 1) * (m + 1) + j] ?? 0))) {
      ops.push({ kind: '+', text: b[j] ?? '', a: i, b: j++ });
    } else {
      ops.push({ kind: '-', text: a[i] ?? '', a: i++, b: j });
    }
  }
  return ops;
}

/** The changes from `before` to `after`, with `context` unchanged lines around each; empty when they match. */
export function unifiedDiff(before: string, after: string, labels: readonly [string, string], context = 3): string {
  if (before === after) return '';
  const ops = edits(before.split('\n'), after.split('\n'));
  if (!ops) return `--- ${labels[0]}\n+++ ${labels[1]}\n(the files differ; too long to show line by line)\n`;
  const changed = ops.flatMap((op, index) => (op.kind === ' ' ? [] : [index]));
  const hunks: [number, number][] = [];
  for (const index of changed) {
    const start = Math.max(0, index - context);
    const end = Math.min(ops.length, index + context + 1);
    const last = hunks.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else hunks.push([start, end]);
  }
  const out = [`--- ${labels[0]}`, `+++ ${labels[1]}`];
  for (const [start, end] of hunks) {
    const slice = ops.slice(start, end);
    const first = slice[0] as Op;
    const aCount = slice.filter((op) => op.kind !== '+').length;
    const bCount = slice.filter((op) => op.kind !== '-').length;
    out.push(`@@ -${first.a + 1},${aCount} +${first.b + 1},${bCount} @@`);
    for (const op of slice) out.push(`${op.kind}${op.text}`);
  }
  return `${out.join('\n')}\n`;
}
