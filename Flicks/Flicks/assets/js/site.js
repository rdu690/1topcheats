(function () {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMain = document.querySelector("[data-nav-main]");
  if (navToggle && navMain) {
    navToggle.addEventListener("click", () => {
      navMain.classList.toggle("is-open");
      const open = navMain.classList.contains("is-open");
      navToggle.setAttribute("aria-expanded", open);
    });
    navMain.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMain.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const onlineEl = document.querySelector("[data-online-count]");
  if (onlineEl) {
    let n = 1235 + Math.floor(Math.random() * 25);
    const fmt = (x) => x.toLocaleString("en-US");
    onlineEl.textContent = fmt(n);
    setInterval(() => {
      n += Math.floor(Math.random() * 7) - 3;
      n = Math.max(1100, Math.min(1500, n));
      onlineEl.textContent = fmt(n);
    }, 4000);
  }

  const previewModal = document.querySelector("[data-preview-modal]");
  const previewImg = document.querySelector("[data-preview-modal-img]");
  document.querySelectorAll("[data-preview-src]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const src = btn.getAttribute("data-preview-src");
      const alt = btn.getAttribute("data-preview-alt") || "Preview";
      if (previewModal && previewImg && src) {
        previewImg.src = src;
        previewImg.alt = alt;
        previewModal.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
    });
  });
  previewModal?.querySelectorAll("[data-preview-close]").forEach((el) => {
    el.addEventListener("click", () => {
      previewModal.classList.remove("is-open");
      document.body.style.overflow = "";
    });
  });
  previewModal?.addEventListener("click", (e) => {
    if (e.target === previewModal) {
      previewModal.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  });

  const particles = document.querySelector("[data-particles]");
  if (particles) {
    const count = 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 18}s`;
      p.style.animationDuration = `${14 + Math.random() * 12}s`;
      particles.appendChild(p);
    }
  }

  const cartKey = "topcheats_cart";
  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(cartKey)) || [];
    } catch {
      return [];
    }
  }
  function writeCart(items) {
    localStorage.setItem(cartKey, JSON.stringify(items));
    updateCartUi();
  }

  const drawer = document.querySelector("[data-cart-drawer]");
  const openBtns = document.querySelectorAll("[data-cart-open]");
  const closeBtns = document.querySelectorAll("[data-cart-close]");
  const cartBody = document.querySelector("[data-cart-body]");
  const cartBadge = document.querySelector("[data-cart-count]");

  function updateCartUi() {
    const items = readCart();
    if (cartBadge) {
      cartBadge.textContent = String(items.length);
      cartBadge.style.display = items.length ? "block" : "none";
    }
    if (!cartBody) return;
    if (!items.length) {
      cartBody.innerHTML = '<p class="drawer__empty">Your cart is empty.</p>';
      return;
    }
    cartBody.innerHTML = items
      .map(
        (it) => `<div class="cart-line" data-id="${escapeAttr(it.id)}">
        <div><strong>${escapeHtml(it.name)}</strong><br><span class="text-muted" style="color:#888;font-size:0.8rem">${escapeHtml(it.license)}</span></div>
        <div style="margin-left:auto;font-weight:800;color:var(--neon)">${escapeHtml(it.price)}</div>
      </div>`
      )
      .join("");
    cartBody.querySelectorAll(".cart-line").forEach((line) => {
      line.addEventListener("dblclick", () => {
        const id = line.getAttribute("data-id");
        writeCart(readCart().filter((x) => x.id !== id));
      });
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, "&#39;");
  }

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
    updateCartUi();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  openBtns.forEach((b) => b.addEventListener("click", openDrawer));
  closeBtns.forEach((b) => b.addEventListener("click", closeDrawer));
  drawer?.querySelector("[data-cart-backdrop]")?.addEventListener("click", closeDrawer);

  document.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.getAttribute("data-product-id") || btn.getAttribute("data-add-cart");
      const name = btn.getAttribute("data-product-name") || "Product";
      const price = btn.getAttribute("data-product-price") || "$0";
      const selectedOpt = document.querySelector(`[data-license-group="${id}"] .license-opt.is-selected`);
      const license =
        selectedOpt?.textContent?.trim() || btn.getAttribute("data-license") || "1 Month";
      const priceFromLicense = selectedOpt?.getAttribute("data-price");
      const price = priceFromLicense || btn.getAttribute("data-product-price") || "$0";
      const items = readCart();
      if (!items.some((x) => x.id === id)) {
        items.push({ id, name, price, license });
        writeCart(items);
      }
      openDrawer();
    });
  });

  document.querySelectorAll("[data-license-group]").forEach((group) => {
    group.querySelectorAll(".license-opt").forEach((opt) => {
      opt.addEventListener("click", () => {
        group.querySelectorAll(".license-opt").forEach((o) => o.classList.remove("is-selected"));
        opt.classList.add("is-selected");
      });
    });
    const first = group.querySelector(".license-opt");
    if (first && !group.querySelector(".license-opt.is-selected")) first.classList.add("is-selected");
  });

  updateCartUi();

  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });
})();
