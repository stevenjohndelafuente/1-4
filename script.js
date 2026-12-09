const searchInput = document.querySelector("#search-input");

document.querySelectorAll(".account").forEach((accountButton) => {
  accountButton.addEventListener("click", () => {
    if (!document.body.classList.contains("my-orders-page")) {
      window.location.href = "my-orders.html";
    }
  });
});

// Search and category tabs for the catalog.
if (searchInput) {
  const tabs = [...document.querySelectorAll(".tab")];
  const cards = [...document.querySelectorAll(".product-card")];
  const itemCount = document.querySelector("#item-count");
  let activeCategory = "all";

  function filterProducts() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeCategory === "all" || card.dataset.category === activeCategory;
      const matchesSearch =
        query === "" ||
        card.dataset.name.toLowerCase().includes(query) ||
        card.textContent.toLowerCase().includes(query);

      card.classList.toggle("hidden", !(matchesCategory && matchesSearch));
      if (matchesCategory && matchesSearch) {
        visible += 1;
      }
    });

    itemCount.textContent = String(visible);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCategory = tab.dataset.category;
      filterProducts();
    });
  });

  searchInput.addEventListener("input", filterProducts);
}

if (!document.body.classList.contains("details-page")) {
const pesos = (amount) => `₱${amount.toFixed(2)}`;
const cartCount = document.querySelector(".cart-count");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const cartHeadingCount = document.querySelector("#cart-heading-count");
const cartTotal = document.querySelector("#cart-total");

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("bauExpressCart") || "[]");
  } catch (_) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("bauExpressCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const cart = getCart();
  let itemCount = 0;
  let total = 0;
  cartItems.replaceChildren();

  cart.forEach((item, index) => {
    itemCount += item.quantity;
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-image"><img src="${item.image}" alt=""></div>
      <div class="cart-item-info">
        <strong></strong>
        ${item.size ? `<span>Size: ${item.size}</span>` : ""}
        <div class="cart-item-controls">
          <button type="button" data-cart-action="minus" aria-label="Decrease quantity">−</button>
          <span class="cart-item-qty">${item.quantity}</span>
          <button type="button" data-cart-action="plus" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-price">${pesos(item.price * item.quantity)}</div>
      <button class="cart-remove" type="button" data-cart-action="remove" aria-label="Remove item">🗑</button>
    `;
    row.querySelector(".cart-item-info strong").textContent = item.name;
    row.querySelectorAll("[data-cart-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const current = getCart();
        if (button.dataset.cartAction === "minus") current[index].quantity = Math.max(1, current[index].quantity - 1);
        if (button.dataset.cartAction === "plus") current[index].quantity = Math.min(99, current[index].quantity + 1);
        if (button.dataset.cartAction === "remove") current.splice(index, 1);
        saveCart(current);
      });
    });
    cartItems.append(row);
  });

  if (!cart.length) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Your cart is empty.";
    cartItems.append(empty);
  }

  cartHeadingCount.textContent = String(itemCount);
  cartTotal.textContent = pesos(total);
  cartCount.textContent = String(itemCount);
  cartCount.hidden = itemCount === 0;
}

const cartButton = document.querySelector(".icon-button");
const cartCloseButton = document.querySelector("#cart-close");
const cartCheckoutButton = document.querySelector("#cart-checkout");

if (cartButton) {
  cartButton.addEventListener("click", () => {
    cartDrawer.hidden = false;
  });
}
if (cartCloseButton) {
  cartCloseButton.addEventListener("click", () => {
    cartDrawer.hidden = true;
  });
}
if (cartCheckoutButton) {
  cartCheckoutButton.addEventListener("click", () => {
    if (getCart().length) {
      window.location.href = "order-slip.html";
    }
  });
}

if (cartItems) renderCart();
}

// Details page
if (document.body.classList.contains("details-page")) {
const products = {
      "male-uniform": {
        title: "Official RTU Polo (Male)",
        category: "Uniform",
        image: "pics/rtu uniform(male).png",
        price: "₱380.00 – ₱460.00",
        priceNote: "Price depends on size",
        ordered: "412 ordered",
        description: "Light blue cotton-blend polo with embroidered RTU patch. Required for regular class days.",
        sizes: ["XS", "S", "M", "L", "XL"],
        unavailableSizes: ["2XL"],
      },
      "female-uniform": {
        title: "Official RTU Blouse (Female)",
        category: "Uniform",
        image: "pics/rtu uniform(female).png",
        price: "₱360.00 – ₱460.00",
        priceNote: "Price depends on size",
        ordered: "389 ordered",
        sizes: ["XS", "S", "M", "L", "XL"],
      },
      "pe-shirt": {
        title: "PE T-Shirt",
        category: "PE",
        image: "pics/rtu pe shirt.png",
        price: "₱320.00 – ₱380.00",
        priceNote: "Price depends on size",
        ordered: "530 ordered",
        sizes: ["S", "M", "L", "XL"],
      },
      "pe-pants": {
        title: "PE Jogging Pants",
        category: "PE",
        image: "pics/rtu pe jogging pants.png",
        price: "₱380.00 – ₱440.00",
        priceNote: "Price depends on size",
        ordered: "301 ordered",
        sizes: ["S", "M", "L", "XL"],
      },
      "nstp-shirt": {
        title: "NSTP Shirt",
        category: "NSTP",
        image: "pics/rtu nstp shirt.png",
        price: "₱320.00",
        priceNote: "",
        ordered: "19 ordered",
        sizes: ["S", "M", "L", "XL"],
      },
      "uniform-pants": {
        title: "RTU Uniform Pants",
        category: "Uniform",
        image: "pics/rtu pants.png",
        price: "₱450.00 - ₱550.00",
        priceNote: "Price depends on size",
        ordered: "15 ordered",
        sizes: ["S", "M", "L", "XL"],
      },
      "uniform-skirt": {
        title: "RTU Uniform Skirt",
        category: "Uniform",
        image: "pics/rtu skirt.png",
        price: "₱420.00 - ₱520.00",
        priceNote: "Price depends on size",
        ordered: "10 ordered",
        sizes: ["S", "M", "L", "XL"],
      },
      "purposive-communication": {
        title: "Purposive Communication",
        category: "Book",
        image: "pics/Image book (Purposive Communication).png",
        price: "₱250.00",
        priceNote: "",
        ordered: "31 ordered",
      },
      mathematics: {
        title: "Mathematics in the Modern World",
        category: "Book",
        image: "pics/Image book(Mathematics in the Modern World) - Copy.png",
        price: "₱320.00",
        priceNote: "",
        ordered: "26 ordered",
      },
      "philippine-history": {
        title: "Readings in Philippine History",
        category: "Book",
        image: "pics/Image book (Readings in Philippine History).png",
        price: "₱230.00",
        priceNote: "",
        ordered: "Out of stock",
        description: "This item is currently out of stock.",
        outOfStock: true,
      },
    };

    const productId = new URLSearchParams(window.location.search).get("item") || "male-uniform";
    const product = products[productId];
    if (!product) {
      window.location.replace("all items.html");
      throw new Error(`Unknown product: ${productId}`);
    }

    const sizePrices = {
      "male-uniform": { XS: 380, S: 380, M: 380, L: 380, XL: 420, "2XL": 460 },
      "female-uniform": { XS: 360, S: 360, M: 380, L: 400, XL: 420, "2XL": 460 },
      "pe-shirt": { S: 320, M: 340, L: 360, XL: 380 },
      "pe-pants": { S: 380, M: 390, L: 410, XL: 440 },
      "nstp-shirt": { S: 320, M: 320, L: 320, XL: 320 },
      "uniform-pants": { S: 450, M: 480, L: 520, XL: 550 },
      "uniform-skirt": { S: 420, M: 450, L: 490, XL: 520 },
    };

    const pesos = (amount) => `₱${amount.toFixed(2)}`;

    document.title = `${product.title} - BAUExpress`;
    document.querySelector("#breadcrumb-title").textContent = product.title;
    document.querySelector("#product-title").textContent = product.title;
    document.querySelector("#product-category").textContent = product.category;
    document.querySelector("#detail-image").src = product.image;
    document.querySelector("#detail-image").alt = product.title;
    document.querySelector("#product-stock").textContent = product.ordered;
    document.querySelector("#product-price").textContent = product.price;
    document.querySelector("#price-note").textContent = product.priceNote;
    document.querySelector("#product-description").textContent =
      product.description || `${product.title} available from the RTU Business Affairs Unit.`;

    function getProductSizes() {
      const sizes = [...(product.sizes || [])];
      (product.unavailableSizes || []).forEach((size) => {
        if (!sizes.includes(size)) sizes.push(size);
      });
      return sizes;
    }

    function createSizeButton(size, isModal = false) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = isModal ? "choice-size" : "size-option";
      button.dataset.size = size;
      button.disabled = (product.unavailableSizes || []).includes(size);

      if (isModal) {
        const label = document.createElement("strong");
        label.textContent = size;

        const priceLabel = document.createElement("span");
        const price = sizePrices[productId]?.[size]
          || (!product.sizes ? getChoicePrice() : 0);
        priceLabel.textContent = button.disabled ? "Sold out" : (price ? pesos(price) : "");

        button.append(label, priceLabel);
      } else {
        button.setAttribute("aria-pressed", "false");
        button.textContent = size;
      }

      return button;
    }

    if (product.sizes) {
      const sizeOptions = document.querySelector(".size-options");
      sizeOptions.replaceChildren(
        ...getProductSizes().map((size) => createSizeButton(size)),
      );
    } else {
      document.querySelector(".size-picker").hidden = true;
    }

    if (product.outOfStock) {
      document.querySelector(".detail-actions").hidden = true;
      document.querySelector("#detail-message").textContent = "This item is currently out of stock.";
    }

    const cartCount = document.querySelector(".cart-count");
    const message = document.querySelector("#detail-message");
    const modal = document.querySelector("#choice-modal");
    const choiceSizes = document.querySelector("#choice-sizes");
    const quantityInput = document.querySelector("#quantity-input");
    const summarySubtotal = document.querySelector("#summary-subtotal");
    const summaryTotal = document.querySelector("#summary-total");
    const summarySize = document.querySelector("#summary-size");
    const cartDrawer = document.querySelector("#cart-drawer");
    const cartItems = document.querySelector("#cart-items");
    const cartHeadingCount = document.querySelector("#cart-heading-count");
    const cartTotal = document.querySelector("#cart-total");
    let selectedSize = "";
    let quantity = 1;
    let previouslyFocusedElement;

    function getCart() {
      try {
        return JSON.parse(localStorage.getItem("bauExpressCart") || "[]");
      } catch (_) {
        return [];
      }
    }

    function saveCart(cart) {
      localStorage.setItem("bauExpressCart", JSON.stringify(cart));
      renderCart();
    }

    function openCart() {
      cartDrawer.hidden = false;
    }

    function closeCart() {
      cartDrawer.hidden = true;
    }

    function renderCart() {
      const cart = getCart();
      let itemCount = 0;
      let total = 0;

      cartItems.replaceChildren();
      cart.forEach((item, index) => {
        itemCount += item.quantity;
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
          <div class="cart-item-image"><img src="${item.image}" alt=""></div>
          <div class="cart-item-info">
            <strong></strong>
            <span>Size: ${item.size}</span>
            <div class="cart-item-controls">
              <button type="button" data-cart-action="minus" aria-label="Decrease quantity">−</button>
              <span class="cart-item-qty">${item.quantity}</span>
              <button type="button" data-cart-action="plus" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="cart-item-price">${pesos(item.price * item.quantity)}</div>
          <button class="cart-remove" type="button" data-cart-action="remove" aria-label="Remove item">🗑</button>
        `;
        row.querySelector(".cart-item-info strong").textContent = item.name;
        row.querySelectorAll("[data-cart-action]").forEach((button) => {
          button.addEventListener("click", () => {
            const current = getCart();
            if (button.dataset.cartAction === "minus") current[index].quantity = Math.max(1, current[index].quantity - 1);
            if (button.dataset.cartAction === "plus") current[index].quantity = Math.min(99, current[index].quantity + 1);
            if (button.dataset.cartAction === "remove") current.splice(index, 1);
            saveCart(current);
          });
        });
        cartItems.append(row);
      });

      if (!cart.length) {
        const empty = document.createElement("p");
        empty.className = "cart-empty";
        empty.textContent = "Your cart is empty.";
        cartItems.append(empty);
      }

      cartHeadingCount.textContent = String(itemCount);
      cartTotal.textContent = pesos(total);
      cartCount.textContent = String(itemCount);
      cartCount.hidden = itemCount === 0;
    }

    function syncPageSize(size) {
      selectedSize = size;
      document.querySelectorAll(".size-option").forEach((option) => {
        const isSelected = option.dataset.size === size;
        option.classList.toggle("selected", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
      });
    }

    function getChoicePrice() {
      return sizePrices[productId]?.[selectedSize]
        || Number(String(product.price).replace(/[^\d.]/g, ""))
        || 0;
    }

    function updateChoiceSummary() {
      const price = selectedSize ? getChoicePrice() : 0;
      const total = price * quantity;
      summarySubtotal.textContent = pesos(total);
      summaryTotal.textContent = pesos(total);

      const selectionLabel = product.sizes ? "size" : "type";
      summarySize.textContent = selectedSize
        ? `${selectedSize} × ${quantity}`
        : `No ${selectionLabel} selected`;
    }

    function openChoiceModal() {
      if (product.sizes) {
        let preferredSize = "";
        try {
          preferredSize = localStorage.getItem("bauExpressSizePreference") || "";
        } catch (_) {
          preferredSize = "";
        }

        const preferredSizeIsAvailable =
          product.sizes.includes(preferredSize)
          && !(product.unavailableSizes || []).includes(preferredSize);
        if (preferredSizeIsAvailable) selectedSize = preferredSize;
      }

      document.querySelector("#choice-image").src = product.image;
      document.querySelector("#choice-image").alt = product.title;
      document.querySelector("#choice-name").textContent = product.title;
      document.querySelector("#choice-description").textContent =
        product.description || `${product.title} available from the RTU Business Affairs Unit.`;
      document.querySelector("#choice-price").textContent = product.price;

      const choiceHeading = document.querySelector(".choice-size-heading strong");
      const sizingNote = document.querySelector(".choice-sizing-note");
      choiceHeading.textContent = product.sizes ? "Size" : "Type";
      sizingNote.textContent = product.sizes
        ? "Need help with the size? Ask at the BAO."
        : "Standard edition";

      if (!product.sizes) {
        selectedSize = "Standard";
      }
      document.querySelector("#choice-price-note").textContent =
        selectedSize
          ? `Selected ${product.sizes ? "size" : "type"}: ${selectedSize}`
          : "Pick a size to see the price";

      const choices = product.sizes
        ? getProductSizes()
        : ["Standard"];
      if (product.sizes && selectedSize) syncPageSize(selectedSize);

      choiceSizes.replaceChildren(
        ...choices.map((choice) => {
          const button = createSizeButton(choice, true);
          button.classList.toggle("selected", choice === selectedSize);
          button.addEventListener("click", () => {
            syncPageSize(choice);
            choiceSizes.querySelectorAll(".choice-size").forEach((option) => {
              option.classList.toggle("selected", option.dataset.size === choice);
            });
            document.querySelector("#choice-price-note").textContent =
              `Selected ${product.sizes ? "size" : "type"}: ${choice}`;
            updateChoiceSummary();
          });
          return button;
        }),
      );

      quantity = 1;
      quantityInput.value = "1";
      updateChoiceSummary();
      previouslyFocusedElement = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      document.querySelector("#choice-close").focus();
    }

    function closeChoiceModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (previouslyFocusedElement) previouslyFocusedElement.focus();
    }

    document.querySelectorAll(".size-option:not(:disabled)").forEach((button) => {
      button.addEventListener("click", () => {
        syncPageSize(button.dataset.size);
        message.textContent = "";
      });
    });

    document.querySelector("#add-to-cart").addEventListener("click", () => {
      openChoiceModal();
    });

    document.querySelector("#order-now").addEventListener("click", () => {
      openChoiceModal();
    });

    document.querySelector("#choice-close").addEventListener("click", closeChoiceModal);
    document.querySelector("#choice-back").addEventListener("click", closeChoiceModal);
    document.querySelector(".modal-backdrop").addEventListener("click", closeChoiceModal);

    document.querySelector("#quantity-minus").addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      quantityInput.value = String(quantity);
      updateChoiceSummary();
    });

    document.querySelector("#quantity-plus").addEventListener("click", () => {
      quantity = Math.min(99, quantity + 1);
      quantityInput.value = String(quantity);
      updateChoiceSummary();
    });

    document.querySelector("#choice-add").addEventListener("click", () => {
      if (!selectedSize) {
        document.querySelector("#choice-price-note").textContent = "Please choose a size first.";
        return;
      }
      const price = getChoicePrice();
      const cart = getCart();
      const existing = cart.find((item) => item.productId === productId && item.size === selectedSize);
      if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
      else cart.push({
        productId,
        name: product.title,
        size: selectedSize,
        quantity,
        price,
        image: product.image,
      });
      saveCart(cart);
      closeChoiceModal();
      message.textContent = `${quantity} ${selectedSize} item added to your cart.`;
      openCart();
    });

    document.querySelector("#choice-proceed").addEventListener("click", () => {
      if (!selectedSize) {
        document.querySelector("#choice-price-note").textContent = "Please choose a size first.";
        return;
      }
      closeChoiceModal();
      const price = getChoicePrice();
      const cart = getCart();
      const existing = cart.find((item) => item.productId === productId && item.size === selectedSize);
      if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
      else cart.push({
        productId,
        name: product.title,
        size: selectedSize,
        quantity,
        price,
        image: product.image,
      });
      saveCart(cart);
      window.location.href = "order-slip.html";
    });

    document.querySelector(".icon-button").addEventListener("click", openCart);
    document.querySelector("#cart-close").addEventListener("click", closeCart);
    document.querySelector("#cart-checkout").addEventListener("click", () => {
      if (getCart().length) window.location.href = "order-slip.html";
    });

    renderCart();

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeChoiceModal();
    });
}

