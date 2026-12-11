"use strict";
const $ = (s) => document.querySelector(s);
const icons = {
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  bed: '<path d="M3 18v-8h18v8M3 14h18M5 10V6h14v4M7 10V8h4v2m2 0V8h4v2M3 18v3m18-3v3"/>',
  bath: '<path d="M3 12h18v4a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-4Zm2 0V5a3 3 0 0 1 6 0M3 12H1m20 0h2M6 21v2m12-2v2"/>',
  area: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5M4 4l6 6m10-6-6 6m6 10-6-6M4 20l6-6"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};
function icon(k) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k] || icons.heart}</svg>`;
}
const properties = [
  {
    id: "brisa",
    name: "Villa Brisa",
    zone: "Marbella",
    area: "Nueva Andalucía",
    mode: "compra",
    beds: 6,
    baths: 8,
    size: 685,
    guests: 12,
    cover: "brisa-1.webp",
    features: ["Piscina", "Jardín", "Gimnasio", "Proximidad a golf"],
    short: "Arquitectura abierta, agua en calma y espacios para compartir.",
    intro:
      "La luz recorre una arquitectura de líneas puras que se abre a un jardín íntimo. En Villa Brisa, las terrazas prolongan el salón y el agua se convierte en el hilo conductor de la vida al aire libre.",
    story:
      "Una residencia pensada para recibir y, al mismo tiempo, preservar los momentos de calma. Los ventanales conectan las zonas de estar con una piscina de reflejos serenos. La piedra, la madera y una paleta natural acompañan una forma de vivir sencilla y extraordinaria.",
    layout: [
      "Seis dormitorios",
      "Ocho baños",
      "Salón y comedor abiertos",
      "Cocina con isla",
      "Terrazas cubiertas",
      "Zona de bienestar",
    ],
    living:
      "Marbella invita a alternar el ritmo de la costa con tardes de jardín y encuentros alrededor de la mesa. Una propuesta para quienes buscan intimidad sin renunciar a una vida social mediterránea.",
  },
  {
    id: "oliva",
    name: "Casa Oliva",
    zone: "Benahavís",
    area: "Laderas mediterráneas",
    mode: "estancia",
    beds: 5,
    baths: 5,
    size: 460,
    guests: 10,
    cover: "oliva-3.webp",
    features: ["Piscina", "Vistas al mar", "Jardín", "Proximidad a golf"],
    short: "La elegancia de una casa mediterránea, con otro ritmo de vida.",
    intro:
      "Una casa que invita a llegar sin prisa. Casa Oliva reúne proporciones generosas, porches en sombra y un jardín que acompaña las horas de sol.",
    story:
      "Los espacios sociales se distribuyen en torno al exterior, con rincones para leer, conversar o simplemente mirar el paisaje. Sus ambientes cálidos y su arquitectura serena ofrecen un escenario para días compartidos y noches tranquilas.",
    layout: [
      "Cinco dormitorios",
      "Cinco baños",
      "Salón con acceso al jardín",
      "Comedor exterior",
      "Cocina equipada",
      "Terraza panorámica",
    ],
    living:
      "El paisaje de Benahavís ofrece un contrapunto verde al horizonte costero. Aquí, la experiencia mediterránea se disfruta entre naturaleza, arquitectura y el placer de dedicar tiempo a lo cotidiano.",
  },
  {
    id: "serena",
    name: "Villa Serena",
    zone: "Estepona",
    area: "Jardines de la costa",
    mode: "compra",
    beds: 4,
    baths: 5,
    size: 390,
    guests: 8,
    cover: "serena-0.webp",
    features: ["Piscina", "Vistas al mar", "Jardín"],
    short: "Jardines abiertos y el carácter de la arquitectura andaluza.",
    intro:
      "Blanco mediterráneo, cubiertas tradicionales y una extensión verde que invita a vivir fuera. Villa Serena interpreta el refugio costero con una sensibilidad tranquila.",
    story:
      "La casa se relaciona con su jardín a través de terrazas y zonas de sombra. La piscina centra el paisaje doméstico, mientras la vegetación aporta intimidad. Una residencia con carácter para imaginar nuevas rutinas bajo el sol del sur.",
    layout: [
      "Cuatro dormitorios",
      "Cinco baños",
      "Salón de estar",
      "Cocina independiente",
      "Jardín privado",
      "Comedor en terraza",
    ],
    living:
      "Estepona inspira una vida vinculada al mar, a sus calles floridas y a una cultura de encuentros pausados. La propuesta equilibra la tranquilidad residencial con el carácter del Mediterráneo.",
  },
  {
    id: "mirador",
    name: "Mirador del Mar",
    zone: "Marbella",
    area: "Horizonte mediterráneo",
    mode: "estancia",
    beds: 5,
    baths: 6,
    size: 510,
    guests: 10,
    cover: "mirador-4.webp",
    features: ["Piscina", "Vistas al mar", "Jardín", "Gimnasio"],
    short: "Líneas contemporáneas y terrazas que se abren al horizonte.",
    intro:
      "Una arquitectura que enmarca el paisaje y convierte cada estancia en un lugar para contemplar. Mirador del Mar se vive entre espacios de doble altura, cristal y terrazas abiertas.",
    story:
      "El interior encuentra su continuidad en el jardín. La luz modela los volúmenes durante el día y, al caer la tarde, el exterior se transforma en un salón al aire libre. Una invitación a compartir tiempo sin perder la intimidad.",
    layout: [
      "Cinco dormitorios",
      "Seis baños",
      "Salón de doble altura",
      "Cocina equipada",
      "Terrazas panorámicas",
      "Espacio de ejercicio",
    ],
    living:
      "La costa marbellí se disfruta tanto en sus días luminosos como en sus atardeceres. Esta selección está pensada para una estancia que combine descanso, vida al aire libre y espacios compartidos.",
  },
  {
    id: "luz",
    name: "Residencia Luz",
    zone: "Marbella",
    area: "Frente mediterráneo",
    mode: "compra",
    beds: 4,
    baths: 4,
    size: 420,
    guests: 8,
    cover: "luz-0.webp",
    features: ["Piscina", "Vistas al mar", "Gimnasio"],
    short: "El mar como paisaje cotidiano y la luz como protagonista.",
    intro:
      "Una residencia de líneas limpias y estancias orientadas a un horizonte azul. La luz es aquí un material más: recorre los salones y da profundidad a cada ambiente.",
    story:
      "Interiores en tonos neutros, grandes superficies acristaladas y terrazas con vocación de estancia. Residencia Luz propone una relación directa con el paisaje costero, con espacios que invitan a una vida despejada y serena.",
    layout: [
      "Cuatro dormitorios",
      "Cuatro baños",
      "Salón panorámico",
      "Cocina de diseño",
      "Terrazas abiertas",
      "Zona de bienestar",
    ],
    living:
      "Una forma de vivir Marbella ligada al horizonte y a los espacios abiertos. Los detalles del entorno y las características de tu futura residencia se concretan en una conversación personal.",
  },
  {
    id: "alma",
    name: "Villa Alma",
    zone: "Benahavís",
    area: "Entorno natural",
    mode: "estancia",
    beds: 5,
    baths: 5,
    size: 475,
    guests: 10,
    cover: "alma-0.webp",
    features: ["Piscina", "Jardín", "Gimnasio", "Proximidad a golf"],
    short: "Piedra natural, espacios luminosos y una piscina entre jardines.",
    intro:
      "El contraste entre la piedra y el blanco define una casa contemporánea de gran serenidad. Villa Alma se abre a un jardín cuidado y a una piscina que acompaña el día.",
    story:
      "El salón, el comedor y la cocina comparten una continuidad visual con el exterior. La distribución favorece el encuentro, mientras los espacios privados permiten encontrar el propio ritmo. Una estancia para disfrutar del tiempo y de la compañía.",
    layout: [
      "Cinco dormitorios",
      "Cinco baños",
      "Salón y comedor conectados",
      "Cocina con isla",
      "Terraza junto a la piscina",
      "Espacio de ejercicio",
    ],
    living:
      "Las laderas de Benahavís sugieren días de naturaleza y descanso. Una elección para quienes buscan un entorno verde y una arquitectura abierta que invita a disfrutar del exterior.",
  },
  {
    id: "azahar",
    name: "Casa Azahar",
    zone: "Mijas",
    area: "Laderas de Mijas",
    mode: "compra",
    beds: 4,
    baths: 4,
    size: 355,
    guests: 8,
    cover: "azahar-1.webp",
    features: ["Piscina", "Vistas al mar", "Jardín", "Proximidad a golf"],
    short: "Diseño contemporáneo y la calma de las laderas del sur.",
    intro:
      "Una casa que combina arquitectura contemporánea, luz natural y espacios exteriores de proporciones generosas. Casa Azahar invita a imaginar una vida más conectada con el paisaje.",
    story:
      "Los tonos claros y los materiales naturales aportan continuidad a sus ambientes. Las zonas de día se prolongan hacia el exterior, creando un hogar en el que cada estación tiene su espacio y cada encuentro encuentra su lugar.",
    layout: [
      "Cuatro dormitorios",
      "Cuatro baños",
      "Salón abierto",
      "Cocina integrada",
      "Piscina privada",
      "Jardín y terraza",
    ],
    living:
      "Mijas reúne el carácter de los pueblos blancos y la mirada hacia la costa. Una forma de entender el sur a través del paisaje, la arquitectura y el tiempo para disfrutarlo.",
  },
  {
    id: "horizonte",
    name: "Villa Horizonte",
    zone: "Estepona",
    area: "Costa mediterránea",
    mode: "estancia",
    beds: 4,
    baths: 4,
    size: 380,
    guests: 8,
    cover: "horizonte-0.webp",
    features: ["Piscina", "Vistas al mar", "Jardín"],
    short: "Una casa junto al azul, para días sin agenda.",
    intro:
      "La presencia del Mediterráneo define el carácter de Villa Horizonte. Una selección que pone en primer plano los espacios abiertos, el descanso y la vida compartida.",
    story:
      "La casa se abre al exterior con naturalidad. La terraza se convierte en lugar de encuentro y la piscina aporta una pausa a los días de sol. Un espacio acogedor para volver a lo esencial y disfrutar de una estancia a tu manera.",
    layout: [
      "Cuatro dormitorios",
      "Cuatro baños",
      "Salón con salida al exterior",
      "Cocina equipada",
      "Terrazas abiertas",
      "Jardín privado",
    ],
    living:
      "Estepona ofrece un paisaje mediterráneo en el que conviven mar, vida local y calles con identidad. Una estancia pensada para descubrir ese ritmo y reservar tiempo para el descanso.",
  },
];
let galleries = {};
let favorites = new Set();
try {
  const a = JSON.parse(localStorage.getItem("almare-favorites") || "[]");
  if (Array.isArray(a))
    favorites = new Set(a.filter((id) => properties.some((p) => p.id === id)));
} catch {}
let filters = { mode: "", zone: "", beds: "", features: [], fav: false };
let heroMode = "compra";
let contactDraft = {};
let currentGallery = null;
let galleryIndex = 0;
let toastTimer;
const zones = ["Marbella", "Benahavís", "Estepona", "Mijas"];
const featureNames = [
  "Piscina",
  "Vistas al mar",
  "Jardín",
  "Gimnasio",
  "Proximidad a golf",
];
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function logo() {
  return '<span class="logo"><strong>ALMARE</strong><small>PRIVATE ESTATES</small></span>';
}
function url(route, params = {}) {
  return (
    "#/" +
    route +
    (Object.keys(params).length ? "?" + new URLSearchParams(params) : "")
  );
}
function link(route, label, cls = "btn", params = {}) {
  return `<a class="${cls}" href="${url(route, params)}">${label}</a>`;
}
function contactLink(label = "Habla con tu asesor", cls = "btn", params = {}) {
  return link("contacto", label, cls, params);
}
function toast(t) {
  $("#toast").textContent = t;
  $("#toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("visible"), 2800);
}
function specs(p) {
  return `<div class="specs"><span>${icon("bed")}${p.beds} dormitorios</span><span>${icon("bath")}${p.baths} baños</span><span>${icon("area")}${p.size} m²</span></div>`;
}
function heart(p, extra = "heart") {
  return `<button class="${extra} ${favorites.has(p.id) ? "saved" : ""}" data-fav="${p.id}" aria-label="${favorites.has(p.id) ? "Quitar de" : "Añadir a"} favoritos: ${p.name}" aria-pressed="${favorites.has(p.id)}">${icon("heart")}</button>`;
}
function card(p) {
  return `<article class="property-card"><div class="photo"><a href="#/propiedad/${p.id}" aria-label="Descubre ${p.name}"><img src="assets/images/${p.cover}" alt="${p.name}: arquitectura y espacios de inspiración mediterránea" loading="lazy" width="750" height="530"></a><span class="tag">${p.mode === "compra" ? "Colección compra" : "Estancias exclusivas"}</span>${heart(p)}</div><div class="card-body"><div class="card-place">${p.zone} · Costa del Sol</div><div class="card-title"><h3><a href="#/propiedad/${p.id}">${p.name}</a></h3></div><p>${p.short}</p>${specs(p)}<div class="card-bottom"><a class="text-link" href="#/propiedad/${p.id}">Descubre la propiedad</a><small>ALMARE PRIVATE ESTATES</small></div></div></article>`;
}
function header() {
  const home = location.hash === "" || location.hash === "#/";
  $("#header").className =
    "site-header" + (home && scrollY < 60 ? " over" : "");
  $("#header").innerHTML =
    `<div class="nav"><a href="#/" aria-label="ALMARE, inicio">${logo()}</a><nav class="nav-links" aria-label="Navegación principal">${link("coleccion", "Comprar", "", { modalidad: "compra" })}${link("coleccion", "Estancias", "", { modalidad: "estancia" })}${link("destinos", "Destinos", "")}${link("experiencia", "La experiencia ALMARE", "")}${link("contacto", "Contacto", "")}</nav><div class="nav-tools"><a class="icon-btn fav-nav" href="#/favoritos" aria-label="Ver favoritos">${icon("heart")}<span>${favorites.size || ""}</span></a>${contactLink()}<button class="icon-btn menu-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">${icon("menu")}</button></div></div><nav id="mobile-menu" class="mobile-menu" aria-label="Menú móvil">${link("coleccion", "Comprar", "", { modalidad: "compra" })}${link("coleccion", "Estancias", "", { modalidad: "estancia" })}${link("destinos", "Destinos", "")}${link("experiencia", "La experiencia ALMARE", "")}${link("favoritos", "Mis favoritos", "")}${link("contacto", "Contacto", "")}${contactLink()}</nav>`;
  $(".menu-toggle").onclick = () => {
    const open = !$("#mobile-menu").classList.contains("open");
    $("#mobile-menu").classList.toggle("open", open);
    $(".menu-toggle").setAttribute("aria-expanded", open);
    $(".menu-toggle").setAttribute(
      "aria-label",
      open ? "Cerrar menú" : "Abrir menú",
    );
    $(".menu-toggle").innerHTML = icon(open ? "close" : "menu");
    $("#header").classList.toggle("over", !open && home && scrollY < 60);
    document.body.style.overflow = open ? "hidden" : "";
  };
}
function footer() {
  $("#footer").className = "footer";
  $("#footer").innerHTML =
    `<div class="footer-top"><div class="footer-brand"><a href="#/" aria-label="ALMARE, inicio">${logo()}</a><p>Propiedades extraordinarias.<br>Un servicio a tu altura.</p></div><div class="footer-links"><div><strong>La colección</strong>${link("coleccion", "Villas en compra", "", { modalidad: "compra" })}${link("coleccion", "Estancias exclusivas", "", { modalidad: "estancia" })}${link("favoritos", "Mis favoritos", "")}</div><div><strong>Universo ALMARE</strong>${link("destinos", "Nuestros destinos", "")}${link("experiencia", "Nuestra forma de acompañarte", "")}${link("contacto", "Habla con tu asesor", "")}</div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ALMARE · PRIVATE ESTATES</span><span>Mediterráneo por esencia. Personal por naturaleza.</span>${link("privacidad", "Privacidad y consultas", "")}</div><p class="footer-note">Las fotografías son referencias de arquitectura y estilo de vida. No acreditan una dirección concreta, una propiedad verificada ni un encargo de comercialización. Las características y cualquier disponibilidad se concretan mediante asesoramiento.</p>`;
}
function closing() {
  return `<section class="closing"><span class="eyebrow">Una atención tan personal como tu elección</span><h2>Tu próxima dirección empieza con una conversación.</h2><p>Cuéntanos cómo imaginas tu vida en la Costa del Sol. Te ayudamos a encontrar una propiedad que esté a la altura.</p>${contactLink("Habla con tu asesor", "btn white")}</section>`;
}
function destinationsBlock() {
  const copy = [
    "El encuentro entre el mar, la arquitectura y una vida que se disfruta al aire libre.",
    "Paisaje verde, casas entre laderas y el placer de encontrar tu propio ritmo.",
    "Alma mediterránea, calles floridas y una relación natural con el mar.",
    "La luz de los pueblos blancos y una mirada abierta hacia la costa.",
  ];
  return `<div class="dest-grid">${zones.map((z, i) => `<article class="destination"><a href="${url("coleccion", { zona: z })}" aria-label="Explorar propiedades en ${z}"><div class="dest-img"><img src="assets/images/${["marbella", "benahavis", "estepona", "mijas"][i]}.webp" alt="${z}: paisaje y arquitectura de la Costa del Sol" loading="lazy" width="450" height="600"></div><h3>${z}</h3></a><p>${copy[i]}</p>${link("coleccion", "Explora el destino", "text-link", { zona: z })}</article>`).join("")}</div>`;
}
function experienceBlock() {
  return `<div class="experience"><div class="experience-photo"><img src="assets/images/suite.webp" alt="Suite con textiles naturales, cama amplia y luz suave" loading="lazy" width="700" height="950"></div><div class="experience-copy"><span class="eyebrow">La experiencia ALMARE</span><h2>Lo extraordinario empieza por escucharte.</h2><p>Cada búsqueda es personal. Por eso dedicamos tiempo a entender cómo quieres vivir, antes de proponerte dónde.</p><div class="steps"><div class="step"><h3>Escuchamos lo que buscas.</h3><p>Tus prioridades, tu estilo de vida y los detalles que para ti marcan la diferencia.</p></div><div class="step"><h3>Seleccionamos lo que encaja contigo.</h3><p>Una selección cuidada que da sentido a tu búsqueda y espacio a tus preferencias.</p></div><div class="step"><h3>Te acompañamos en cada decisión.</h3><p>Atención personal, conversaciones claras y la discreción que tu elección merece.</p></div></div>${contactLink("Cuéntanos qué estás buscando")}</div></div>`;
}
function home() {
  return `<section class="hero"><img src="assets/images/hero.jpg" alt="Villa contemporánea con piscina infinita, terraza y vistas al Mediterráneo" fetchpriority="high" width="1920" height="1080"><div class="wrap hero-content"><span class="eyebrow light">Marbella & la Costa del Sol</span><h1>El Mediterráneo,<br>en su expresión<br><em>más exclusiva.</em></h1><p>Descubre villas extraordinarias para vivir la Costa del Sol a tu manera. Compra y estancias exclusivas con un asesoramiento personal de principio a fin.</p><div class="actions">${link("coleccion", "Explorar propiedades", "btn white")}${contactLink("Habla con tu asesor", "btn glass")}</div></div><div class="hero-bottom"><span>Arquitectura. Paisaje. Una forma de vivir.</span><span><i></i>Descubre ALMARE</span></div></section><form class="search-shell" id="hero-search"><div class="search-tabs" role="group" aria-label="Modalidad"><button type="button" class="active" data-hero-mode="compra" aria-pressed="true">Comprar</button><button type="button" data-hero-mode="estancia" aria-pressed="false">Estancias</button></div><div class="search-field"><label for="hero-zone">Tu destino</label><select id="hero-zone"><option value="">Todas las zonas</option>${zones.map((z) => `<option>${z}</option>`).join("")}</select></div><div class="search-field"><label for="hero-beds">Dormitorios</label><select id="hero-beds"><option value="">Cualquiera</option><option value="4">4 o más</option><option value="5">5 o más</option><option value="6">6 o más</option></select></div><button class="btn" type="submit">Descubrir propiedades</button></form><section class="section"><div class="wrap"><div class="intro-row"><div><span class="eyebrow">Una selección con intención</span><h2>Propiedades que se sienten<br>como ningún otro lugar.</h2></div>${link("coleccion", "Descubre la colección", "text-link")}</div><div class="collection">${properties.slice(0, 4).map(card).join("")}</div><div class="center-action">${link("coleccion", "Explora las ocho propiedades", "btn outline")}</div><div class="brand-line">Propiedades extraordinarias. Un servicio a tu altura.</div></div></section><section class="emotional"><img src="assets/images/sunset.jpg" alt="Terraza mediterránea al atardecer, con palmeras y piscina sobre el mar" loading="lazy" width="1600" height="900"><div class="wrap"><span class="eyebrow light">Más que una propiedad</span><h2>Hay lugares que se visitan.<br>Y lugares en los que<br>te imaginas viviendo.</h2><p>La luz sobre la piedra, el silencio de un jardín, una terraza abierta al mar. A veces, encontrar tu lugar es reconocer cómo quieres sentirte.</p>${contactLink("Encuentra tu próxima residencia", "btn white", { interes: "compra" })}</div></section><section class="section"><div class="wrap"><div class="intro-row"><div><span class="eyebrow">Dos formas de vivir ALMARE</span><h2>Elige cómo empieza tu historia.</h2></div></div><div class="two-ways"><article class="way"><img src="assets/images/oliva-0.webp" alt="Villa de estilo mediterráneo con jardín, piscina y zonas de descanso" loading="lazy" width="800" height="1000"><div><span class="eyebrow light">Colección compra</span><h3>Una residencia<br>para hacerla tuya.</h3><p>Un hogar que refleje tu forma de vivir. Descubre una selección que invita a quedarse.</p>${link("coleccion", "Encuentra tu próxima residencia", "btn glass", { modalidad: "compra" })}</div></article><article class="way"><img src="assets/images/mirador-1.webp" alt="Salón de doble altura que se abre a una terraza y al jardín" loading="lazy" width="800" height="1000"><div><span class="eyebrow light">Estancias exclusivas</span><h3>Una estancia<br>para recordarla.</h3><p>Espacios extraordinarios para los días que quieres disfrutar a tu manera.</p>${link("coleccion", "Descubre nuestras estancias", "btn glass", { modalidad: "estancia" })}</div></article></div></div></section><section class="section destinations"><div class="wrap"><div class="intro-row"><div><span class="eyebrow">Cuatro destinos, muchas formas de vivir</span><h2>El sur tiene tu lugar.</h2></div>${link("destinos", "Descubre la Costa del Sol", "text-link")}</div>${destinationsBlock()}</div></section><section class="section"><div class="wrap">${experienceBlock()}</div></section>${closing()}`;
}
function getFiltered() {
  return properties.filter(
    (p) =>
      (!filters.mode || p.mode === filters.mode) &&
      (!filters.zone || p.zone === filters.zone) &&
      (!filters.beds || p.beds >= Number(filters.beds)) &&
      filters.features.every((f) => p.features.includes(f)) &&
      (!filters.fav || favorites.has(p.id)),
  );
}
function catalog(params, fav = false) {
  filters = {
    mode: params.get("modalidad") || "",
    zone: params.get("zona") || "",
    beds: params.get("dormitorios") || "",
    features: params
      .getAll("caracteristica")
      .filter((f) => featureNames.includes(f)),
    fav,
  };
  let title = fav
    ? "Los lugares que imaginas tuyos."
    : filters.mode === "estancia"
      ? "Estancias para vivirlas."
      : filters.mode === "compra"
        ? "Tu próxima forma de vivir."
        : "Propiedades extraordinarias.";
  return `<section class="page-head"><div class="wrap"><div class="crumb"><a href="#/">ALMARE</a><span>/</span><span>${fav ? "Mis favoritos" : "La colección"}</span></div><span class="eyebrow">${fav ? "Una selección muy personal" : filters.mode === "estancia" ? "Estancias exclusivas" : "Marbella & la Costa del Sol"}</span><h1>${title}</h1><p>${fav ? "Guarda las propiedades que conectan contigo y vuelve a ellas cuando quieras. Tu selección se conserva en este navegador." : "Arquitectura, intimidad y una relación especial con el paisaje. Explora la colección y encuentra el espacio que encaja con tu manera de vivir."}</p></div></section><section class="catalog-body"><div class="wrap"><div class="catalog-filters"><div class="filter-top"><div><label for="filter-mode">Modalidad</label><select id="filter-mode"><option value="">Compra y estancias</option><option value="compra">Comprar</option><option value="estancia">Estancias</option></select></div><div><label for="filter-zone">Zona</label><select id="filter-zone"><option value="">Todas las zonas</option>${zones.map((z) => `<option>${z}</option>`).join("")}</select></div><div><label for="filter-beds">Dormitorios</label><select id="filter-beds"><option value="">Cualquiera</option><option value="4">4 o más</option><option value="5">5 o más</option><option value="6">6 o más</option></select></div><button class="text-link" data-clear>Limpiar filtros</button></div><div class="filter-chips" role="group" aria-label="Características">${featureNames.map((f) => `<button class="chip ${filters.features.includes(f) ? "selected" : ""}" data-feature="${f}" aria-pressed="${filters.features.includes(f)}">${f}</button>`).join("")}</div></div><div class="results-bar"><span id="result-count" role="status" aria-live="polite"></span>${!fav ? '<button id="only-favorites" aria-pressed="false">Mostrar mis favoritos</button>' : ""}</div><div id="results" class="collection"></div></div></section>${closing()}`;
}
function renderResults() {
  const rows = getFiltered();
  $("#result-count").textContent =
    `${rows.length} ${rows.length === 1 ? "propiedad" : "propiedades"}${filters.fav ? " en tu selección" : ""}`;
  $("#results").className = rows.length ? "collection" : "";
  $("#results").innerHTML = rows.length
    ? rows.map(card).join("")
    : `<div class="empty"><span class="eyebrow">Tu búsqueda, a tu manera</span><h2>${filters.fav && !favorites.size ? "Tu selección empieza aquí." : "Tu lugar puede estar un poco más allá."}</h2><p>${filters.fav && !favorites.size ? "Pulsa el corazón de una propiedad para guardarla y encontrarla aquí cuando quieras." : "No hay propiedades que reúnan todos estos criterios. Amplía la búsqueda o cuéntanos qué estás buscando."}</p><div class="actions" style="justify-content:center">${filters.fav && !favorites.size ? link("coleccion", "Explora la colección") : '<button class="btn outline" data-clear>Limpiar filtros</button>'}${contactLink()}</div></div>`;
  bindFavorites();
  document
    .querySelectorAll("[data-clear]")
    .forEach((b) => (b.onclick = clearFilters));
}
function clearFilters() {
  filters = {
    mode: "",
    zone: "",
    beds: "",
    features: [],
    fav: location.hash.startsWith("#/favoritos"),
  };
  $("#filter-mode").value = "";
  $("#filter-zone").value = "";
  $("#filter-beds").value = "";
  document.querySelectorAll("[data-feature]").forEach((b) => {
    b.classList.remove("selected");
    b.setAttribute("aria-pressed", "false");
  });
  const b = $("#only-favorites");
  if (b) {
    b.textContent = "Mostrar mis favoritos";
    b.setAttribute("aria-pressed", "false");
  }
  syncFilters();
  renderResults();
}
function syncFilters() {
  const p = new URLSearchParams();
  if (filters.mode) p.set("modalidad", filters.mode);
  if (filters.zone) p.set("zona", filters.zone);
  if (filters.beds) p.set("dormitorios", filters.beds);
  filters.features.forEach((f) => p.append("caracteristica", f));
  history.replaceState(
    null,
    "",
    "#/" +
      (location.hash.startsWith("#/favoritos") ? "favoritos" : "coleccion") +
      (p.size ? "?" + p : ""),
  );
}
function bindCatalog() {
  for (const [id, key] of [
    ["mode", "mode"],
    ["zone", "zone"],
    ["beds", "beds"],
  ]) {
    const e = $("#filter-" + id);
    e.value = filters[key];
    e.onchange = () => {
      filters[key] = e.value;
      syncFilters();
      renderResults();
    };
  }
  document.querySelectorAll("[data-feature]").forEach(
    (b) =>
      (b.onclick = () => {
        const f = b.dataset.feature;
        filters.features = filters.features.includes(f)
          ? filters.features.filter((v) => v !== f)
          : [...filters.features, f];
        b.classList.toggle("selected", filters.features.includes(f));
        b.setAttribute("aria-pressed", filters.features.includes(f));
        syncFilters();
        renderResults();
      }),
  );
  const f = $("#only-favorites");
  if (f)
    f.onclick = () => {
      filters.fav = !filters.fav;
      f.textContent = filters.fav
        ? "Mostrar toda la colección"
        : "Mostrar mis favoritos";
      f.setAttribute("aria-pressed", filters.fav);
      renderResults();
    };
  renderResults();
}
function bindFavorites() {
  document.querySelectorAll("[data-fav]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.fav;
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        try {
          localStorage.setItem(
            "almare-favorites",
            JSON.stringify([...favorites]),
          );
        } catch {
          toast("Tu selección se conserva durante esta visita.");
        }
        document.querySelectorAll(`[data-fav="${id}"]`).forEach((el) => {
          el.classList.toggle("saved", favorites.has(id));
          el.setAttribute("aria-pressed", favorites.has(id));
          el.setAttribute(
            "aria-label",
            `${favorites.has(id) ? "Quitar de" : "Añadir a"} favoritos: ${properties.find((p) => p.id === id).name}`,
          );
        });
        $(".fav-nav span").textContent = favorites.size || "";
        if ($("#results") && filters.fav) renderResults();
        toast(
          favorites.has(id)
            ? "Propiedad guardada en tu selección."
            : "Propiedad retirada de tu selección.",
        );
      }),
  );
}
function propertyPage(p) {
  const a = galleries[p.id] || [p.cover];
  const pick = [p.cover, ...a.filter((f) => f !== p.cover)];
  return `<section class="page-head"><div class="wrap"><div class="crumb"><a href="#/">ALMARE</a><span>/</span>${link("coleccion", "La colección", "", { modalidad: p.mode })}<span>/</span><span>${p.name}</span></div><div class="property-heading"><div><span class="eyebrow">${p.zone} · ${p.area} · ${p.mode === "compra" ? "Colección compra" : "Estancias exclusivas"}</span><h1>${p.name}</h1></div>${heart(p, "icon-btn")}</div></div></section><div class="wrap"><div class="detail-gallery">${pick
    .slice(0, 3)
    .map(
      (f, i) =>
        `<button data-gallery="${p.id}" data-file="${f}" aria-label="Ampliar fotografía ${i + 1} de ${p.name}"><img src="assets/images/${f}" alt="${p.name}, vista arquitectónica ${i + 1}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} width="1200" height="800">${i === 2 ? '<span class="gallery-label">Ver toda la galería</span>' : ""}</button>`,
    )
    .join(
      "",
    )}</div><p class="image-note">Fotografías de referencia arquitectónica. La selección y las características se concretan en tu consulta.</p><div class="detail-layout"><div class="detail-main">${specs(p)}<section class="detail-block"><span class="eyebrow">Un lugar con carácter propio</span><h2>${p.short}</h2><p>${p.intro}</p><p style="margin-top:20px">${p.story}</p></section><section class="detail-block"><h2>Espacios para vivirlos.</h2><ul>${p.layout.map((t) => `<li>${t}</li>`).join("")}</ul></section><section class="detail-block"><h2>Los detalles que importan.</h2><ul>${[...p.features, "Climatización", "Conexión a internet", "Zonas de descanso", "Espacios para compartir"].map((t) => `<li>${t}</li>`).join("")}</ul></section><section class="detail-block"><h2>Una forma de vivir el sur.</h2><p>${p.living}</p></section></div><aside class="contact-panel"><span class="eyebrow">Tu conversación con ALMARE</span><h3>${p.mode === "compra" ? "Imagina tu próxima residencia." : "Días que merecen otro escenario."}</h3><p>${p.mode === "compra" ? "Explora esta selección con atención personal y solicita una visita privada." : "Comparte tus fechas y el número de huéspedes para preparar una consulta a tu medida."}</p><form id="property-inquiry" data-property="${p.id}">${p.mode === "estancia" ? `<div class="field"><label for="panel-arrival">Llegada preferida</label><input id="panel-arrival" type="date" name="llegada" min="${today()}" required></div><div class="field"><label for="panel-departure">Salida preferida</label><input id="panel-departure" type="date" name="salida" min="${today()}" required></div><div class="field"><label for="panel-guests">Huéspedes</label><select id="panel-guests" name="huespedes">${Array.from({ length: p.guests }, (_, i) => `<option value="${i + 1}" ${i === 1 ? "selected" : ""}>${i + 1} ${i ? "huéspedes" : "huésped"}</option>`).join("")}</select></div>` : ""}<button type="submit" class="btn">${p.mode === "compra" ? "Solicita una visita privada" : "Consulta disponibilidad"}</button></form><small>${p.mode === "compra" ? "La visita se organiza tras concretar tu búsqueda con un asesor." : "Las fechas son una preferencia. Esta consulta no confirma disponibilidad ni reserva la estancia."}</small><div style="margin-top:16px">${contactLink("Habla con tu asesor", "text-link", { propiedad: p.id })}</div></aside></div><section class="detail-related"><div class="intro-row"><div><span class="eyebrow">Continúa descubriendo</span><h2>Otros lugares para imaginarte.</h2></div></div><div class="collection">${properties
    .filter((x) => x.id !== p.id)
    .sort((a, b) => (b.mode === p.mode) - (a.mode === p.mode))
    .slice(0, 3)
    .map(card)
    .join(
      "",
    )}</div></section></div><div class="mobile-property-cta"><span>${p.name}</span>${contactLink(p.mode === "compra" ? "Solicita una visita" : "Consulta disponibilidad", "btn", { propiedad: p.id })}</div>${closing()}`;
}
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function dateConstraints(arr, dep) {
  if (!arr || !dep) return;
  function update() {
    if (arr.value) {
      const d = new Date(arr.value + "T12:00:00");
      d.setDate(d.getDate() + 1);
      dep.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    dep.setCustomValidity(
      dep.value && arr.value && dep.value <= arr.value
        ? "La salida debe ser posterior a la llegada."
        : "",
    );
  }
  arr.addEventListener("change", update);
  dep.addEventListener("change", update);
  update();
}
function contactPage(params) {
  const p = properties.find((p) => p.id === params.get("propiedad"));
  contactDraft = {
    nombre: "",
    correo: "",
    telefono: "",
    interes: p?.mode || params.get("interes") || "compra",
    zona: p?.zone || params.get("zona") || "",
    mensaje: p ? `Me gustaría recibir asesoramiento sobre ${p.name}.` : "",
    llegada: params.get("llegada") || "",
    salida: params.get("salida") || "",
    huespedes: params.get("huespedes") || "2",
    property: p?.id || "",
  };
  return `<section class="page-head"><div class="wrap"><div class="crumb"><a href="#/">ALMARE</a><span>/</span><span>Contacto</span></div><span class="eyebrow">Habla con tu asesor</span><h1>Todo empieza<br>por escucharte.</h1><p>Una propiedad especial merece una búsqueda personal. Cuéntanos qué tienes en mente.</p></div></section><div class="wrap contact-layout"><div class="contact-info"><h2>Tu forma de vivir.<br>Nuestro punto de partida.</h2><p>Comparte lo que buscas, los lugares que te inspiran y esos detalles que hacen que una casa se sienta tuya.</p><p class="note">Puedes preparar y revisar tu consulta aquí. No se envía automáticamente ni se confirma una visita o una estancia. Al terminar podrás copiar el texto para compartirlo por el canal que elijas.</p></div><div id="contact-workspace">${formHTML()}</div></div>`;
}
function formHTML() {
  const d = contactDraft;
  const p = properties.find((p) => p.id === d.property);
  return `${p ? `<div class="contact-context">Tu consulta sobre <strong>${p.name}</strong> · ${p.zone}<br>${link("propiedad/" + p.id, "Volver a la propiedad", "text-link")}</div>` : ""}<form id="contact-form"><div class="form-grid"><div class="field"><label for="name">Nombre *</label><input id="name" name="nombre" autocomplete="name" required maxlength="100" value="${esc(d.nombre)}"></div><div class="field"><label for="email">Correo electrónico *</label><input id="email" name="correo" type="email" autocomplete="email" required maxlength="180" value="${esc(d.correo)}"></div><div class="field"><label for="phone">Teléfono <span>(opcional)</span></label><input id="phone" name="telefono" type="tel" autocomplete="tel" maxlength="35" value="${esc(d.telefono)}"></div><div class="field"><label for="interest">Me interesa *</label><select id="interest" name="interes"><option value="compra" ${d.interes === "compra" ? "selected" : ""}>Comprar una residencia</option><option value="estancia" ${d.interes === "estancia" ? "selected" : ""}>Una estancia exclusiva</option></select></div><div class="field span-two"><label for="preferred-zone">Zona preferida *</label><select id="preferred-zone" name="zona" required><option value="">Selecciona una zona</option>${[...zones, "Sin preferencia"].map((z) => `<option ${d.zona === z ? "selected" : ""}>${z}</option>`).join("")}</select></div><div class="span-two" id="stay-fields" ${d.interes === "estancia" ? "" : "hidden"}><div class="form-grid"><div class="field"><label for="arrival">Llegada preferida *</label><input id="arrival" name="llegada" type="date" min="${today()}" value="${esc(d.llegada)}" ${d.interes === "estancia" ? "required" : ""}></div><div class="field"><label for="departure">Salida preferida *</label><input id="departure" name="salida" type="date" min="${today()}" value="${esc(d.salida)}" ${d.interes === "estancia" ? "required" : ""}></div><div class="field span-two"><label for="guests">Número de huéspedes *</label><input id="guests" name="huespedes" type="number" min="1" max="${p?.guests || 20}" value="${esc(d.huespedes)}" ${d.interes === "estancia" ? "required" : ""}><small>Las fechas no confirman disponibilidad ni bloquean ningún calendario.</small></div></div></div><div class="field span-two"><label for="message">Cuéntanos qué estás buscando *</label><textarea id="message" name="mensaje" minlength="15" maxlength="3000" required placeholder="Tu estilo de vida, tus prioridades y lo que no puede faltar…">${esc(d.mensaje)}</textarea><small>Comparte al menos 15 caracteres para dar contexto a tu consulta.</small></div></div><p class="form-note">Tus datos permanecen en esta página mientras preparas la consulta. ${link("privacidad", "Cómo funciona la privacidad", "text-link")}</p><button class="btn" type="submit">Preparar y revisar mi consulta</button></form>`;
}
function readDraft() {
  const f = $("#contact-form");
  if (!f) return;
  const data = Object.fromEntries(new FormData(f));
  contactDraft = { ...contactDraft, ...data };
}
function bindForm() {
  const f = $("#contact-form");
  if (!f) return;
  dateConstraints($("#arrival"), $("#departure"));
  $("#interest").onchange = () => {
    readDraft();
    const on = $("#interest").value === "estancia";
    $("#stay-fields").hidden = !on;
    ["arrival", "departure", "guests"].forEach((id) => {
      $("#" + id).required = on;
      $("#" + id).disabled = !on;
    });
    $("#departure").setCustomValidity("");
    if (on) dateConstraints($("#arrival"), $("#departure"));
  };
  if ($("#interest").value !== "estancia")
    ["arrival", "departure", "guests"].forEach(
      (id) => ($("#" + id).disabled = true),
    );
  f.onsubmit = (e) => {
    e.preventDefault();
    readDraft();
    if (!contactDraft.nombre.trim()) {
      $("#name").setCustomValidity("Escribe tu nombre.");
      $("#name").reportValidity();
      $("#name").oninput = () => $("#name").setCustomValidity("");
      return;
    }
    if (contactDraft.mensaje.trim().length < 15) {
      $("#message").setCustomValidity(
        "Cuéntanos un poco más: escribe al menos 15 caracteres.",
      );
      $("#message").reportValidity();
      $("#message").oninput = () => $("#message").setCustomValidity("");
      return;
    }
    review();
  };
}
function summaryText() {
  const d = contactDraft,
    p = properties.find((p) => p.id === d.property);
  return `Consulta personal · ALMARE Private Estates\n\n${p ? "Propiedad: " + p.name + "\n" : ""}Nombre: ${d.nombre}\nCorreo electrónico: ${d.correo}\n${d.telefono ? "Teléfono: " + d.telefono + "\n" : ""}Interés: ${d.interes === "compra" ? "Compra" : "Estancia"}\nZona preferida: ${d.zona}\n${d.interes === "estancia" ? "Llegada preferida: " + d.llegada + "\nSalida preferida: " + d.salida + "\nHuéspedes: " + d.huespedes + "\n" : ""}\n${d.mensaje}\n\nConsulta pendiente de envío. Las fechas son preferencias y no confirman disponibilidad, visita ni reserva.`;
}
function review() {
  const d = contactDraft,
    p = properties.find((p) => p.id === d.property);
  const entries = [
    ...(p ? [["Propiedad", p.name]] : []),
    ["Nombre", d.nombre],
    ["Correo", d.correo],
    ...(d.telefono ? [["Teléfono", d.telefono]] : []),
    ["Interés", d.interes === "compra" ? "Compra" : "Estancia"],
    ["Zona", d.zona],
    ...(d.interes === "estancia"
      ? [
          ["Llegada", d.llegada],
          ["Salida", d.salida],
          ["Huéspedes", d.huespedes],
        ]
      : []),
    ["Mensaje", d.mensaje],
  ];
  $("#contact-workspace").innerHTML =
    `<div class="review"><span class="eyebrow">Revisa tu consulta</span><h2>Tu búsqueda, en tus palabras.</h2><p>Comprueba los detalles antes de copiar tu consulta.</p><dl>${entries.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><div class="notice"><strong>Consulta preparada, pendiente de envío.</strong><br>No se ha enviado ni recibido ningún mensaje. No se ha confirmado disponibilidad, visita o reserva.</div><div class="actions"><button class="btn" id="copy-inquiry">Copiar consulta</button><button class="btn outline" id="edit-inquiry">Editar detalles</button></div><p id="copy-status" role="status"></p></div>`;
  $("#edit-inquiry").onclick = () => {
    $("#contact-workspace").innerHTML = formHTML();
    bindForm();
  };
  $("#copy-inquiry").onclick = async () => {
    try {
      await navigator.clipboard.writeText(summaryText());
      $("#copy-status").textContent =
        "Consulta copiada. Ya puedes compartirla por el canal que elijas.";
      toast("Consulta copiada. Todavía no se ha enviado.");
    } catch {
      $("#copy-status").innerHTML =
        '<label for="copy-text">Selecciona y copia tu consulta:</label><textarea id="copy-text" style="width:100%;min-height:220px;margin-top:15px"></textarea>';
      $("#copy-text").value = summaryText();
      $("#copy-text").select();
    }
  };
  $("#contact-workspace").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
}
function openGallery(id, file) {
  currentGallery = properties.find((p) => p.id === id);
  const arr = galleries[id] || [currentGallery.cover];
  galleryIndex = Math.max(0, arr.indexOf(file));
  drawGallery();
  $("#gallery").showModal();
  document.body.style.overflow = "hidden";
}
function drawGallery() {
  const arr = galleries[currentGallery.id] || [currentGallery.cover];
  $("#gallery").innerHTML =
    `<div class="viewer-top"><span>${currentGallery.name} · ${currentGallery.zone}</span><span>Fotografías de referencia</span><button class="viewer-close" aria-label="Cerrar galería">×</button></div><img class="viewer-img" src="assets/images/${arr[galleryIndex]}" alt="${currentGallery.name}, fotografía de referencia ${galleryIndex + 1} de ${arr.length}"><div class="viewer-bottom"><button id="prev-image" ${galleryIndex === 0 ? "disabled" : ""}>Anterior</button><span aria-live="polite">${galleryIndex + 1} / ${arr.length}</span><button id="next-image" ${galleryIndex === arr.length - 1 ? "disabled" : ""}>Siguiente</button></div>`;
  $(".viewer-close").onclick = () => $("#gallery").close();
  $("#prev-image").onclick = () => {
    galleryIndex--;
    drawGallery();
    $("#prev-image").focus();
  };
  $("#next-image").onclick = () => {
    galleryIndex++;
    drawGallery();
    $("#next-image").focus();
  };
}
$("#gallery").addEventListener(
  "close",
  () => (document.body.style.overflow = ""),
);
$("#gallery").addEventListener("keydown", (e) => {
  const a = galleries[currentGallery.id];
  if (e.key === "ArrowRight" && galleryIndex < a.length - 1) {
    e.preventDefault();
    galleryIndex++;
    drawGallery();
  }
  if (e.key === "ArrowLeft" && galleryIndex > 0) {
    e.preventDefault();
    galleryIndex--;
    drawGallery();
  }
});
function destinationsPage() {
  return `<section class="page-head"><div class="wrap"><div class="crumb"><a href="#/">ALMARE</a><span>/</span><span>Destinos</span></div><span class="eyebrow">La Costa del Sol, a tu manera</span><h1>Un mismo Mediterráneo.<br>Tu propio lugar.</h1><p>La energía de Marbella, el paisaje de Benahavís, el carácter de Estepona o la luz de Mijas. Descubre qué forma de vivir el sur conecta contigo.</p></div></section><section class="section destinations" style="padding-top:55px"><div class="wrap">${destinationsBlock()}</div></section><section class="section"><div class="wrap intro-row"><div><span class="eyebrow">La elección es personal</span><h2>El destino también<br>forma parte de tu hogar.</h2><p>Habla con nosotros sobre tu día a día, tus preferencias y el entorno que buscas. Empezaremos por ahí.</p></div>${contactLink("Cuéntanos qué estás buscando")}</div></section>${closing()}`;
}
function experiencePage() {
  return `<div style="height:100px"></div><section class="editorial-hero"><img src="assets/images/mirador-1.webp" alt="Arquitectura luminosa con grandes ventanales y vistas al jardín" fetchpriority="high"><div class="wrap"><span class="eyebrow light">La experiencia ALMARE</span><h1>Una elección importante.<br>Una atención personal.</h1><p>Creemos en las conversaciones que aclaran, en la selección que tiene sentido y en el cuidado de los pequeños detalles.</p></div></section><section class="section"><div class="wrap">${experienceBlock()}</div></section><section class="section destinations"><div class="wrap intro-row"><div><span class="eyebrow">Discreción y claridad</span><h2>Espacio para decidir.<br>Tiempo para acertar.</h2></div><p>No hay dos búsquedas iguales. Te ayudamos a explorar posibilidades, expresar tus prioridades y concretar los siguientes pasos con una atención cercana y respetuosa.</p></div></section>${closing()}`;
}
function privacy() {
  return `<section class="page-head"><div class="wrap"><span class="eyebrow">Privacidad y consultas</span><h1>Tu información,<br>bajo tu control.</h1></div></section><div class="wrap text-page"><p>Esta página explica el funcionamiento actual de las funciones de ALMARE.</p><h2>Tu consulta personal</h2><p>Los datos del formulario se utilizan en tu navegador para preparar y revisar el texto de tu consulta. El formulario no está conectado a un servicio de envío y no transmite la consulta a un asesor. Al copiar el texto, decides dónde y con quién compartirlo.</p><p>Los datos del formulario no se guardan en el almacenamiento persistente de esta web. Al recargar o abandonar la página, el contenido de la consulta puede perderse.</p><h2>Tu selección de propiedades</h2><p>Los favoritos se guardan en el almacenamiento local de este navegador cuando está disponible. Puedes retirarlos pulsando de nuevo el corazón de cada propiedad. Esta selección no se sincroniza entre dispositivos.</p><h2>Fotografía y características</h2><p>Las fotografías son referencias de arquitectura y estilo de vida; no acreditan una dirección concreta, una propiedad verificada o un encargo comercial. La selección, las características, las visitas y las condiciones de una estancia deben concretarse mediante asesoramiento.</p><h2>Fechas de estancia</h2><p>Las fechas y el número de huéspedes expresan tus preferencias. Introducirlos no confirma disponibilidad, formaliza una reserva ni bloquea un calendario.</p><div class="actions" style="margin-top:35px">${contactLink()}${link("coleccion", "Explora la colección", "btn outline")}</div></div>`;
}
async function render() {
  if (!Object.keys(galleries).length) {
    try {
      galleries = await (await fetch("assets/data/galleries.json")).json();
      for (const id of ["alma", "oliva"])
        galleries[id] = galleries[id].slice(0, 5);
    } catch {
      properties.forEach((p) => (galleries[p.id] = [p.cover]));
    }
  }
  document.body.style.overflow = "";
  if ($("#gallery").open) $("#gallery").close();
  const hash = (location.hash || "#/").slice(2);
  const [routeRaw, query = ""] = hash.split("?");
  const route = routeRaw || "";
  const params = new URLSearchParams(query);
  document.body.classList.remove("has-property");
  let title = "ALMARE · Private Estates";
  let content;
  if (route === "") content = home();
  else if (route === "coleccion" || route === "favoritos") {
    content = catalog(params, route === "favoritos");
    title =
      (route === "favoritos" ? "Mis favoritos" : "La colección") + " · ALMARE";
  } else if (route.startsWith("propiedad/")) {
    const p = properties.find((p) => p.id === route.split("/")[1]);
    if (p) {
      content = propertyPage(p);
      document.body.classList.add("has-property");
      title = p.name + " · ALMARE";
    } else content = notFound();
  } else if (route === "contacto") {
    content = contactPage(params);
    title = "Una conversación personal · ALMARE";
  } else if (route === "destinos") {
    content = destinationsPage();
    title = "Nuestros destinos · ALMARE";
  } else if (route === "experiencia") {
    content = experiencePage();
    title = "La experiencia ALMARE";
  } else if (route === "privacidad") {
    content = privacy();
    title = "Privacidad y consultas · ALMARE";
  } else content = notFound();
  $("#main").innerHTML = content;
  document.title = title;
  header();
  footer();
  window.scrollTo({ top: 0, behavior: "instant" });
  bindFavorites();
  if ($("#hero-search")) {
    heroMode = "compra";
    document.querySelectorAll("[data-hero-mode]").forEach(
      (b) =>
        (b.onclick = () => {
          heroMode = b.dataset.heroMode;
          document.querySelectorAll("[data-hero-mode]").forEach((el) => {
            el.classList.toggle("active", el === b);
            el.setAttribute("aria-pressed", el === b);
          });
        }),
    );
    $("#hero-search").onsubmit = (e) => {
      e.preventDefault();
      location.hash = url("coleccion", {
        modalidad: heroMode,
        zona: $("#hero-zone").value,
        dormitorios: $("#hero-beds").value,
      });
    };
  }
  if ($("#results")) bindCatalog();
  if ($("#contact-form")) bindForm();
  if ($("#property-inquiry")) {
    dateConstraints($("#panel-arrival"), $("#panel-departure"));
    $("#property-inquiry").onsubmit = (e) => {
      e.preventDefault();
      const p = {
        propiedad: $("#property-inquiry").dataset.property,
        ...Object.fromEntries(new FormData(e.target)),
      };
      location.hash = url("contacto", p);
    };
  }
  document
    .querySelectorAll("[data-gallery]")
    .forEach(
      (b) => (b.onclick = () => openGallery(b.dataset.gallery, b.dataset.file)),
    );
  $("#main").focus({ preventScroll: true });
}
function notFound() {
  return `<section class="page-head"><div class="wrap"><span class="eyebrow">ALMARE</span><h1>Volvamos a encontrar tu lugar.</h1><p>Esta página no forma parte de la colección actual.</p><div style="margin-top:30px">${link("coleccion", "Explora la colección")}</div></div></section>`;
}
$(".skip").addEventListener("click", (e) => {
  e.preventDefault();
  $("#main").focus();
  $("#main").scrollIntoView();
});
window.addEventListener("hashchange", render);
window.addEventListener(
  "scroll",
  () => {
    if ($(".mobile-menu.open")) return;
    $("#header").classList.toggle(
      "over",
      (!location.hash || location.hash === "#/") && scrollY < 60,
    );
  },
  { passive: true },
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#mobile-menu.open")) $(".menu-toggle").click();
});
render();
