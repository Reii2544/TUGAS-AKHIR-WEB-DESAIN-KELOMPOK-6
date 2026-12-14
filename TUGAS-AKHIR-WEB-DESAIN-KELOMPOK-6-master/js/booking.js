(() => {
  const stepRoot = document.querySelector("#booking-step");
  if (!stepRoot) return;
  const KEY = "cutco-booking-draft",
    BOOKINGS = "cutco-bookings",
    steps = ["Layanan", "Barber", "Jadwal", "Data kamu"];
  const readBookings = () => {
      try {
        const data = JSON.parse(localStorage.getItem(BOOKINGS) || "[]");
        return Array.isArray(data) ? data : [];
      } catch {
        return [];
      }
    },
    monthNames = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
  let state = {
    service: null,
    stylist: null,
    date: "",
    time: "",
    customer: { name: "", phone: "", email: "", notes: "" },
    ...JSON.parse(localStorage.getItem(KEY) || "{}"),
  };
  let step = 0,
    month = new Date();
  month.setDate(1);
  const save = () => localStorage.setItem(KEY, JSON.stringify(state)),
    getService = () => SERVICES.find((s) => s.id === state.service),
    getStylist = () => STYLISTS.find((s) => s.id === state.stylist),
    escapeHTML = (s) =>
      String(s || "").replace(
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
  function summary() {
    const s = getService(),
      b = getStylist(),
      date = state.date
        ? new Date(`${state.date}T12:00:00`).toLocaleDateString("id-ID", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })
        : "Pilih tanggal";
    document.querySelector("#booking-summary-content").innerHTML =
      `<div class="summary-line"><span>Layanan</span><strong>${s?.name || "Pilih layanan"}</strong></div><div class="summary-line"><span>Barber</span><strong>${b?.name || "Pilih barber"}</strong></div><div class="summary-line"><span>Jadwal</span><strong>${state.date ? `${date} · ${state.time || "Pilih jam"}` : "Pilih tanggal"}</strong></div><div class="summary-line"><span>Durasi</span><strong>${s ? `${s.duration} menit` : "—"}</strong></div><div class="summary-line"><span>Total</span><strong>${s ? formatPrice(s.price) : "—"}</strong></div>`;
  }
  function render() {
    document.querySelector("#booking-progress").innerHTML = steps
      .map(
        (s, i) =>
          `<div class="progress-item ${i <= step ? "active" : ""}">${String(i + 1).padStart(2, "0")} &nbsp; ${s}</div>`,
      )
      .join("");
    document.querySelector("#previous-step").style.visibility = step
      ? "visible"
      : "hidden";
    document.querySelector("#next-step").innerHTML =
      step === 3
        ? "Selesaikan jadwal <span>↗</span>"
        : "Lanjutkan <span>→</span>";
    let html = "";
    if (step === 0)
      html = `<h2 class="step-title">Pilih gaya yang kamu suka.</h2><p class="step-hint">Tentukan layanan, lalu kami siapkan sisanya.</p><div class="booking-options">${SERVICES.map((s) => `<button class="choice-card ${state.service === s.id ? "selected" : ""}" data-service="${s.id}"><img src="${s.image}" alt="${s.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80'"><span class="choice-info"><strong>${s.name}</strong><small>${s.duration} menit</small></span><span class="choice-price">${formatPrice(s.price)}</span></button>`).join("")}</div>`;
    if (step === 1)
      html = `<h2 class="step-title">Pilih barber pilihanmu.</h2><p class="step-hint">Lihat keahlian mereka, lalu pilih yang cocok dengan gayamu.</p><div class="booking-options">${STYLISTS.map((s) => `<button class="choice-card stylist-choice ${state.stylist === s.id ? "selected" : ""}" data-stylist="${s.id}"><img src="${s.image}" alt=""><span class="choice-info"><strong>${s.name}</strong><small>${s.specialty}</small></span><span class="choice-price">★ ${s.rating}</span></button>`).join("")}</div>`;
    if (step === 2) html = scheduleHTML();
    if (step === 3)
      html = `<h2 class="step-title">Sedikit info tentang kamu.</h2><p class="step-hint">Isi detail ini agar kami bisa mengonfirmasi jadwalmu.</p><form class="details-form" id="customer-form"><div class="form-field"><label for="customer-name">Nama lengkap *</label><input id="customer-name" name="name" autocomplete="name" required value="${escapeHTML(state.customer.name)}"></div><div class="form-field"><label for="customer-phone">Nomor telepon *</label><input id="customer-phone" name="phone" type="tel" autocomplete="tel" pattern="[0-9+() .-]{8,20}" required value="${escapeHTML(state.customer.phone)}"></div><div class="form-field full"><label for="customer-email">Email *</label><input id="customer-email" name="email" type="email" autocomplete="email" required value="${escapeHTML(state.customer.email)}"></div><div class="form-field full"><label for="customer-notes">Ada yang perlu kami tahu? <span class="muted">(opsional)</span></label><textarea id="customer-notes" name="notes">${escapeHTML(state.customer.notes)}</textarea></div></form><div class="notice" role="status"></div>`;
    stepRoot.innerHTML = html;
    summary();
  }
  function scheduleHTML() {
    const y = month.getFullYear(),
      m = month.getMonth(),
      first = new Date(y, m, 1).getDay(),
      days = new Date(y, m + 1, 0).getDate(),
      today = new Date();
    today.setHours(0, 0, 0, 0);
    let cells = Array(first).fill("<span></span>");
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d),
        iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        disabled = date < today || date.getDay() === 1;
      cells.push(
        `<button type="button" data-date="${iso}" class="${state.date === iso ? "selected" : ""}" ${disabled ? "disabled" : ""}>${d}</button>`,
      );
    }
    const busy = state.date ? busyTimes(state.date) : [];
    return `<h2 class="step-title">Kapan kamu bisa datang?</h2><p class="step-hint">Pilih hari dan jam yang paling pas.</p><div class="schedule-grid"><div><span class="field-label">PILIH TANGGAL</span><div class="calendar"><div class="calendar-head"><button type="button" data-month="-1" aria-label="Bulan sebelumnya">‹</button><strong>${monthNames[m]} ${y}</strong><button type="button" data-month="1" aria-label="Bulan berikutnya">›</button></div><div class="calendar-grid">${["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => `<span>${d}</span>`).join("")}${cells.join("")}</div></div></div><div><span class="field-label">PILIH JAM</span><div class="time-grid">${TIMES.map((t) => `<button class="time-slot ${state.time === t ? "selected" : ""}" type="button" data-time="${t}" ${busy.includes(t) ? "disabled" : ""}>${t}</button>`).join("")}</div><p class="step-hint" style="margin-top:10px">Jam yang sudah dipesan tidak bisa dipilih.</p></div></div>`;
  }
  function busyTimes(date) {
    return readBookings()
      .filter((b) => b.date === date && b.stylist === state.stylist)
      .map((b) => b.time);
  }
  stepRoot.addEventListener("click", (e) => {
    const s = e.target.closest("[data-service]"),
      b = e.target.closest("[data-stylist]"),
      d = e.target.closest("[data-date]"),
      t = e.target.closest("[data-time]"),
      m = e.target.closest("[data-month]");
    if (s) {
      state.service = s.dataset.service;
      state.stylist = null;
      save();
      render();
    }
    if (b) {
      state.stylist = b.dataset.stylist;
      state.date = "";
      state.time = "";
      save();
      render();
    }
    if (m) {
      month.setMonth(month.getMonth() + Number(m.dataset.month));
      render();
    }
    if (d) {
      state.date = d.dataset.date;
      state.time = "";
      save();
      render();
    }
    if (t && !t.disabled) {
      state.time = t.dataset.time;
      save();
      render();
    }
  });
  stepRoot.addEventListener("input", (e) => {
    if (e.target.closest("#customer-form")) {
      state.customer = Object.fromEntries(
        new FormData(document.querySelector("#customer-form")),
      );
      save();
    }
  });
  document.querySelector("#previous-step").addEventListener("click", () => {
    if (step > 0) {
      step--;
      render();
    }
  });
  document.querySelector("#next-step").addEventListener("click", () => {
    if (step === 0 && !getService())
      return showError("Pilih layanan dulu, ya.");
    if (step === 1 && !getStylist())
      return showError("Pilih barber yang cocok buat kamu.");
    if (step === 2 && (!state.date || !state.time))
      return showError("Pilih tanggal dan jam yang pas buat kamu.");
    if (step === 3) {
      const form = document.querySelector("#customer-form");
      if (!form.reportValidity()) return;
      state.customer = Object.fromEntries(new FormData(form));
      if (!/^[0-9+() .-]{8,20}$/.test(state.customer.phone))
        return showError("Nomor teleponnya belum pas. Coba cek lagi, ya.");
      const bookings = readBookings();
      if (busyTimes(state.date).includes(state.time))
        return showError(
          "Jam ini baru saja dipesan. Pilih jam lain, ya.",
        );
      const booking = {
        ...state,
        code: `CC-${Date.now().toString().slice(-7)}`,
        status: "Terkonfirmasi",
        createdAt: new Date().toISOString(),
      };
      bookings.push(booking);
      localStorage.setItem(BOOKINGS, JSON.stringify(bookings));
      localStorage.setItem("cutco-confirmation", JSON.stringify(booking));
      localStorage.removeItem(KEY);
      location.href = "confirmation.html";
      return;
    }
    step++;
    render();
  });
  function showError(message) {
    const box = stepRoot.querySelector(".notice");
    if (box) {
      box.textContent = message;
      box.setAttribute("role", "alert");
    } else {
      let n = document.createElement("p");
      n.className = "notice";
      n.setAttribute("role", "alert");
      n.textContent = message;
      stepRoot.append(n);
    }
  }
  if (sessionStorage.getItem("cutco-prefill-service")) {
    state.service = sessionStorage.getItem("cutco-prefill-service");
    sessionStorage.removeItem("cutco-prefill-service");
    save();
  }
  if (sessionStorage.getItem("cutco-prefill-stylist")) {
    state.stylist = sessionStorage.getItem("cutco-prefill-stylist");
    sessionStorage.removeItem("cutco-prefill-stylist");
    step = 1;
    save();
  }
  render();
})();
