const q = (s) => document.querySelector(s);
let en = false;
try {
  en = localStorage.getItem("vl-language") === "en";
} catch {}
const tr = (a, b) => (en ? b : a);
const arrow =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
const play =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l14-8z"/></svg>';
const sites = [
  [
    "vector",
    "Vector One",
    "vector-one",
    "Интерактивная 3D-витрина",
    "Interactive 3D showcase",
    "Покупатель может разобрать компьютер в 3D и увидеть, где находится каждая деталь.",
    "Shoppers can take a PC apart in 3D and see where each component fits.",
  ],
  [
    "grant",
    "Grant Jewellery",
    "grant-jewellery",
    "Ювелирный магазин",
    "Jewellery store",
    "Покупатель может сравнить украшения в избранном, рассмотреть детали и выбрать размер до заказа.",
    "Shoppers can save pieces to compare, inspect details and choose a size before ordering.",
  ],
  [
    "lookscout",
    "Lookscout",
    "lookscout-agency",
    "Сайт агентства",
    "Agency website",
    "Клиент может сравнить тарифы агентства и оценить похожие работы до первого разговора с командой.",
    "Clients can compare agency plans and review similar projects before the first call.",
  ],
  [
    "borovaya",
    "Borovaya",
    "borovaya-storefront",
    "Доставка воды",
    "Water delivery",
    "Покупатель выбирает воду по объёму и видит, хватает ли суммы заказа для доставки.",
    "Customers can filter water by bottle size and see whether their order meets the delivery minimum.",
  ],
  [
    "luxor",
    "Luxor",
    "luxor-store",
    "Магазин одежды",
    "Fashion store",
    "В магазине одежды выбранный размер виден в корзине, поэтому заказ легко проверить перед оплатой.",
    "The clothing store shows sizes in the cart so shoppers can check their choices before checkout.",
  ],
  [
    "hurghada",
    "Hurghada",
    "hurghada",
    "Городской гид",
    "City guide",
    "Турист может собрать маршрут из сохранённых мест и выбрать экскурсию в одном городском гиде.",
    "Travelers can plan a day around saved places and choose a tour in the same city guide.",
  ],
];
const dialog = q("dialog"),
  video = q("video");
function preview(item, large = false) {
  const [key, title] = item;
  return (
    '<a class="preview" data-key="' +
    key +
    '" href="' +
    key +
    '.mp4" aria-label="' +
    tr("Смотреть видео", "Play video") +
    " · " +
    title +
    '"><img ' +
    (large ? 'fetchpriority="high"' : 'loading="lazy"') +
    ' alt="' +
    title +
    '" src="' +
    (key === "hurghada" ? "hurghada-cover" : key) +
    '.webp"><span>' +
    play +
    "</span></a>"
  );
}
function render() {
  document.documentElement.lang = en ? "en" : "ru";
  document.title = tr(
    "Владислав Лезихин · Веб-разработка",
    "Vladislav Lezikhin · Web development",
  );
  q("#lang").innerHTML = en ? "<span>RU</span> / EN" : "RU / <span>EN</span>";
  q("#lang").ariaLabel = tr("Switch to English", "Переключить на русский");
  q(".back span").textContent = tr("Назад к портфолио", "Back to portfolio");
  q("#return").textContent = "← " + q(".back span").textContent;
  q("#close").ariaLabel = tr("Закрыть видео", "Close video");
  q("#intro").innerHTML =
    "<small><b></b>Frontend Developer</small><h1>" +
    tr("Сайты для<br>бизнеса", "Websites for<br>business") +
    "</h1><p>" +
    tr(
      "Интернет-магазины, сайт агентства и интерактивная 3D-витрина. Посмотрите короткие видео или откройте проекты в браузере.",
      "Storefronts, an agency site and an interactive 3D showcase. Watch the videos or explore the demos in your browser.",
    ) +
    '</p><a class="btn" href="#projects">' +
    tr("Смотреть проекты", "View projects") +
    " ↓</a>";
  q("#featured").innerHTML =
    preview(sites[5], true) +
    '<div><strong>Hurghada</strong><a href="hurghada.mp4" data-key="hurghada">' +
    tr("Смотреть видео", "Watch video") +
    play +
    "</a></div>";
  q(".heading h2").textContent = tr("Веб-проекты", "Web projects");
  q(".grid").innerHTML = sites
    .map(
      (item) =>
        "<article>" +
        preview(item) +
        '<div class="info"><small>' +
        item[en ? 4 : 3] +
        "</small><h3>" +
        item[1] +
        "</h3><p>" +
        item[en ? 6 : 5] +
        '</p><div class="links"><a href="https://lezikhin04-creator.github.io/' +
        item[2] +
        '/" target="_blank" rel="noopener">' +
        tr("Открыть демо", "Live demo") +
        arrow +
        '</a><a href="https://github.com/lezikhin04-creator/' +
        item[2] +
        '" target="_blank" rel="noopener">GitHub' +
        arrow +
        "</a></div></div></article>",
    )
    .join("");
}
q("#lang").onclick = () => {
  en = !en;
  try {
    localStorage.setItem("vl-language", en ? "en" : "ru");
  } catch {}
  render();
};
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-key]");
  if (
    !a ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    !dialog.showModal
  )
    return;
  e.preventDefault();
  q("#player-title").textContent = sites.find((s) => s[0] === a.dataset.key)[1];
  video.src = a.href;
  dialog.showModal();
  video.play().catch(() => {});
});
q("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onclose = () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
};
render();
