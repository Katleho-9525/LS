// Contact: paste her WhatsApp number (country code first, no + or spaces) to send orders there.
const WHATSAPP = "";
const INSTAGRAM = "https://www.instagram.com/africanguluva/";
const msg = encodeURIComponent("Hi, I'd like to order from African Guluva.");
document.getElementById("order").href = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${msg}`
  : INSTAGRAM;

/* One entry per collection. Put its photos in images/<folder>/ and list them below.
   The first image is the cover. Rename titles to her real collections. */
const COLLECTIONS = [
  {title:"C1", color:"#f2b705", text:"The latest pieces.",
   images:["Images/collect_1/1.png","Images/collect_1/2.png","Images/collect_1/3.png","Images/collect_1/4.png","Images/collect_1/5.png"]},
  {title:"C2", color:"#c4421a", text:"",
   images:["Images/collect_2/2.png","Images/collect_2/3.png","Images/collect_2/4.png","Images/collect_2/5.png"]},
  {title:"C3", color:"#1b998b", text:"",
   images:["Images/collect_3/1.png","Images/collect_3/2.png","Images/collect_3/3.png","Images/collect_3/4.png","Images/collect_3/5.png"]},
   {title:"C4", color:"#f2b705", text:"",
   images:["Images/collect_4/1.png","Images/collect_4/2.png"]},
];

const grid = document.getElementById("grid");
const viewer = document.getElementById("viewer");

function photo(c, src, i){
  const im = new Image();
  im.src = src;
  im.alt = c.title + ", image " + (i + 1);
  if (i > 0) im.loading = "lazy";
  im.onerror = () => {
    const d = document.createElement("div");
    d.className = "ph";
    d.style.background = c.color;
    d.textContent = "Add " + src;
    im.replaceWith(d);
  };
  return im;
}

COLLECTIONS.forEach(c => {
  const b = document.createElement("button");
  b.className = "col";
  b.innerHTML = `<div class="cover" style="background:${c.color}"></div>`;
  b.append(photo(c, c.images[0], 0));
  const l = document.createElement("div");
  l.className = "label";
  l.innerHTML = `<b>${c.title}</b>`;
  b.append(l);
  b.onclick = () => {
    document.getElementById("vt").textContent = c.title;
    document.getElementById("vd").textContent = c.text;
    const f = document.getElementById("frames");
    f.replaceChildren();
    c.images.forEach((src, i) => f.append(photo(c, src, i)));
    viewer.showModal();
    viewer.scrollTop = 0;
  };
  grid.append(b);
});

document.getElementById("close").onclick = () => viewer.close();
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