function setupSlipUpload(onSubmit) {
  const uploadModal = document.querySelector("#upload-slip-modal");
  const uploadInput = document.querySelector("#stamped-slip-file");
  const uploadDropzone = document.querySelector("#upload-dropzone");
  const uploadFileName = document.querySelector("#upload-file-name");
  const uploadError = document.querySelector("#upload-error");
  const uploadSubmit = document.querySelector("#upload-submit");
  let selectedUploadFile = null;

  function setUploadFile(file) {
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      uploadError.textContent = "Please use a JPG or PNG photo.";
      uploadError.hidden = false;
      uploadSubmit.disabled = true;
      selectedUploadFile = null;
      return;
    }

    selectedUploadFile = file;
    uploadError.hidden = true;
    uploadFileName.textContent = file.name;
    uploadFileName.hidden = false;
    uploadSubmit.disabled = false;
  }

  function closeUploadModal() {
    uploadModal.hidden = true;
    document.body.style.overflow = "";
  }

  uploadDropzone.addEventListener("click", () => uploadInput.click());
  uploadInput.addEventListener("change", () => setUploadFile(uploadInput.files[0]));
  uploadDropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    uploadDropzone.classList.add("drag-over");
  });
  uploadDropzone.addEventListener("dragleave", () => {
    uploadDropzone.classList.remove("drag-over");
  });
  uploadDropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    uploadDropzone.classList.remove("drag-over");
    setUploadFile(event.dataTransfer.files[0]);
  });
  document.querySelector("#upload-dialog-close").addEventListener("click", closeUploadModal);
  document.querySelector("#upload-cancel").addEventListener("click", closeUploadModal);
  document.querySelector(".upload-modal-backdrop").addEventListener("click", closeUploadModal);
  uploadSubmit.addEventListener("click", () => {
    if (!selectedUploadFile) return;
    onSubmit(selectedUploadFile);
    closeUploadModal();
  });

  return (orderNumber) => {
    selectedUploadFile = null;
    uploadInput.value = "";
    uploadFileName.textContent = "";
    uploadFileName.hidden = true;
    uploadError.textContent = "";
    uploadError.hidden = true;
    uploadSubmit.disabled = true;
    document.querySelector("#upload-order-number").textContent = orderNumber;
    uploadModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.querySelector("#upload-dialog-close").focus();
  };
}

