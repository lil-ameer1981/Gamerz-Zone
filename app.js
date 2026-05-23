const products = [
  {
    id: "gta-v-disc",
    name: "Grand Theft Auto V",
    category: "Game CDs",
    price: 28,
    stock: 41,
    tag: "Action",
    platform: "PS5 / PS4",
    format: "Physical CD",
    desc: "Open-world crime, online crews, and a forever-popular shelf staple.",
    colors: ["#0070d1", "#1faa8c", "#ffffff"],
    kind: "disc",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a5/Grand_Theft_Auto_V.png/250px-Grand_Theft_Auto_V.png",
  },
  {
    id: "ea-fc-26",
    name: "EA Sports FC 26",
    category: "Game CDs",
    price: 72,
    stock: 24,
    tag: "Football",
    platform: "PS5",
    format: "New release",
    desc: "Current-season football with updated squads, kits, and match modes.",
    colors: ["#003791", "#a363d9", "#ffffff"],
    kind: "disc",
    image: "https://drop-assets.ea.com/images/1tOl88hpcYLXlI70e4DwGy/2efda409657e970c18c40f08a06aebe9/ICONS_Edition_Cover_Final_16x9.png",
  },
  {
    id: "fifa-23",
    name: "FIFA 23",
    category: "Game CDs",
    price: 34,
    stock: 19,
    tag: "Football",
    platform: "PS4 / PS5",
    format: "Physical CD",
    desc: "The final FIFA-branded era, still a strong couch-tournament pick.",
    colors: ["#e83287", "#0070d1", "#ffffff"],
    kind: "disc",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a6/FIFA_23_Cover.jpg/250px-FIFA_23_Cover.jpg",
  },
  {
    id: "pes-2021",
    name: "PES 2021 Season Update",
    category: "Game CDs",
    price: 26,
    stock: 13,
    tag: "Football",
    platform: "PS4",
    format: "Physical CD",
    desc: "A fan-favorite Pro Evolution Soccer release for gameplay purists.",
    colors: ["#1faa8c", "#003791", "#ffffff"],
    kind: "disc",
    image: "https://www.mobygames.com/images/covers/l/700765-efootball-pes-2021-season-update-standard-edition-playstation-4-front-cover.jpg",
  },
  {
    id: "nfs-most-wanted",
    name: "Need for Speed Most Wanted",
    category: "Game CDs",
    price: 38,
    stock: 8,
    tag: "Classic",
    platform: "PS2 / PC",
    format: "Classic disc",
    desc: "Street racing, blacklist runs, police chases, and pure nostalgia.",
    colors: ["#111111", "#e8c547", "#ffffff"],
    kind: "classic",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Need_for_Speed_Most_Wanted_Box_Art.jpg/250px-Need_for_Speed_Most_Wanted_Box_Art.jpg",
  },
  {
    id: "gta-san-andreas",
    name: "GTA San Andreas",
    category: "Game CDs",
    price: 32,
    stock: 10,
    tag: "Classic",
    platform: "PS2 / PC",
    format: "Classic disc",
    desc: "The old-school open-world legend every classic shelf needs.",
    colors: ["#1faa8c", "#111111", "#ffffff"],
    kind: "classic",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c4/GTASABOX.jpg/250px-GTASABOX.jpg",
  },
  {
    id: "winning-eleven-08",
    name: "Winning Eleven 08",
    category: "Game CDs",
    price: 24,
    stock: 6,
    tag: "Classic",
    platform: "PS2",
    format: "Classic disc",
    desc: "Retro football nights, iconic teams, and simple multiplayer chaos.",
    colors: ["#0070d1", "#e83287", "#ffffff"],
    kind: "classic",
    image: "https://www.mobygames.com/images/covers/l/143085-pes-2008-pro-evolution-soccer-windows-front-cover.jpg",
  },
  {
    id: "cod-black-ops-7",
    name: "Call of Duty: Black Ops 7",
    category: "Game CDs",
    price: 78,
    stock: 17,
    tag: "Shooter",
    platform: "PS5",
    format: "New release",
    desc: "A premium shooter listing for launch-day pickup and preorders.",
    colors: ["#111111", "#e83287", "#ffffff"],
    kind: "disc",
    image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co8zzc.jpg",
  },
  {
    id: "ps5-slim-disc",
    name: "PlayStation 5 Slim Disc Console",
    category: "Consoles",
    price: 499,
    stock: 12,
    tag: "Disc drive",
    platform: "PS5",
    format: "Console",
    desc: "Compact PS5 console bundle for players who still buy physical games.",
    colors: ["#f5f7fb", "#0070d1", "#111111"],
    kind: "console",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/PlayStation%205%20and%20DualSense.jpg?width=700",
  },
  {
    id: "ps5-pro",
    name: "PlayStation 5 Pro Console",
    category: "Consoles",
    price: 699,
    stock: 7,
    tag: "Performance",
    platform: "PS5",
    format: "Console",
    desc: "High-end console option for sharper visuals and premium setups.",
    colors: ["#ffffff", "#003791", "#111111"],
    kind: "console",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Playstation%205.jpg?width=700",
  },
  {
    id: "xbox-series-x",
    name: "Xbox Series X",
    category: "Consoles",
    price: 499,
    stock: 9,
    tag: "4K",
    platform: "Xbox",
    format: "Console",
    desc: "A powerful current-gen console for Game Pass and cross-platform play.",
    colors: ["#111111", "#1faa8c", "#ffffff"],
    kind: "console",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Xbox%20Series%20%28X%29.jpg?width=700",
  },
  {
    id: "zone-pc-4070",
    name: "GZ Phantom RTX 4070 Gaming PC",
    category: "Gaming PCs",
    price: 1399,
    stock: 5,
    tag: "RTX build",
    platform: "Windows",
    format: "Tower PC",
    desc: "1440p-ready tower with RGB cooling, 32GB RAM, and fast NVMe storage.",
    colors: ["#111111", "#0070d1", "#a363d9"],
    kind: "pc",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Computex%202018%2C%20Gaming%20PC.jpg?width=900",
  },
  {
    id: "zone-pc-starter",
    name: "GZ Starter Esports PC",
    category: "Gaming PCs",
    price: 849,
    stock: 11,
    tag: "Esports",
    platform: "Windows",
    format: "Tower PC",
    desc: "A clean starter rig for FC, Valorant, Fortnite, and schoolwork after.",
    colors: ["#ffffff", "#1faa8c", "#111111"],
    kind: "pc",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gaming%20PC%20setup.jpg?width=900",
  },
  {
    id: "dual-gamepad",
    name: "DualSense Wireless Controller",
    category: "Accessories",
    price: 74,
    stock: 32,
    tag: "Game pad",
    platform: "PS5 / PC",
    format: "Controller",
    desc: "Haptic feedback, adaptive triggers, and a familiar modern controller feel.",
    colors: ["#ffffff", "#0070d1", "#e83287"],
    kind: "pad",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Playstation%20DualSense%20Controller.png?width=800",
  },
  {
    id: "pulse-headset",
    name: "Pulse Elite Wireless Headset",
    category: "Accessories",
    price: 149,
    stock: 15,
    tag: "Audio",
    platform: "PS5 / PC",
    format: "Headset",
    desc: "Wireless audio for party chat, ranked comms, and late-night sessions.",
    colors: ["#111111", "#0070d1", "#ffffff"],
    kind: "headset",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RGB%20gaming%20headset%20on%20desk%20with%20ambient%20lighting.jpg?width=700",
  },
  {
    id: "rgb-chair",
    name: "GZ Recline Gaming Chair",
    category: "Setup Gear",
    price: 219,
    stock: 18,
    tag: "Comfort",
    platform: "Setup",
    format: "Chair",
    desc: "Tall-back chair with lumbar support for long story modes and tournaments.",
    colors: ["#003791", "#ffffff", "#1faa8c"],
    kind: "gear",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gaming%20chair.jpg?width=700",
  },
  {
    id: "blue-ray-glasses",
    name: "Blue-Light Gaming Glasses",
    category: "Setup Gear",
    price: 29,
    stock: 44,
    tag: "Eye care",
    platform: "Setup",
    format: "Glasses",
    desc: "Lightweight lenses for long sessions, study breaks, and stream nights.",
    colors: ["#0070d1", "#ffffff", "#111111"],
    kind: "gear",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Computer%20glasses.jpg?width=700",
  },
  {
    id: "thumb-grips",
    name: "Precision Thumb Grip Pack",
    category: "Accessories",
    price: 12,
    stock: 87,
    tag: "Control",
    platform: "PS / Xbox",
    format: "Thumb pads",
    desc: "Raised and concave stick caps for better grip during sweaty matches.",
    colors: ["#e83287", "#1faa8c", "#ffffff"],
    kind: "pad",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/DualSense%20Wireless%20Controller%20Cobalt%20Blue.jpg?width=700",
  },
  {
    id: "wallet-card",
    name: "Gaming Wallet Gift Card",
    category: "Digital Cards",
    price: 50,
    stock: 999,
    tag: "Instant",
    platform: "Multi-store",
    format: "Digital code",
    desc: "Top up wallets for add-ons, battle passes, subscriptions, and DLC.",
    colors: ["#003791", "#0070d1", "#ffffff"],
    kind: "card",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/PlayStation%20Store%20gift%20card.jpg?width=700",
  },
];

