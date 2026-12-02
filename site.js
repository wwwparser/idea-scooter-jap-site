"use strict";

const commons = "https://commons.wikimedia.org/wiki/File:";
const cc = "https://creativecommons.org/licenses/";
const photos = [
  {file: "af55-kita", title: "Чёрно-белый Crea Scoopy", place: "Кита, Нагоя · Япония", source: "Kita_20210630-01.jpg", author: "円周率３パーセント", license: "CC BY-SA 4.0", terms: "by-sa/4.0/"},
  {file: "af55-meito", title: "Красно-белый Crea Scoopy", place: "Мэйто, Нагоя · Япония", source: "Meito_20210428-23.jpg", author: "円周率３パーセント", license: "CC BY-SA 4.0", terms: "by-sa/4.0/"},
  {file: "af55-moriyama", title: "Голубой Crea Scoopy", place: "Морияма, Нагоя · Япония", source: "Moriyama_20210615-09.jpg", author: "円周率３パーセント", license: "CC BY-SA 4.0", terms: "by-sa/4.0/"},
  {file: "metropolitan-red", title: "Honda Metropolitan CHF50", place: "Американская версия", source: "Honda_Metropolitan_CHF50.jpg", author: "Steve Spinks", license: "CC BY-SA 2.0", terms: "by-sa/2.0/"},
  {file: "metropolitan-kiwi", title: "Honda Metropolitan Kiwi", place: "Лос-Анджелес · США", source: "2005_Honda_Metropolitan_Kiwi.jpg", author: "Detroit.bus", license: "CC BY-SA 2.5", terms: "by-sa/2.5/"},
  {file: "jazz-canada", title: "Honda Jazz CHF50", place: "Канадская версия", source: "Honda_Jazz_in_Canada.jpg", author: "Gerry Lauzon", license: "CC BY 2.0", terms: "by/2.0/"}
];

const parts = [
  {
    category: "maintenance", title: "Ремень вариатора", code: "23100-GET-003",
    note: "Под заказ у продавца из Владивостока. Тот же артикул есть в каталоге RK для Smart Dio AF56/AF57 и Bite AF59.",
    price: "3 599 ₽", shop: "Дром",
    url: "https://baza.drom.ru/vladivostok/moto-zapchasti/remen-variatora-honda-dio56-57-crea55-23100-get-003-73499112.html"
  },
  {
    category: "maintenance", title: "Воздушный фильтр PFP для ранних AF55", code: "PFF111 / 17213-GET-000",
    note: "Заменитель для совместимых ранних версий. Для позднего PGM-FI требуется другая позиция.",
    price: "2 399 ₽", shop: "Дром",
    url: "https://baza.drom.ru/vladivostok/moto-zapchasti/filtr-vozdushnyj-honda-zoomer-58-crea-55-dio-56-pff111-japonija-129649354.html"
  },
  {
    category: "maintenance", title: "Свеча зажигания NGK", code: "CR8EH-9 / 5666",
    note: "Один из вариантов в руководстве для BA-AF55. Калильное число проверьте по руководству своей версии.",
    price: "1 500 ₽", shop: "Rolling Moto",
    url: "https://www.rollingmoto.ru/product/svecha-ngk-cr8eh-9_64427/"
  },
  {
    category: "maintenance", title: "Шина Kenda K413", code: "90/90-10 50J TL",
    note: "Цена за одну шину. Размер соответствует спецификации Honda для раннего AF55.",
    price: "3 376 ₽", shop: "ВсеСпецШины",
    url: "https://vsespecshini.ru/product/kenda-k413/90-90-10-50-j-pid_43536/"
  },
  {
    category: "electrics", title: "Замок зажигания без комплекта", code: "Z-23 · артикул магазина",
    note: "Moto Hobby заявляет совместимость с инжекторным AF55. Сверьте разъём, крепления и назначение замка до заказа.",
    price: "770 ₽", shop: "Moto Hobby",
    url: "https://moto-hobby.ru/blocks/cat.php?id=316"
  },
  {
    category: "electrics", title: "Задний фонарь / стоп-сигнал б/у", code: "Объявление 136493561",
    note: "Продавец указывает Honda Scoopy AF55. Уточните комплектность, состояние креплений и разъём.",
    price: "4 000 ₽", shop: "Дром",
    url: "https://baza.drom.ru/vladivostok/moto-zapchasti/stop-signal-honda-scoopy-af55-af55e-136493561.html"
  },
  {
    category: "electrics", title: "Передняя фара б/у", code: "Объявление 136490863",
    note: "Пример цены отдельного фонаря для AF55 у разборки во Владивостоке.",
    price: "4 500 ₽", shop: "Дром",
    url: "https://baza.drom.ru/vladivostok/moto-zapchasti/fara-honda-scoopy-af55-af55e-136490863.html"
  }
];