// Order slip page
if (document.body.classList.contains("order-slip-page")) {
  const pesos = (amount) => `₱${amount.toFixed(2)}`;
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem("bauExpressCart") || "[]");
  } catch (_) {
    cart = [];
  }

  const now = new Date();
  const deadline = new Date(now);
  deadline.setDate(deadline.getDate() + 3);

  const dateOptions = { month: "short", day: "numeric", year: "numeric" };
  const timeOptions = { hour: "numeric", minute: "2-digit" };
  const dateText = now.toLocaleDateString("en-US", dateOptions);
  const deadlineText = deadline.toLocaleDateString("en-US", dateOptions);
  const timeText = now.toLocaleTimeString("en-US", timeOptions);

  document.querySelector("#date-ordered").textContent = `${dateText}, ${timeText}`;
  document.querySelector("#pay-before").textContent = deadlineText;
  document.querySelector("#pay-deadline").textContent = deadlineText;

  const randomPart = String(Math.floor(100000 + Math.random() * 900000));
  const timePart = String(now.getHours()).padStart(2, "0")
    + String(now.getMinutes()).padStart(2, "0");
  document.querySelector("#slip-number").textContent = `BAO-${randomPart}-${timePart}`;

  const slipItems = document.querySelector("#slip-items");
  let total = 0;

  cart.forEach((item) => {
    const amount = item.price * item.quantity;
    total += amount;

    const row = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = item.name;
    const size = document.createElement("td");
    size.textContent = item.size || "Standard";
    const price = document.createElement("td");
    price.textContent = pesos(item.price);
    const quantity = document.createElement("td");
    quantity.textContent = String(item.quantity);
    const amountCell = document.createElement("td");
    amountCell.textContent = pesos(amount);
    row.append(name, size, price, quantity, amountCell);
    slipItems.append(row);
  });

  document.querySelector("#slip-total").textContent = pesos(total);
  document.querySelector("#print-slip").addEventListener("click", () => window.print());
  const openUploadModal = setupSlipUpload(() => {
    document.querySelector("#upload-success-message").hidden = false;
  });
  document.querySelector("#open-slip-upload").addEventListener("click", () => {
    openUploadModal(document.querySelector("#slip-number").textContent);
  });
}

