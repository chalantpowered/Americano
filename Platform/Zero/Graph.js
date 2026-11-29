import { Levels, Overall } from "./Levels.js";
import { Name } from "./Name.js";

const Escape = (Text) => String(Text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const Rows = (Items) => [
  { Name: "overall", Percent: Overall(Items), State: "", Note: "mean of all levels" },
  ...Items
];

const Stops = `<stop offset="0" stop-color="#2f81f7"/><stop offset="0.38" stop-color="#8957e5"/><stop offset="0.7" stop-color="#db61a2"/><stop offset="1" stop-color="#f0883e"/>`;

export const Svg = (Items = Levels) => {
  const Data = Rows(Items);
  const Left = 190;
  const Track = 420;
  const Pitch = 52;
  const Top = 20;
  const Height = Top + Data.length * Pitch;
  const Body = Data.map((Row, Index) => {
    const Mid = Top + Index * Pitch + 16;
    const Fill = Math.round((Track * Row.Percent) / 100);
    const Active = Row.State === "active";
    const Grow = Fill > 0
      ? `<rect x="${Left}" y="${Mid - 10}" width="0" height="20" fill="url(#G)"><animate attributeName="width" from="0" to="${Fill}" dur="1.2s" begin="0s" fill="freeze" calcMode="spline" keySplines="0.2 0.8 0.2 1" keyTimes="0;1"/></rect>`
      : "";
    const Sweep = Active
      ? `<rect x="${Left - 90}" y="${Mid - 10}" width="90" height="20" fill="url(#G)" opacity="0.5"><animate attributeName="x" from="${Left - 90}" to="${Left + Track}" dur="1.8s" repeatCount="indefinite"/></rect>`
      : "";
    return `<text class="T" x="0" y="${Mid + 5}">${Escape(Row.Name)}</text>
<rect x="${Left}" y="${Mid - 10}" width="${Track}" height="20" rx="10" fill="#ffffff" stroke="#d0d7de"/>
<clipPath id="C${Index}"><rect x="${Left}" y="${Mid - 10}" width="${Track}" height="20" rx="10"/></clipPath>
<g clip-path="url(#C${Index})">${Grow}${Sweep}</g>
<text class="T" x="${Left + Track + 20}" y="${Mid + 5}">${Row.Percent}%</text>
<text class="S" x="${Left + Track + 74}" y="${Mid + 5}">${Escape(Row.State)}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 ${Height}" width="780" role="img" aria-label="${Escape(Name)} progress by level">
<title>${Escape(Name)} progress by level</title>
<style>.T{fill:#1f2328;font:600 15px ui-monospace,SFMono-Regular,Menlo,monospace}.S{fill:#59636e;font:13px ui-monospace,SFMono-Regular,Menlo,monospace}@media (prefers-color-scheme:dark){.T{fill:#ffffff}.S{fill:#9198a1}}</style>
<defs><linearGradient id="G" gradientUnits="userSpaceOnUse" x1="${Left}" y1="0" x2="${Left + Track}" y2="0">${Stops}</linearGradient></defs>
${Body}
</svg>
`;
};

export const Page = (Items = Levels) => {
  const Data = JSON.stringify(Rows(Items)).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Escape(Name)} progress</title>
<style>
:root{--Back:#ffffff;--Fore:#1f2328;--Mute:#59636e;--Line:#d0d7de;--Card:#f6f8fa}
@media (prefers-color-scheme:dark){:root{--Back:#0d1117;--Fore:#ffffff;--Mute:#9198a1;--Line:#3d444d;--Card:#151b23}}
*{box-sizing:border-box}
body{margin:0;padding:40px 20px;background:var(--Back);color:var(--Fore);font:15px ui-monospace,SFMono-Regular,Menlo,monospace}
main{max-width:820px;margin:0 auto}
h1{font-size:20px;margin:0 0 4px}
p{color:var(--Mute);margin:0 0 24px}
nav{display:flex;gap:8px;margin-bottom:20px}
button{font:inherit;color:var(--Fore);background:var(--Card);border:1px solid var(--Line);border-radius:999px;padding:4px 14px;cursor:pointer}
button[aria-pressed=true]{background:var(--Fore);color:var(--Back)}
.Row{width:100%;display:grid;grid-template-columns:110px 1fr 56px 64px;gap:16px;align-items:center;padding:12px;margin:0;background:none;border:1px solid transparent;border-radius:12px;text-align:left}
.Row:hover,.Row:focus-visible{background:var(--Card);border-color:var(--Line);outline:none}
.Track{display:block;height:20px;border-radius:999px;background:#ffffff;border:1px solid var(--Line);overflow:hidden;position:relative}
.Fill{display:block;height:100%;width:0;background:linear-gradient(90deg,#2f81f7,#8957e5,#db61a2,#f0883e);background-size:var(--Span,100%) 100%;transition:width 1.2s cubic-bezier(.2,.8,.2,1)}
.Active .Track::after{content:"";position:absolute;top:0;bottom:0;width:90px;left:-90px;background:linear-gradient(90deg,#2f81f7,#8957e5,#db61a2,#f0883e);opacity:.5;animation:Sweep 1.8s linear infinite}
@keyframes Sweep{to{left:100%}}
.State{color:var(--Mute)}
.Note{margin:0 0 4px 12px;padding:0 12px 12px;color:var(--Mute);display:none}
.Open+.Note{display:block}
@media (prefers-reduced-motion:reduce){.Fill{transition:none}.Active .Track::after{animation:none;left:0}}
</style>
</head>
<body>
<main>
<h1>${Escape(Name)}</h1>
<p>progress by level. hover or select a level for details.</p>
<nav id="Filters"></nav>
<div id="List"></div>
</main>
<script>
const Rows = ${Data};
const List = document.getElementById("List");
const Filters = document.getElementById("Filters");
let Current = "all";
const Draw = () => {
  List.textContent = "";
  Rows.filter((Row) => Current === "all" || Row.State === Current || Row.Name === "overall").forEach((Row) => {
    const Item = document.createElement("button");
    Item.className = "Row" + (Row.State === "active" ? " Active" : "");
    Item.setAttribute("aria-expanded", "false");
    const Label = document.createElement("span");
    Label.textContent = Row.Name;
    const Track = document.createElement("span");
    Track.className = "Track";
    const Fill = document.createElement("span");
    Fill.className = "Fill";
    Track.appendChild(Fill);
    const Percent = document.createElement("span");
    Percent.textContent = Row.Percent + "%";
    const State = document.createElement("span");
    State.className = "State";
    State.textContent = Row.State;
    Item.append(Label, Track, Percent, State);
    const Note = document.createElement("div");
    Note.className = "Note";
    Note.textContent = Row.Note;
    Item.addEventListener("click", () => {
      const Open = Item.classList.toggle("Open");
      Item.setAttribute("aria-expanded", String(Open));
    });
    List.append(Item, Note);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      Fill.style.setProperty("--Span", Track.clientWidth + "px");
      Fill.style.width = Row.Percent + "%";
    }));
  });
};
["all", "done", "active", "queued"].forEach((Key) => {
  const Button = document.createElement("button");
  Button.textContent = Key;
  Button.setAttribute("aria-pressed", String(Key === Current));
  Button.addEventListener("click", () => {
    Current = Key;
    Filters.querySelectorAll("button").forEach((Other) => Other.setAttribute("aria-pressed", String(Other === Button)));
    Draw();
  });
  Filters.appendChild(Button);
});
Draw();
</script>
</body>
</html>
`;
};