const gallery = document.querySelector("#photos");
const viewer = document.querySelector("#viewer");
const photoImage = document.querySelector("#photo-image");
const photoCaption = document.querySelector("#photo-caption");
const photoSource = document.querySelector("#photo-source");
const photoCredits = document.querySelector("#photo-credit-list");
const photoCount = document.querySelector("#photo-count");
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  photoImage.src = "assets/commons/" + photo.file + ".webp";
  photoImage.alt = photo.title;
  photoCaption.textContent = photo.title;
  photoSource.href = commons + photo.source;
  photoSource.textContent = photo.author + " · " + photo.license + " ↗";
  photoCount.textContent = (currentPhoto + 1) + " / " + photos.length;
}

for (const [index, photo] of photos.entries()) {
  const button = document.createElement("button");
  button.type = "button";
  const thumbnail = document.createElement("img");
  thumbnail.loading = "lazy";
  thumbnail.alt = "";
  thumbnail.src = "assets/commons/" + photo.file + ".webp";
  const caption = document.createElement("span");
  caption.textContent = photo.title;
  const place = document.createElement("small");
  place.textContent = photo.place;
  caption.append(place);
  button.append(thumbnail, caption);
  button.addEventListener("click", () => {
    showPhoto(index);
    viewer.showModal();
  });
  gallery.append(button);

  const credit = document.createElement("li");
  const source = document.createElement("a");
  source.href = commons + photo.source;
  source.textContent = photo.source.replaceAll("_", " ");
  const license = document.createElement("a");
  license.href = cc + photo.terms;
  license.textContent = photo.license;
  credit.append(source, " · " + photo.author + " · ", license);
  photoCredits.append(credit);
}

document.querySelector("#previous").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.querySelector("#next").addEventListener("click", () => showPhoto(currentPhoto + 1));
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(currentPhoto + (event.key === "ArrowRight" ? 1 : -1));
  }
});

const search = document.querySelector("#part-search");
const category = document.querySelector("#part-category");
const partCount = document.querySelector("#part-count");
const partsList = document.querySelector("#parts-list");

function normalize(value) {
  return value.toLocaleLowerCase("ru").replace(/[^a-zа-яё0-9]/gu, "");
}

function renderParts() {
  const words = search.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const matches = parts.filter((part) => {
    const haystack = normalize([part.title, part.code, part.note, part.shop].join(" "));
    return (!category.value || part.category === category.value)
      && words.every((word) => haystack.includes(word));
  });

  partsList.replaceChildren();
  partCount.textContent = matches.length
    ? "Показано деталей: " + matches.length + " из " + parts.length
    : "Запчасти не найдены. Проверьте артикул или выберите другую категорию.";

  for (const part of matches) {
    const row = document.createElement("article");
    row.className = "part-row";
    const description = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = part.title;
    const note = document.createElement("p");
    note.textContent = part.code + " · " + part.note;
    description.append(title, note);

    const price = document.createElement("b");
    price.className = "price";
    price.textContent = part.price;
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = part.url;
    link.textContent = part.shop + " ↗";
    link.setAttribute("aria-label", part.title + " · " + part.shop);
    row.append(description, price, link);
    partsList.append(row);
  }
}

search.addEventListener("input", renderParts);
category.addEventListener("change", renderParts);
renderParts();
