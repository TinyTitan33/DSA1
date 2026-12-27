// One small picture for each topic. A picture has a start and an end position.
// Parts with --x or --y move there when the class "go" is added to the tile.
const INK = "#1b2547", WHITE = "#fff", RED = "#dc5138", GOLD = "#f2b83a", SKY = "#a9d2e8", PINK = "#f4bcb4";

const box = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}" ${more}/>`;
const dot = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const line = (d, color, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const move = (x, y, inside) => `<g style="--x:${x}px;--y:${y}px">${inside}</g>`;

const TREE = {
  chain: [[40, 18], [60, 37], [80, 56], [100, 75], [120, 94], [140, 113], [160, 132]],
  tree: [[16, 122], [50, 74], [84, 122], [100, 26], [116, 122], [150, 74], [184, 122]],
  // the two ends of each line, before and after
  lines: [[[0, 1], [0, 1]], [[1, 2], [1, 2]], [[2, 3], [1, 3]], [[3, 4], [3, 5]], [[4, 5], [4, 5]], [[5, 6], [5, 6]]]
};

const ART = {
  thinking: () => box(72, 8, 56, 134, INK, 'style="rx:16px"') +
    dot(100, 34, 17, RED, 'class="go-off"') + dot(100, 75, 17, "#ffe08a", 'opacity=".25"') + dot(100, 116, 17, "#7cc49a", 'class="go-on"'),

  references: () => box(118, 42, 62, 62, RED) + box(18, 22, 46, 28, INK) + box(18, 98, 46, 28, INK) +
    `<text x="41" y="41" fill="#fff">a</text><text x="41" y="117" fill="#fff">b</text>` +
    line("M66 36 L112 60", INK) + `<g class="turn">${line("M66 112 L112 112", INK)}</g>` + dot(149, 73, 13, WHITE),

  lists: () => line("M30 98 H170", SKY) +
    [[34, -20], [70, -20], [106, 20], [142, 20]].map(([x, to]) => move(to, 0, box(x, 86, 24, 24, WHITE))).join("") +
    move(0, 58, box(88, 28, 24, 24, GOLD)),

  stacks: () => move(0, -26, box(50, 38, 100, 15, GOLD)) + box(50, 58, 100, 15, WHITE) + box(50, 78, 100, 15, INK) +
    box(50, 98, 100, 15, PINK) + box(50, 118, 100, 15, WHITE),

  trees: () => TREE.lines.map(() => `<line stroke="#8fc3a9" stroke-width="5"/>`).join("") +
    TREE.chain.map((_, i) => `<circle r="12.5" fill="${i === 3 ? GOLD : i === 6 ? RED : WHITE}"/>`).join(""),

  sets: () => `<g style="mix-blend-mode:screen">${move(17, 0, dot(58, 75, 44, RED))}</g><g style="mix-blend-mode:screen">${move(-17, 0, dot(142, 75, 44, "#3f78c9"))}</g>`,

  sorting: () => [[70, 2], [28, 0], [112, 4], [49, 1], [91, 3]].map(([h, to], i) =>
    move((to - i) * 33, 0, box(20 + i * 33, 138 - h, 27, h, [INK, WHITE, RED, INK, "#2c5aa6"][i]))).join(""),

  generics: () => box(38, 66, 124, 76, INK) + dot(100, 104, 24, "#f7dc93") + move(0, 75, dot(100, 29, 22, RED)),

  "inside-lists": () => [0, 1, 2, 3, 4].map(i => `<rect x="${14 + i * 35}" y="58" width="32" height="44" rx="5" fill="none" stroke="#5f74b8" stroke-width="3"/>`).join("") +
    [0, 1, 2, 3].map(i => i < 2 ? box(20 + i * 35, 64, 20, 32, SKY) : move(35, 0, box(20 + i * 35, 64, 20, 32, SKY))).join("") +
    move(0, 52, box(90, 12, 20, 32, RED)),

  hashing: () => [0, 1, 2, 3, 4].map(i => box(14 + i * 35, 98, 32, 40, i === 1 ? GOLD : "#175856")).join("") +
    move(35, 88, dot(65, 30, 13, WHITE)) + dot(65, 118, 9, "#b27a10"),

  heaps: () => line("M100 34 L58 78 M100 34 L142 78 M58 78 L34 120 M58 78 L82 120 M142 78 L118 120", INK) +
    dot(34, 120, 12, WHITE) + dot(82, 120, 12, WHITE) + dot(118, 120, 12, WHITE) + dot(142, 78, 16, WHITE) +
    move(-42, 44, dot(100, 34, 16, WHITE)) + move(42, -44, dot(58, 78, 20, RED))
};

function art(id) {
  const t = document.createElement("template");
  t.innerHTML = `<svg class="art art-${id}" viewBox="0 0 200 150" aria-hidden="true">${ART[id] ? ART[id]() : dot(100, 75, 40, WHITE)}</svg>`;
  const svg = t.content.firstChild;
  if (id === "trees") drawTree(svg, 0);
  return svg;
}

function drawTree(svg, k) {
  svg.at = k;
  const mix = (a, b) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const { chain, tree, lines } = TREE;
  svg.querySelectorAll("circle").forEach((c, i) => {
    const [x, y] = mix(chain[i], tree[i]);
    c.setAttribute("cx", x); c.setAttribute("cy", y);
  });
  svg.querySelectorAll("line").forEach((l, i) => {
    const [a, b] = lines[i];
    const p = mix(chain[a[0]], tree[b[0]]), q = mix(chain[a[1]], tree[b[1]]);
    l.setAttribute("x1", p[0]); l.setAttribute("y1", p[1]);
    l.setAttribute("x2", q[0]); l.setAttribute("y2", q[1]);
  });
}

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Move the picture in this element to its end (on) or back to its start.
function play(holder, on) {
  holder.classList.toggle("go", on);
  const svg = holder.querySelector(".art-trees");
  if (!svg) return;
  const from = svg.at, to = on ? 1 : 0, start = performance.now();
  if (still) return drawTree(svg, to);
  const run = svg.run = {};
  requestAnimationFrame(function step(now) {
    if (svg.run !== run) return;
    const t = Math.min(1, Math.max(0, (now - start) / 1100));
    drawTree(svg, from + (to - from) * (t * t * (3 - 2 * t)));
    if (t < 1) requestAnimationFrame(step);
  });
}
