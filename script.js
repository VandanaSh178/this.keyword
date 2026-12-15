const cart = {
  items: [],
  total: 0,

  addItem(name, price) {
    if (!name || !Number.isFinite(price) || price < 0) return;
    this.items.push({ name, price });
    this.renderCart();
  },

  removeItem(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) return;
    this.items.splice(index, 1);
    this.renderCart();
  },

  renderCart() {
    const list = document.getElementById("cart-list");
    const totalEl = document.getElementById("total");
    if (!list || !totalEl) return;

    this.total = this.items.reduce((sum, item) => sum + item.price, 0);
    const fragment = document.createDocumentFragment();

    this.items.forEach((item, index) => {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = `${item.name} - $${item.price.toFixed(2)}`;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", `Remove ${item.name} from cart`);
      removeButton.addEventListener("click", () => this.removeItem(index));

      li.append(label, " ", removeButton);
      fragment.appendChild(li);
    });

    list.replaceChildren(fragment);
    totalEl.textContent = this.total.toFixed(2);
  }
};

// The event handler's "this" value is the button that was clicked.
document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const product = this.closest(".product");
    const name = product?.querySelector("h3")?.textContent?.trim();
    const priceText = product?.querySelector("p")?.textContent?.replace("$", "").trim();
    const price = Number(priceText);

    if (!name || priceText === undefined || !Number.isFinite(price) || price < 0) {
      return;
    }

    cart.addItem(name, price);
  });
});

cart.renderCart();
