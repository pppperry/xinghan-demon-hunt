const dialog = document.querySelector("#lightbox");
const image = dialog.querySelector("img");
const caption = dialog.querySelector("figcaption");
let activeCard;

document.querySelectorAll("[data-gallery]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;

    event.preventDefault();
    activeCard = card;
    image.src = card.href;
    image.alt = card.querySelector("img").alt;
    caption.textContent = card.querySelector("span").firstChild.textContent.trim();
    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => activeCard?.focus());
