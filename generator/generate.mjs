// node generator/generate.mjs [chrome-or-edge path] [ids or "all"]
// Draws the figures that do not exist yet. Name ids (ex-059 ex-104) to redraw those, or "all" for every one.
// Writes figures/motion and figures/svg, plus the sprite sheets that icons.py cuts into figures/icon.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { pathToFileURL, fileURLToPath } from "url";
import { M } from "./lib.mjs";
import { draw, svg } from "./engine.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "figures");
const tmp = path.join(here, ".tmp");
for (const d of ["motion", "svg", "icon"]) fs.mkdirSync(path.join(out, d), { recursive: true });
fs.mkdirSync(tmp, { recursive: true });

const catalog = JSON.parse(fs.readFileSync(path.join(here, "catalog.json"), "utf8"));
const all = [];
const args = process.argv.slice(2);
const wanted = args.filter((a) => /^ex-\d+$/.test(a));
const done = (id) => ["dark", "light"].every((t) => fs.existsSync(path.join(out, "icon", `${id}_${t}.webp`)));
const draws = (id) => (wanted.length ? wanted.includes(id) : args.includes("all") || !done(id));
for (const e of catalog) {
  if (!draws(e.id)) continue;
  const pose = M[e.id.slice(3)];
  if (!pose) {
    console.warn("no figure yet:", e.id, e.name);
    continue;
  }
  const r = draw(pose(), e.target);
  all.push({ id: e.id, r });
  fs.writeFileSync(path.join(out, "motion", `${e.id}.json`), JSON.stringify({ vb: r.vb, dur: r.dur, loop: r.cyc, layers: r.layers, tracks: r.tracks }));
  fs.writeFileSync(path.join(out, "svg", `${e.id}.svg`), svg(r, { anim: true, name: e.name }));
}
console.log(`${all.length} figures drawn`);

const browser = args.find((a) => a !== "all" && !wanted.includes(a));
if (!browser) {
  console.log("No browser given, so the icons were not redrawn.");
  process.exit();
}
const PAGE = 260;
fs.writeFileSync(path.join(tmp, "ids.json"), JSON.stringify(all.map((a) => a.id)));
for (const theme of ["dark", "light"])
  for (let p = 0; p * PAGE < all.length; p++) {
    const base = path.join(tmp, `${theme}${p}`);
    fs.writeFileSync(`${base}.html`, `<body style="margin:0"><style>body{display:grid;grid-template-columns:repeat(20,192px);grid-auto-rows:192px}svg{width:192px;height:192px;display:block}</style>${all.slice(p * PAGE, (p + 1) * PAGE).map((a) => svg(a.r, { theme })).join("")}`);
    execFileSync(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(tmp, "profile")}`, "--default-background-color=00000000", "--window-size=3840,2496", "--hide-scrollbars", `--screenshot=${base}.png`, pathToFileURL(`${base}.html`).href], { stdio: "ignore" });
  }
console.log("Sheets ready. Now run: python generator/icons.py");
