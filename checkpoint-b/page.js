import { items } from "./items.js";

export function renderItems(list) {
  const element = document.querySelector("#list");
  element.replaceChildren();

  for (const item of list) {
    const row = document.createElement("li");
    row.classList.add("article-card");
    row.textContent = `${item.name} (${item.category})`;
    element.append(row);
  }
}

export function matching() {
  return items.filter((item) => item.price < 100);
}

export function start() {
  renderItems(items);
  document.querySelector("#pick").addEventListener("click", () => {
    renderItems(matching());
  });
}
