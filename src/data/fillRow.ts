/**
 * Column spans for a six-column grid of thirds, so the last row is never left
 * part empty: leftovers become halves instead. An odd last item also spans the
 * full width where the grid shows two per row.
 */
export function fillRow(index: number, total: number) {
  const extra = total % 3;
  const halves = extra === 0 ? 0 : extra === 2 ? 2 : Math.min(4, total);
  return {
    half: index >= total - halves,
    fullOfTwo: total % 2 === 1 && index === total - 1,
  };
}
