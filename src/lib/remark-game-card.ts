/**
 * Puts one <GameCard /> into a post, about a third of the way down.
 *
 * It goes in front of a heading, so that it never cuts a section in half, and
 * it picks the heading that's nearest to a third. If no heading is near enough
 * (a few posts are one long piece), it goes between two paragraphs instead.
 */

interface Node {
  type: string;
  children?: Node[];
  position?: { start: { offset?: number }; end: { offset?: number } };
  [key: string]: unknown;
}

const TARGET = 1 / 3;
/** How far from a third a heading may be before a gap between paragraphs wins. */
const REACH = 0.12;

export function remarkGameCard() {
  return (tree: Node) => {
    const blocks = tree.children ?? [];
    const length = (n: Node) =>
      n.type === "mdxjsEsm" ? 0 : (n.position?.end.offset ?? 0) - (n.position?.start.offset ?? 0);
    const total = blocks.reduce((sum, n) => sum + length(n), 0);
    if (!total) return;

    let read = 0;
    let heading = { at: -1, off: Infinity };
    let gap = { at: blocks.length, off: Infinity };

    blocks.forEach((block, i) => {
      const off = Math.abs(read / total - TARGET);
      const before = blocks[i - 1]?.type;
      if (i > 0 && block.type === "heading" && before !== "heading" && off < heading.off) {
        heading = { at: i, off };
      }
      if (block.type === "paragraph" && before === "paragraph" && off < gap.off) {
        gap = { at: i, off };
      }
      read += length(block);
    });

    const at = heading.off <= REACH ? heading.at : gap.at;
    blocks.splice(at, 0, {
      type: "mdxJsxFlowElement",
      name: "GameCard",
      attributes: [],
      children: [],
    });
  };
}