// My orders page
if (document.body.classList.contains("my-orders-page")) {
  const pesos = (amount) => `₱${amount.toFixed(2)}`;
  let cart = [];
  let activeTab = "ongoing";

  try {
    cart = JSON.parse(localStorage.getItem("bauExpressCart") || "[]");
  } catch (_) {
    cart = [];
  }

  const completedOrders = [{
    number: "BAO-250814-0231",
    date: "Aug 14, 2025, 9:12 AM",
    items: [
      {
        name: "PE T-Shirt",
        image: "pics/rtu pe shirt.png",
        size: "M",
        quantity: 1,
        price: 320,
      },
      {
        name: "PE Jogging Pants",
        image: "pics/rtu pe jogging pants.png",
        size: "M",
        quantity: 1,
        price: 380,
      },
    ],
  }];
  const cancelledOrders = [{
    number: "BAO-250802-0117",
    date: "Aug 2, 2025, 2:40 PM",
    reason: "Not paid within 3 days",
    items: [{
      name: "Readings in Philippine History",
      image: "pics/Image book (Readings in Philippine History).png",
      size: "Standard",
      quantity: 1,
      price: 230,
    }],
  }];

  const now = new Date();
  const dateText = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeText = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const ordersList = document.querySelector("#orders-list");
  const emptyState = document.querySelector("#orders-empty");
  const ordersView = document.querySelector("#orders-view");
  const profileView = document.querySelector("#profile-view");
  const profileEditButton = document.querySelector("#profile-edit");
  let activeUploadCard = null;
  const openUploadModal = setupSlipUpload(() => {
    activeUploadCard.querySelector(".order-status").textContent = "Checking payment";
    activeUploadCard.querySelector(".order-status").classList.add("submitted");
  });
  document.querySelector("#ongoing-count").textContent = String(cart.length ? 1 : 0);
  document.querySelector("#completed-count").textContent = String(completedOrders.length);
  document.querySelector("#cancelled-count").textContent = String(cancelledOrders.length);

  const defaultProfile = {
    studentNumber: "2023-104512",
    firstName: "Juan",
    middleName: "Santos",
    lastName: "Dela Cruz",
    campus: "Mandaluyong",
  };
  let profile = defaultProfile;
  try {
    profile = {
      ...defaultProfile,
      ...JSON.parse(localStorage.getItem("bauExpressProfile") || "{}"),
    };
  } catch (_) {
    profile = defaultProfile;
  }

  function renderProfile() {
    Object.entries(profile).forEach(([key, value]) => {
      const field = document.querySelector(`[data-profile-value="${key}"]`);
      if (field) field.textContent = value;
    });
    document.querySelector(".account-profile strong").textContent =
      `${profile.firstName} ${profile.lastName}`;
    document.querySelector(".account-profile span:last-child").textContent =
      profile.studentNumber;
  }

  let selectedPreference = "";
  let isEditingProfile = false;
  try {
    selectedPreference = localStorage.getItem("bauExpressSizePreference") || "";
  } catch (_) {
    selectedPreference = "";
  }

  function renderPreference() {
    document.querySelector("#selected-size-label").textContent = selectedPreference || "Not set";
    document.querySelector("#saved-size-badge").textContent = selectedPreference || "Not set";
    document.querySelectorAll("[data-preferred-size]").forEach((button) => {
      button.classList.toggle("selected", button.dataset.preferredSize === selectedPreference);
    });
  }

  function setAccountView(view) {
    const isProfile = view === "profile";
    ordersView.hidden = isProfile;
    profileView.hidden = !isProfile;
    profileEditButton.hidden = !isProfile;
    document.querySelector("#account-heading").textContent = isProfile
      ? "Profile Details"
      : "My Orders";
    if (!isProfile) renderOrders();
  }

  function renderCompletedOrders() {
    completedOrders.forEach((order) => {
      const total = order.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const card = document.createElement("article");
      card.className = "order-card completed-order-card";
      card.innerHTML = `
        <div class="order-card-header">
          <strong>${order.number}</strong>
          <span class="order-card-date">${order.date}</span>
          <span class="order-status claimed">Claimed</span>
        </div>
        ${order.items.map((item) => `
          <div class="order-card-body">
            <div class="order-thumb"><img src="${item.image}" alt=""></div>
            <div class="order-item-info">
              <strong>${item.name}</strong>
              <span>Size: ${item.size} · Qty: ${item.quantity}</span>
            </div>
            <strong class="order-card-price">${pesos(item.price * item.quantity)}</strong>
          </div>
        `).join("")}
        <div class="order-progress">
          <span class="completed">Order slip</span>
          <span class="completed">Pay at cashier</span>
          <span class="completed">Upload stamped slip</span>
          <span class="completed">BAO verification</span>
          <span class="completed">Claim order</span>
        </div>
        <div class="order-card-footer completed-order-footer">
          <p>Item claimed. Thank you!</p>
          <div class="order-card-actions">
            <span class="completed-order-total">Total: <strong>${pesos(total)}</strong></span>
            <a href="order-slip.html">
              <svg class="slip-document-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 1.75h5l3 3v9.5H4z"></path>
                <path d="M9 1.75v3h3M6 8h4M6 10.5h4"></path>
              </svg>
              Slip
            </a>
          </div>
        </div>
      `;
      ordersList.append(card);
    });
  }

  function renderCancelledOrders() {
    cancelledOrders.forEach((order) => {
      const total = order.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const card = document.createElement("article");
      card.className = "order-card cancelled-order-card";
      card.innerHTML = `
        <div class="order-card-header">
          <strong>${order.number}</strong>
          <span class="order-card-date">${order.date}</span>
          <span class="order-status cancelled">Cancelled</span>
        </div>
        ${order.items.map((item) => `
          <div class="order-card-body">
            <div class="order-thumb"><img src="${item.image}" alt=""></div>
            <div class="order-item-info">
              <strong>${item.name}</strong>
              <span>Size: ${item.size} · Qty: ${item.quantity}</span>
            </div>
            <strong class="order-card-price">${pesos(item.price * item.quantity)}</strong>
          </div>
        `).join("")}
        <div class="order-card-footer cancelled-order-footer">
          <p>${order.reason}</p>
          <div class="order-card-actions">
            <span class="completed-order-total">Total: <strong>${pesos(total)}</strong></span>
          </div>
        </div>
      `;
      ordersList.append(card);
    });
  }

  function renderOrders() {
    ordersList.replaceChildren();
    emptyState.hidden = true;

    if (activeTab === "completed") {
      renderCompletedOrders();
      emptyState.hidden = completedOrders.length > 0;
      return;
    }

    if (activeTab === "cancelled") {
      renderCancelledOrders();
      emptyState.hidden = cancelledOrders.length > 0;
      return;
    }

    if (activeTab !== "ongoing") {
      emptyState.hidden = false;
      return;
    }
    if (!cart.length) {
      emptyState.hidden = false;
      return;
    }

    cart.forEach((item) => {
      const total = item.price * item.quantity;
      const card = document.createElement("article");
      card.className = "order-card";
      card.innerHTML = `
        <div class="order-card-header">
          <strong>BAO-${String(Math.floor(100000 + Math.random() * 900000))}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}</strong>
          <span></span>
          <span class="order-status">To Pay</span>
        </div>
        <div class="order-card-body">
          <div class="order-thumb"><img src="${item.image}" alt=""></div>
          <div class="order-item-info">
            <strong></strong>
            <span>Size: ${item.size || "Standard"} · Qty: ${item.quantity}</span>
          </div>
          <strong class="order-card-price">${pesos(item.price * item.quantity)}</strong>
        </div>
        <div class="order-progress">
          <span class="active">Order slip</span>
          <span>Pay at cashier</span>
          <span>Upload stamped slip</span>
          <span>BAO verification</span>
          <span>Claim item</span>
        </div>
        <div class="order-card-footer">
          <p>Pay at the cashier, then upload a photo of the stamped slip.</p>
          <div class="order-card-actions">
            <strong>Total: ${pesos(total)}</strong>
            <a href="order-slip.html">
              <svg class="slip-document-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 1.75h5l3 3v9.5H4z"></path>
                <path d="M9 1.75v3h3M6 8h4M6 10.5h4"></path>
              </svg>
              Slip
            </a>
            <button type="button" data-cancel-item>Cancel</button>
            <button type="button" class="upload-order" data-upload-order>⬆ Upload stamped slip</button>
          </div>
        </div>
      `;
      card.querySelector(".order-card-header span").textContent = `${dateText}, ${timeText}`;
      card.querySelector(".order-item-info strong").textContent = item.name;
      card.querySelector("[data-cancel-item]").addEventListener("click", () => {
        cart = cart.filter((cartItem) => !(
          cartItem.productId === item.productId
          && cartItem.size === item.size
        ));
        localStorage.setItem("bauExpressCart", JSON.stringify(cart));
        document.querySelector("#ongoing-count").textContent = String(cart.length ? 1 : 0);
        renderOrders();
      });
      card.querySelectorAll("[data-upload-order]").forEach((uploadButton) => {
        uploadButton.addEventListener("click", (event) => {
          event.preventDefault();
          activeUploadCard = card;
          openUploadModal(card.querySelector(".order-card-header strong").textContent);
        });
      });
      ordersList.append(card);
    });
  }

  document.querySelectorAll("[data-order-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-order-tab]").forEach((button) => button.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.orderTab;
      renderOrders();
    });
  });

  document.querySelectorAll("[data-account-view]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-account-view]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      if (button.dataset.accountView === "orders") {
        setAccountView("orders");
      }
      if (button.dataset.accountView === "profile") {
        setAccountView("profile");
      }
      if (button.dataset.accountView === "logout") {
        window.location.href = "entry.html";
      }
    });
  });

  profileEditButton.addEventListener("click", () => {
    if (!isEditingProfile) {
      document.querySelectorAll("[data-profile-value]").forEach((field) => {
        const key = field.dataset.profileValue;
        const input = document.createElement("input");
        input.className = "profile-edit-input";
        input.value = profile[key];
        input.dataset.profileInput = key;
        field.replaceWith(input);
      });
      profileEditButton.textContent = "Save";
      isEditingProfile = true;
      return;
    }

    document.querySelectorAll("[data-profile-input]").forEach((input) => {
      profile[input.dataset.profileInput] = input.value.trim() || defaultProfile[input.dataset.profileInput];
    });
    localStorage.setItem("bauExpressProfile", JSON.stringify(profile));
    document.querySelectorAll("[data-profile-input]").forEach((input) => {
      const field = document.createElement("strong");
      field.dataset.profileValue = input.dataset.profileInput;
      field.textContent = profile[input.dataset.profileInput];
      input.replaceWith(field);
    });
    profileEditButton.textContent = "✎ Edit";
    isEditingProfile = false;
    renderProfile();
  });

  document.querySelectorAll("[data-preferred-size]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPreference = button.dataset.preferredSize;
      document.querySelector("#preference-hint").textContent = "Save to update your preference.";
      renderPreference();
    });
  });

  document.querySelector("#save-preference").addEventListener("click", () => {
    if (!selectedPreference) {
      document.querySelector("#preference-hint").textContent = "Please choose a size first.";
      return;
    }
    localStorage.setItem("bauExpressSizePreference", selectedPreference);
    document.querySelector("#preference-hint").textContent = "Your size preference has been saved.";
    renderPreference();
  });

  renderProfile();
  renderPreference();
  renderOrders();
}

