const language = document.querySelector(".locale select");
const locale = new URL(location.href).searchParams.get("lang") || navigator.language;
function setLanguage(value) {
  const ko = value.toLowerCase().startsWith("ko");
  language.value = document.documentElement.lang = ko ? "ko" : "en";
  document.title = ko ? "케로스튜디오 | Kero Studio" : "Kero Studio | Games & apps";
}
setLanguage(locale);
language.onchange = () => {
  setLanguage(language.value);
  const url = new URL(location.href);
  url.searchParams.set("lang", language.value);
  history.replaceState(null, "", url);
};

const menu = document.querySelector("#links");
const toggle = document.querySelector("#toggle");
function openMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => openMenu(!menu.classList.contains("open"));
document.addEventListener("click", e => {
  if (!toggle.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    openMenu(false);
    toggle.focus();
  }
});

const cards = document.querySelectorAll("article");
const filters = document.querySelectorAll("[data-filter]");
for (const filter of filters) {
  filter.onclick = () => {
    for (const button of filters) button.setAttribute("aria-pressed", String(button === filter));
    for (const card of cards) {
      card.hidden = filter.dataset.filter !== "all" && card.dataset.kind !== filter.dataset.filter;
    }
  };
}

const modal = document.querySelector("dialog");
const gallery = document.querySelector(".screens");
const visit = document.querySelector("#visit");
function showDetails(card, link) {
  const id = card.id;
  const ko = language.value === "ko";
  const isTong = id === "reverence";
  const title = link.innerText;
  document.querySelector("#detail-title").textContent = title;
  document.querySelector("#description").replaceChildren(card.querySelector("template").content.cloneNode(true));
  const suffix = ko || id === "idiom" ? "-" : "-en-";
  const shots = isTong ? ["01", "03", "04"].map(n => "reverence/images/" + n + ".webp")
    : [1, 2, 3].map(n => "assets/studio/" + id + suffix + n + ".webp");
  gallery.replaceChildren(...shots.map((src, index) => {
    const anchor = document.createElement("a");
    anchor.href = src;
    anchor.target = "_blank";
    anchor.rel = "noopener";
    const image = new Image();
    image.alt = title + (ko ? " 화면 크게 보기 " : " — view screenshot ") + (index + 1);
    image.src = src;
    anchor.append(image);
    return anchor;
  }));
  visit.href = isTong ? link.href + "?lang=" + language.value : link.href;
  visit.querySelector("span").textContent = isTong
    ? (ko ? "통통 홈페이지" : "Visit TongTong")
    : (ko ? "Google Play에서 보기" : "View on Google Play");
  for (const type of ["privacy", "terms"]) {
    document.getElementById(type).href = id + "/" + type + "/" + language.value + "/";
  }
  modal.showModal();
  modal.scrollTop = gallery.scrollLeft = 0;
}
for (const card of cards) {
  const link = card.querySelector("h3 a");
  link.setAttribute("aria-haspopup", "dialog");
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showDetails(card, link);
  };
}
modal.querySelector(".close").onclick = () => modal.close();
modal.onclick = event => { if (event.target === modal) modal.close(); };
