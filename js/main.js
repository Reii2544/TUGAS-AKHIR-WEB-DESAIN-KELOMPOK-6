(() => {
  const path = location.pathname.split("/").pop() || "index.html";
  const pages = [
    ["Beranda", "index.html"],
    ["Layanan", "services.html"],
    ["Tim barber", "stylists.html"],
  ];
  document.querySelector("#site-header").innerHTML =
    `<header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html"><span class="brand-mark">C</span>Cut & Co.</a><button class="menu-toggle" aria-label="Buka navigasi" aria-expanded="false">☰</button><nav class="nav-links">${pages.map(([name, url]) => `<a href="${url}" ${path === url ? 'aria-current="page"' : ""}>${name}</a>`).join("")}<a class="nav-book" href="booking.html">Atur jadwal ↗</a></nav></div></header>`;
  document.querySelector("#site-footer").innerHTML =
    `<footer class="site-footer"><div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">C</span>Cut & Co.</a><p>Potongan yang pas, suasana nyaman. Sampai jumpa di barbershop.</p></div><div class="footer-col"><h4>LOKASI</h4><p>Jl. Senopati No. 18<br>Jakarta Selatan, Indonesia</p><a href="mailto:hello@cutandco.id">Hubungi kami</a></div><div class="footer-col"><h4>JAM BUKA</h4><p>Selasa–Minggu · 10.00–20.00</p><p>Senin · Kami tutup</p></div><div class="footer-bottom">© 2025 Cut & Co. Sampai ketemu lagi.</div></footer>`;
  document.querySelector(".menu-toggle")?.addEventListener("click", (e) => {
    const nav = document.querySelector(".nav-links"),
      open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  const serviceCard = (s) =>
    `<article class="service-card"><img src="${s.image}" alt="${s.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80'"><div class="service-info"><div class="service-meta"><h3>${s.name}</h3><span class="price">${formatPrice(s.price)}</span></div><p>${s.description}</p><div class="service-foot"><span>${s.duration} menit</span><a href="booking.html" data-book-service="${s.id}">Pilih layanan ↗</a></div></div></article>`;
  const stylistCard = (s) =>
    `<article class="stylist-card"><img src="${s.image}" alt="${s.name}" loading="lazy"><div class="stylist-info"><h3>${s.name}</h3><p class="specialty">${s.specialty}</p><div class="stylist-bottom"><span>${s.experience}</span><span class="rating">★ ${s.rating}</span></div><a class="stylist-select" href="booking.html" data-book-stylist="${s.id}">Pilih barber ↗</a></div></article>`;
  const featured = document.querySelector("#featured-services");
  if (featured)
    featured.innerHTML = SERVICES.slice(0, 3).map(serviceCard).join("");
  const team = document.querySelector("#featured-stylists");
  if (team) team.innerHTML = STYLISTS.slice(0, 3).map(stylistCard).join("");
  const catalog = document.querySelector("#service-catalog");
  if (catalog) {
    const filters = document.querySelector("#service-filters"),
      labels = {
        All: "Semua",
        Hair: "Rambut",
        Beard: "Jenggot",
        Combo: "Paket",
      };
    const categories = ["All", ...new Set(SERVICES.map((s) => s.category))];
    filters.innerHTML = categories
      .map(
        (c, i) =>
          `<button class="filter-button ${i === 0 ? "active" : ""}" data-category="${c}">${labels[c] || c}</button>`,
      )
      .join("");
    const render = (c) =>
      (catalog.innerHTML = SERVICES.filter(
        (s) => c === "All" || s.category === c,
      )
        .map(serviceCard)
        .join(""));
    render("All");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filters.querySelector(".active").classList.remove("active");
      b.classList.add("active");
      render(b.dataset.category);
    });
  }
  const stylistCatalog = document.querySelector("#stylist-catalog");
  if (stylistCatalog)
    stylistCatalog.innerHTML = STYLISTS.map(stylistCard).join("");
  document.addEventListener("click", (e) => {
    const service = e.target.closest("[data-book-service]"),
      stylist = e.target.closest("[data-book-stylist]");
    if (service)
      sessionStorage.setItem(
        "cutco-prefill-service",
        service.dataset.bookService,
      );
    if (stylist)
      sessionStorage.setItem(
        "cutco-prefill-stylist",
        stylist.dataset.bookStylist,
      );
  });
  const confirmation = document.querySelector("#confirmation-content");
  if (confirmation) {
    let booking;
    try {
      booking = JSON.parse(
        localStorage.getItem("cutco-confirmation") || "null",
      );
    } catch {}
    if (!booking) {
      confirmation.innerHTML = `<div class="confirmation-empty"><span class="eyebrow">BELUM ADA JADWAL</span><h1>Belum ada jadwal<br><em>yang kamu pilih.</em></h1><p>Sudah siap? Pilih layanan dan waktu yang pas buat kamu.</p><a class="button button-dark" href="booking.html">Atur jadwal ↗</a></div>`;
    } else {
      const s = SERVICES.find((x) => x.id === booking.service),
        stylist = STYLISTS.find((x) => x.id === booking.stylist),
        date = new Date(`${booking.date}T12:00:00`).toLocaleDateString(
          "id-ID",
          { weekday: "long", month: "long", day: "numeric", year: "numeric" },
        ),
        safe = (value) =>
          String(value || "").replace(
            /[&<>"']/g,
            (c) =>
              ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
              })[c],
          );
      confirmation.innerHTML = `<span class="success-mark">✓</span><h1>Jadwal kamu<br><em>sudah beres.</em></h1><p>${safe(booking.customer.name)}, jadwalmu sudah dikonfirmasi. Kami tunggu kedatanganmu di Cut & Co.</p><span class="booking-code">${safe(booking.code)}</span><span class="confirmation-status">Terkonfirmasi</span><div class="confirmation-details"><div class="summary-line"><span>Nama</span><strong>${safe(booking.customer.name)}</strong></div><div class="summary-line"><span>Layanan</span><strong>${safe(s?.name)}</strong></div><div class="summary-line"><span>Barber</span><strong>${safe(stylist?.name)}</strong></div><div class="summary-line"><span>Tanggal & jam</span><strong>${date} · ${safe(booking.time)}</strong></div><div class="summary-line"><span>Durasi</span><strong>${s?.duration || "—"} menit</strong></div><div class="summary-line"><span>Total</span><strong>${s ? formatPrice(s.price) : "—"}</strong></div></div><div class="confirmation-actions"><a class="button button-dark" href="index.html">Kembali ke beranda</a><button class="button button-outline" type="button" id="print-booking">Cetak detail jadwal</button></div>`;
      document
        .querySelector("#print-booking")
        .addEventListener("click", () => window.print());
    }
  }
})();