// Entry and account page interactions
const colleges = [
  "ICS - Institute of Computer Studies",
  "Engineering",
  "Psychology",
  "Business Administration",
  "Education",
  "Arts and Sciences",
  "Architecture and Fine Arts",
  "Industrial Technology",
];

const collegeInput = document.querySelector("#college");
const suggestions = document.querySelector("#college-suggestions");
const passwordInputs = [
  document.querySelector("#password"),
  document.querySelector("#confirm-password"),
];
const togglePassword = document.querySelector("#toggle-password");
const createAccountForm = document.querySelector("#create-account-form");
const loginForm = document.querySelector("#login-form");

function closeSuggestions() {
  if (!suggestions || !collegeInput) return;
  suggestions.hidden = true;
  collegeInput.setAttribute("aria-expanded", "false");
}

function renderSuggestions() {
  if (!collegeInput || !suggestions) return;

  const query = collegeInput.value.trim().toLowerCase();
  const matches = colleges.filter((college) =>
    college.toLowerCase().includes(query),
  );

  suggestions.replaceChildren();
  for (const college of matches) {
    const item = document.createElement("li");
    const option = document.createElement("button");
    option.type = "button";
    option.setAttribute("role", "option");
    option.textContent = college;
    option.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      collegeInput.value = college;
      closeSuggestions();
    });
    item.append(option);
    suggestions.append(item);
  }

  const isOpen = matches.length > 0;
  suggestions.hidden = !isOpen;
  collegeInput.setAttribute("aria-expanded", String(isOpen));
}

if (collegeInput && suggestions) {
  collegeInput.addEventListener("input", renderSuggestions);
  collegeInput.addEventListener("focus", renderSuggestions);
  collegeInput.addEventListener("blur", () => {
    window.setTimeout(closeSuggestions, 120);
  });
}

if (togglePassword && passwordInputs.every(Boolean)) {
  togglePassword.addEventListener("click", () => {
    const shouldShow = passwordInputs[0].type === "password";
    for (const input of passwordInputs) {
      input.type = shouldShow ? "text" : "password";
    }
    togglePassword.setAttribute("aria-pressed", String(shouldShow));
    togglePassword.lastElementChild.textContent = shouldShow
      ? "Hide password"
      : "Show password";
  });
}

if (createAccountForm) {
  createAccountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const password = document.querySelector("#password");
    const confirmation = document.querySelector("#confirm-password");
    confirmation.setCustomValidity(
      password.value === confirmation.value
        ? ""
        : "Passwords do not match.",
    );
    if (!event.currentTarget.reportValidity()) {
      return;
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "all items.html";
  });
}
