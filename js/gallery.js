document.addEventListener("DOMContentLoaded", () => {
  const galleryContainer = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (!galleryContainer || typeof BUN_DATA === "undefined") return;

  galleryContainer.innerHTML = BUN_DATA.galleryItems
    .map(
      (item, idx) => `
      <figure class="gallery-item gallery-item--${item.layout} reveal-up is-revealed" data-index="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <figcaption class="gallery-item__caption">
          <strong>${item.title}</strong>
          <p style="font-size: 0.85rem; opacity: 0.85; margin-top: 0.2rem;">${item.caption}</p>
        </figcaption>
      </figure>
    `
    )
    .join("");

  if (!lightbox) return;

  const openLightbox = (index) => {
    const item = BUN_DATA.galleryItems[index];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = `${item.title} — ${item.caption}`;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  galleryContainer.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-item");
    if (card) openLightbox(parseInt(card.dataset.index, 10));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });
});
