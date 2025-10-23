(() => {
  const pizzas = Array.isArray(window.pizzaMenu) ? window.pizzaMenu : [];
  if (!pizzas.length) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const pizzaId = params.get("id") || pizzas[0].id;
  const pizza = pizzas.find((item) => item.id === pizzaId);

  const layout = document.getElementById("pizzaLayout");
  if (!pizza || !layout) {
    if (layout) {
      layout.innerHTML = `
        <div class="pizza-layout__info">
          <h1>Պիցցան հասանելի չէ</h1>
          <p>Խնդրում ենք վերադառնալ հիմնական էջ՝ ընտրությունը կրկնելու համար։</p>
          <a class="primary-button" href="./index.html">Վերադառնալ մենյու</a>
        </div>
      `;
    }
    return;
  }

  document.title = pizza.name;

  const successFlag = params.get("sent");
  if (successFlag === "1") {
    const successBanner = document.createElement("div");
    successBanner.className = "order-success-banner";
    successBanner.innerHTML =
      "<strong>Շնորհակալություն!</strong> Պատվերը հաջողությամբ ուղարկվել է։";
    layout.parentElement.insertBefore(successBanner, layout);
  }

  const state = {
    size: pizza.sizes[0],
    crust: (Array.isArray(window.defaultCrusts)
      ? window.defaultCrusts
      : []
    ).find((item) => item.isDefault),
    quantity: 1,
  };

  if (!state.crust) {
    state.crust = (window.defaultCrusts && window.defaultCrusts[0]) || {
      id: "classic",
      label: "Ավանդական",
    };
  }

  const elements = {
    image: document.getElementById("pizzaImage"),
    name: document.getElementById("pizzaName"),
    description: document.getElementById("pizzaDescription"),
    price: document.getElementById("pizzaPrice"),
    totalPrice: document.getElementById("totalPrice"),
    quantityValue: document.getElementById("quantityValue"),
    sizeSelector: document.getElementById("sizeSelector"),
    crustSelector: document.getElementById("crustSelector"),
    shareFacebook: document.getElementById("shareFacebook"),
    shareTwitter: document.getElementById("shareTwitter"),
    sharePinterest: document.getElementById("sharePinterest"),
    qtyMinus: document.getElementById("qtyMinus"),
    qtyPlus: document.getElementById("qtyPlus"),
    orderButton: document.getElementById("orderButton"),
    detailFavorite: document.getElementById("detailFavorite"),
    actionFavorite: document.getElementById("actionFavorite"),
    form: document.getElementById("orderForm"),
    formPizza: document.getElementById("formPizza"),
    formSize: document.getElementById("formSize"),
    formCrust: document.getElementById("formCrust"),
    formQuantity: document.getElementById("formQuantity"),
    formPrice: document.getElementById("formPrice"),
    formEmail: document.getElementById("orderEmail"),
  };

  elements.image.src = pizza.image;
  elements.image.alt = pizza.name;
  elements.name.textContent = pizza.name;
  elements.description.textContent = pizza.description;

  const formatPrice = (value) => `${value.toLocaleString("hy-AM")} դր.`;

  const handleFavorite = (button, labelOn, labelOff) => {
    if (!button) {
      return;
    }
    button.addEventListener("click", () => {
      const makeActive = !button.classList.contains("is-active");
      [elements.detailFavorite, elements.actionFavorite].forEach((btn) => {
        if (!btn) return;
        btn.classList.toggle("is-active", makeActive);
        btn.setAttribute("aria-label", makeActive ? labelOff : labelOn);
      });
    });
  };

  handleFavorite(
    elements.detailFavorite,
    "Ավելացնել նախընտրելիների մեջ",
    "Հեռացնել նախընտրելիներից"
  );
  handleFavorite(
    elements.actionFavorite,
    "Ավելացնել նախընտրելիների մեջ",
    "Հեռացնել նախընտրելիներից"
  );

  const renderSizes = () => {
    elements.sizeSelector.innerHTML = "";
    pizza.sizes.forEach((size) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = size.label;
      btn.className = size.id === state.size.id ? "is-active" : "";
      btn.setAttribute("role", "radio");
      btn.setAttribute(
        "aria-checked",
        size.id === state.size.id ? "true" : "false"
      );
      btn.tabIndex = size.id === state.size.id ? 0 : -1;
      btn.addEventListener("click", () => {
        state.size = size;
        renderSizes();
        updatePricing();
      });
      elements.sizeSelector.appendChild(btn);
    });
  };

  const renderCrusts = () => {
    if (!Array.isArray(window.defaultCrusts)) {
      elements.crustSelector.innerHTML = "";
      return;
    }
    elements.crustSelector.innerHTML = "";
    window.defaultCrusts.forEach((crust) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = crust.label;
      btn.className = crust.id === state.crust.id ? "is-active" : "";
      btn.setAttribute("role", "radio");
      btn.setAttribute(
        "aria-checked",
        crust.id === state.crust.id ? "true" : "false"
      );
      btn.tabIndex = crust.id === state.crust.id ? 0 : -1;
      btn.addEventListener("click", () => {
        state.crust = crust;
        renderCrusts();
      });
      elements.crustSelector.appendChild(btn);
    });
  };

  const getUnitPrice = () => state.size.price;

  const updatePricing = () => {
    const unitPrice = getUnitPrice();
    const total = unitPrice * state.quantity;
    elements.price.textContent = formatPrice(unitPrice);
    elements.totalPrice.textContent = formatPrice(total);
    elements.quantityValue.textContent = state.quantity;
  };

  elements.qtyMinus.addEventListener("click", () => {
    if (state.quantity > 1) {
      state.quantity -= 1;
      updatePricing();
    }
  });

  elements.qtyPlus.addEventListener("click", () => {
    state.quantity += 1;
    updatePricing();
  });

  const baseUrl = (() => {
    const href = window.location.href.split("?")[0];
    if (window.location.origin && window.location.origin !== "null") {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return href;
  })();

  const currentUrl = `${baseUrl}?id=${encodeURIComponent(pizza.id)}`;
  const shareText = encodeURIComponent(
    `${pizza.name} · ${formatPrice(state.size.price)}`
  );

  if (elements.shareFacebook) {
    elements.shareFacebook.href = `https://www.facebook.com/sharer.php?u=${encodeURIComponent(
      currentUrl
    )}`;
  }
  if (elements.shareTwitter) {
    elements.shareTwitter.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      currentUrl
    )}&text=${shareText}`;
  }
  if (elements.sharePinterest) {
    elements.sharePinterest.href = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
      currentUrl
    )}&description=${shareText}`;
  }

  const successUrl = `${baseUrl}?id=${encodeURIComponent(pizza.id)}&sent=1`;
  if (elements.form) {
    const nextInput = elements.form.querySelector('input[name="_next"]');
    if (nextInput) {
      nextInput.value = successUrl;
    }
  }

  elements.orderButton.addEventListener("click", () => {
    const customerEmail = window.prompt(
      "Մուտքագրեք ձեր էլ. հասցեն՝ պատվերը հաստատելու համար:"
    );
    if (!customerEmail) {
      return;
    }

    if (!elements.form) {
      return;
    }

    elements.formPizza.value = pizza.name;
    elements.formSize.value = state.size.label;
    elements.formCrust.value = state.crust.label;
    elements.formQuantity.value = state.quantity.toString();
    elements.formPrice.value = formatPrice(getUnitPrice() * state.quantity);
    elements.formEmail.value = customerEmail;

    elements.form.submit();
  });

  renderSizes();
  renderCrusts();
  updatePricing();
})();
