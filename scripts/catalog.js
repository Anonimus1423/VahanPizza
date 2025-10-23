(() => {
  const grid = document.getElementById("catalogGrid");

  if (!grid || !Array.isArray(window.pizzaMenu)) {
    return;
  }

  const buildFavoriteButton = () => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "favorite-toggle pizza-card__favorite";
    btn.setAttribute("aria-label", "Ավելացնել նախընտրելիների մեջ");
    btn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 20.5L10.6 19.2C5.4 14.6 2 11.5 2 7.7C2 4.6 4.4 2.2 7.5 2.2C9.2 2.2 10.9 3 12 4.2C13.1 3 14.8 2.2 16.5 2.2C19.6 2.2 22 4.6 22 7.7C22 11.5 18.6 14.6 13.4 19.2L12 20.5Z" fill="none" stroke="#D75758" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;
    btn.addEventListener("click", () => {
      btn.classList.toggle("is-active");
      const isActive = btn.classList.contains("is-active");
      btn.setAttribute(
        "aria-label",
        isActive ? "Հեռացնել նախընտրելիներից" : "Ավելացնել նախընտրելիների մեջ"
      );
    });
    return btn;
  };

  const createCard = (pizza) => {
    const card = document.createElement("article");
    card.className = "pizza-card";
    card.setAttribute("data-id", pizza.id);
    card.appendChild(buildFavoriteButton());

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "pizza-card__image";
    const image = document.createElement("img");
    image.src = pizza.image;
    image.alt = pizza.name;
    imageWrapper.appendChild(image);
    card.appendChild(imageWrapper);

    const title = document.createElement("h2");
    title.className = "pizza-card__title";
    title.textContent = pizza.name;
    card.appendChild(title);

    const description = document.createElement("p");
    description.className = "pizza-card__description";
    description.textContent = pizza.shortDescription;
    card.appendChild(description);

    const footer = document.createElement("footer");
    footer.className = "pizza-card__footer";

    const price = document.createElement("span");
    price.className = "pizza-card__price";
    price.textContent = `${pizza.price} դր.`;
    footer.appendChild(price);

    const orderButton = document.createElement("a");
    orderButton.className = "primary-button pizza-card__order";
    orderButton.href = `./pizza.html?id=${encodeURIComponent(pizza.id)}`;
    orderButton.textContent = "Ավելացնել";
    orderButton.setAttribute("data-pizza-id", pizza.id);
    footer.appendChild(orderButton);

    card.appendChild(footer);
    return card;
  };

  const fragment = document.createDocumentFragment();
  window.pizzaMenu.forEach((pizza) => {
    const card = createCard(pizza);
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
})();