const state = {
  filter: "all",
  search: "",
  sort: "featured",
  cart: [],
};

const productGrid = document.querySelector("#productGrid");
const productHeading = document.querySelector("#productHeading");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const cartButton = document.querySelector("#cartButton");
const cartDrawer = document.querySelector("#cartDrawer");
const closeCart = document.querySelector("#closeCart");
const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartSubtotal = document.querySelector("#cartSubtotal");

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getVisibleProducts() {
  const query = state.search.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesFilter = state.filter === "all" || product.category === state.filter;
    const matchesSearch = [
      product.name,
      product.category,
      product.tag,
      product.platform,
      product.format,
      product.desc,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);

    return matchesFilter && matchesSearch;
  });

  if (state.sort === "price-low") {
    visible = [...visible].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-high") {
    visible = [...visible].sort((a, b) => b.price - a.price);
  } else if (state.sort === "stock") {
    visible = [...visible].sort((a, b) => a.stock - b.stock);
  }

  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productHeading.textContent = state.filter === "all" ? "All products" : state.filter;

  if (!visible.length) {
    productGrid.innerHTML = `<p class="cart-empty">No products match that search.</p>`;
    return;
  }

  productGrid.innerHTML = visible
    .map(
      (product) => `
        <article class="product-card">
          <div
            class="product-art art-${product.kind}"
            style="--art-a: ${product.colors[0]}; --art-b: ${product.colors[1]}; --art-c: ${product.colors[2]}"
            aria-hidden="true"
          >
            <img src="${product.image}" alt="" loading="lazy" onerror="this.remove()" />
            <span>${product.category === "Game CDs" ? "CD" : product.format}</span>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="pill">${product.category}</span>
              <span class="pill">${product.platform}</span>
              <span class="pill">${product.stock} left</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <div class="buy-row">
              <div>
                <strong>${money(product.price)}</strong>
                <small>${product.format}</small>
              </div>
              <button type="button" data-add="${product.id}">Add</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function addToCart(productId) {
  const found = products.find((product) => product.id === productId);
  const existing = state.cart.find((item) => item.id === productId);

  if (!found) return;

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...found, qty: 1 });
  }

  renderCart();
  openCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartSubtotal.textContent = money(subtotal);
  cartEmpty.hidden = state.cart.length > 0;

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <article class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <span>${item.qty} x ${money(item.price)} - ${item.format}</span>
          </div>
          <strong>${money(item.price * item.qty)}</strong>
        </article>
      `,
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    state.filter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) closeCartDrawer();
});

renderProducts();
renderCart();
