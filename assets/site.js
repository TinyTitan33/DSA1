const $ = id => document.getElementById(id);
const all = TOPICS.flatMap(t => t.widgets.map(w => Object.assign(w, { topic: t })));
const link = w => encodeURIComponent(w.folder) + "/";
const shot = (w, large) => `assets/shots/${w.shot}${large ? "-large" : ""}.webp`;

function el(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
function paint(e, topic) {
  e.style.setProperty("--c", topic.color);
  e.style.setProperty("--t", topic.text);
  return e;
}

$("total").textContent = all.length;

/* The wall of topics. Each picture plays once, and again when you point at it. */
TOPICS.forEach((t, i) => {
  const tile = paint(el("a", { className: "tile" + (t.id === "trees" ? " wide" : ""), href: "#" + t.id },
    art(t.id), el("b", { textContent: t.short })), t);
  $("wall").append(tile);
  setTimeout(() => play(tile, true), still ? 0 : 700 + i * 160);
  if (!still) tile.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse") play(tile, !tile.classList.contains("go"));
  });
});

/* Featured widgets */
const strip = $("strip");
for (const f of FEATURED) {
  const w = all.find(x => x.folder === f);
  if (!w) continue;
  strip.append(paint(el("a", { className: "slide", href: link(w) },
    el("span", { className: "words" }, el("strong", { textContent: w.name }), el("span", { className: "about", textContent: w.about })),
    el("span", { className: "shot" }, el("img", { src: shot(w, true), alt: "", width: 1440, height: 900 }))), w.topic));
}
const slideBy = n => strip.scrollBy({ left: n * (strip.firstElementChild.offsetWidth + 24), behavior: still ? "auto" : "smooth" });
const ends = () => {
  $("prev").disabled = strip.scrollLeft < 10;
  $("next").disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 10;
};
$("prev").addEventListener("click", () => slideBy(-1));
$("next").addEventListener("click", () => slideBy(1));
strip.addEventListener("scroll", ends, { passive: true });
addEventListener("resize", ends);
ends();

/* All widgets by topic */
const sections = TOPICS.map(t => {
  const cards = t.widgets.map(w => {
    const a = el("a", { className: "card", href: link(w) },
      el("span", { className: "pic" }, el("img", { src: shot(w), alt: "", loading: "lazy", width: 640, height: 400 })),
      el("strong", { textContent: w.name }),
      el("span", { className: "about", textContent: w.about }));
    a.dataset.text = `${w.name} ${w.about} ${w.folder} ${t.name}`.toLowerCase();
    return a;
  });
  const sign = el("div", { className: "sign go" }, art(t.id), el("h3", { textContent: t.name }));
  sign.querySelectorAll(".art-trees").forEach(s => drawTree(s, 1));
  const section = paint(el("section", { className: "topic", id: t.id }, sign, el("div", { className: "grid" }, ...cards)), t);
  $("list").append(section);
  return { section, cards };
});

$("q").addEventListener("input", () => {
  const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean);
  let found = 0;
  for (const { section, cards } of sections) {
    let here = 0;
    for (const c of cards) {
      const ok = words.every(x => c.dataset.text.includes(x));
      c.hidden = !ok;
      here += ok;
    }
    section.hidden = !here;
    found += here;
  }
  $("none").hidden = found > 0;
  $("none").textContent = found ? "" : "No widget matches your search. Try a shorter word, such as tree or sort.";
});

/* Open the right topic when the page is opened with a #topic link */
if (location.hash.length > 1) $(location.hash.slice(1))?.scrollIntoView();
