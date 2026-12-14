// Studio email: fill in once confirmed with the owner
const EMAIL = "";
document.getElementById("mail").href = EMAIL ? "mailto:" + EMAIL : "https://www.instagram.com/lunique_studio_s/";

/* ONE entry per collection. Save its images as work/<slug>/1.webp, 2.webp ...
   "count" is how many images it has. The first image is the cover. */
const COLLECTIONS = [
  {slug:"culture-issue", title:"The Culture Issue", tag:"Editorial · November 2026", color:"#a50e14", count:4,
   text:"A magazine cover and editorial series."},
  {slug:"fomo", title:"The Fear of Missing Out", tag:"Photography", color:"#3a8f94", count:4,
   text:"Experiencing while forgetting to enjoy your own life."},
  {slug:"we-are-unique", title:"We Are Unique", tag:"Campaign", color:"#e8d44d", count:3,
   text:"Studio presents: We Are Unique."},
  {slug:"this-is-lunique", title:"This Is Lunique Studios", tag:"Posters", color:"#6a1bd1", count:3,
   text:"The studio’s neon poster series."},
  {slug:"street-styling", title:"Street and Styling", tag:"Fashion", color:"#a0482e", count:4,
   text:"Styled shoots on location."},
  {slug:"illustrations", title:"Digital Illustrations", tag:"Illustration", color:"#f4b97a", count:4,
   text:"Characters, shoes and boomboxes."}
];
const grid = document.getElementById("collections");
const viewer = document.getElementById("viewer");

function img(c, n){
  const i = new Image();
  i.src = `work/${c.slug}/${n}.webp`;
  i.alt = `${c.title}, image ${n}`;
  if (n > 1) i.loading = "lazy";
  i.onerror = () => {
    const d = document.createElement("div");
    d.className = "ph"; d.style.background = c.color;
    d.textContent = `Add work/${c.slug}/${n}.webp`;
    i.replaceWith(d);
  };
  return i;
}

COLLECTIONS.forEach(c => {
  const b = document.createElement("button");
  b.className = "col";
  b.innerHTML = `<div class="cover" style="background:${c.color}"></div>`;
  b.append(img(c, 1));
  const l = document.createElement("div");
  l.className = "label";
  l.innerHTML = `<small>${c.tag}</small><b>${c.title}</b>`;
  b.append(l);
  b.onclick = () => open(c);
  grid.append(b);
});

function open(c){
  document.getElementById("vt").textContent = c.title;
  document.getElementById("vd").textContent = c.text;
  const f = document.getElementById("frames");
  f.replaceChildren();
  for (let n = 1; n <= c.count; n++) f.append(img(c, n));
  viewer.showModal();
  viewer.scrollTop = 0;
}
document.getElementById("close").onclick = () => viewer.close();
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

/* hero glitch follows the pointer */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const w = document.querySelector(".wordmark");
  addEventListener("pointermove", e => {
    w.style.setProperty("--dx", ((e.clientX / innerWidth - .5) * .16) + "em");
    w.style.setProperty("--dy", ((e.clientY / innerHeight - .5) * .16) + "em");
  });
}

/* poster maker */
const PALETTES = [
  {bg:"#6a1bd1", main:"#39ff3a", alt:"#ff1fd1", ink:"#ffffff"},
  {bg:"#e8d44d", main:"#ff5a00", alt:"#10052a", ink:"#10052a"},
  {bg:"#ff1fd1", main:"#10052a", alt:"#ffffff", ink:"#10052a"},
  {bg:"#0b0b0f", main:"#e8141c", alt:"#f4b97a", ink:"#ffffff"}
];
const cv = document.getElementById("poster"), cx = cv.getContext("2d");
let pal = 0;

async function drawPoster(){
  await document.fonts.load('100px "Rubik Glitch"');
  const P = PALETTES[pal], W = 1080, H = 1350;
  const name = (document.getElementById("nm").value.trim() || "You").toUpperCase();
  cx.fillStyle = P.bg; cx.fillRect(0, 0, W, H);
  // grain
  for (let i = 0; i < 2500; i++){
    cx.fillStyle = Math.random() > .5 ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.14)";
    cx.fillRect(Math.random()*W, Math.random()*H, 3, 3);
  }
  cx.textAlign = "center"; cx.textBaseline = "alphabetic";
  cx.fillStyle = P.main;
  cx.font = '110px "Rubik Glitch", Impact, sans-serif';
  cx.fillText("LUNIQUE STUDIOS", W/2, 170);
  cx.fillStyle = P.ink; cx.font = '700 42px Archivo, sans-serif';
  cx.fillText("PRESENTS", W/2, 250);
  // name, shrunk to fit, with RGB split
  let size = 340;
  do { cx.font = `${size}px "Rubik Glitch", Impact, sans-serif`; size -= 10; }
  while (cx.measureText(name).width > W - 120 && size > 60);
  const y = H/2 + size/2;
  [[-12,-8,P.alt],[12,8,"#00e5ff"],[0,0,P.main]].forEach(([dx,dy,c]) => {
    cx.fillStyle = c; cx.fillText(name, W/2 + dx, y + dy);
  });
  cx.fillStyle = P.ink; cx.font = '700 46px Archivo, sans-serif';
  cx.fillText("STARRING", W/2, y - size - 20);
  cx.fillStyle = P.main; cx.font = '90px "Rubik Glitch", Impact, sans-serif';
  cx.fillText("WE ARE UNIQUE", W/2, H - 170);
  cx.fillStyle = P.ink; cx.font = '700 34px Archivo, sans-serif';
  cx.fillText("EST. 2026  ·  @LUNIQUE_STUDIO_S", W/2, H - 90);
}
document.getElementById("mf").onsubmit = e => { e.preventDefault(); drawPoster(); };
document.getElementById("remix").onclick = () => { pal = (pal + 1) % PALETTES.length; drawPoster(); };
document.getElementById("dl").onclick = () => cv.toBlob(b => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = "my-lunique-poster.png";
  a.click();
  URL.revokeObjectURL(a.href);
});
drawPoster();