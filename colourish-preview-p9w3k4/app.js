(() => {
  if (!document.getElementById("grid-lineart")) return;
  const DIFF_META = {
    bold: {
      label: "Bold & Easy",
      badgeClass: "badge-bold",
      hint: "Thick lines · Large open shapes (~2–4 hrs)",
      shortNote: "Extra-thick outlines with large open areas for relaxing marker or pencil sessions.",
    },
    medium: {
      label: "Medium",
      badgeClass: "badge-medium",
      hint: "Classic line weight · Balanced detail (~5–8 hrs)",
      shortNote: "Classic adult coloring balance with playful patterns, plants, and cozy little details.",
    },
    detailed: {
      label: "Detailed",
      badgeClass: "badge-detailed",
      hint: "Fine linework · Intricate patterns (12+ hrs)",
      shortNote: "Museum-grade fine-line botanicals, patterned textiles, and intricate detail.",
    },
  };

  const SCENES = {
    parlour: {
      title: "The Velvet Parlour",
      tagline: "Vintage sofa, patterned cushions & leafy potted plants.",
      description:
        "A cosy vintage parlour scene: a plush tufted sofa piled with patterned cushions, leafy houseplants, stacked books, and a fringed rug, full of inviting areas to colour.",
      colored: { webp: "assets/crew1-pencil.webp?v=7b", jpg: "assets/crew1-pencil.jpg?v=7b" },
      acrylic: { webp: "assets/crew1-acrylic.webp?v=7b", jpg: "assets/crew1-acrylic.jpg?v=7b" },
      lineByDiff: {
        bold: { webp: "assets/crew1-bold-line.webp?v=1", jpg: "assets/crew1-bold-line.jpg?v=1" },
        medium: { webp: "assets/crew1-medium-line.webp?v=1", jpg: "assets/crew1-medium-line.jpg?v=1" },
        detailed: { webp: "assets/crew1-detailed-line.webp?v=1", jpg: "assets/crew1-detailed-line.jpg?v=1" },
      },
      hasDistinctLinePerDiff: true,
    },
    rooftop: {
      title: "Midnight Rooftop",
      tagline: "Brick ledge, crescent moon, string lights & chimney pots.",
      description:
        "A warm brick city rooftop ledge beneath a glowing crescent moon, twinkling stars and fluffy clouds, with terracotta chimney pots, string lights, and potted rooftop herbs.",
      colored: { webp: "assets/crew2-pencil.webp?v=7b", jpg: "assets/crew2-pencil.jpg?v=7b" },
      acrylic: { webp: "assets/crew2-acrylic.webp?v=7b", jpg: "assets/crew2-acrylic.jpg?v=7b" },
      lineByDiff: {
        bold: { webp: "assets/crew2-line.webp?v=1", jpg: "assets/crew2-line.jpg?v=1" },
        medium: { webp: "assets/crew2-line.webp?v=1", jpg: "assets/crew2-line.jpg?v=1" },
        detailed: { webp: "assets/crew2-line.webp?v=1", jpg: "assets/crew2-line.jpg?v=1" },
      },
      hasDistinctLinePerDiff: false,
    },
    greenhouse: {
      title: "Sunday Greenhouse",
      tagline: "Sunlit glasshouse, monstera leaves, teacups & a woven basket.",
      description:
        "A quiet Sunday morning inside a conservatory greenhouse: big monstera and fern leaves, hanging plants, a wooden potting bench with a teapot and teacups, and a woven basket.",
      colored: { webp: "assets/crew3-pencil.webp?v=7b", jpg: "assets/crew3-pencil.jpg?v=7b" },
      acrylic: { webp: "assets/crew3-acrylic.webp?v=7b", jpg: "assets/crew3-acrylic.jpg?v=7b" },
      lineByDiff: {
        bold: { webp: "assets/crew3-line.webp?v=1", jpg: "assets/crew3-line.jpg?v=1" },
        medium: { webp: "assets/crew3-line.webp?v=1", jpg: "assets/crew3-line.jpg?v=1" },
        detailed: { webp: "assets/crew3-line.webp?v=1", jpg: "assets/crew3-line.jpg?v=1" },
      },
      hasDistinctLinePerDiff: false,
    },
  };

  // Ordered so the first row in "All" shows all 3 scenes & all 3 difficulty levels
  const PRODUCTS = [
    { id: "parlour-bold", sceneKey: "parlour", diff: "bold" },
    { id: "rooftop-medium", sceneKey: "rooftop", diff: "medium" },
    { id: "greenhouse-detailed", sceneKey: "greenhouse", diff: "detailed" },
    { id: "parlour-medium", sceneKey: "parlour", diff: "medium" },
    { id: "rooftop-bold", sceneKey: "rooftop", diff: "bold" },
    { id: "greenhouse-medium", sceneKey: "greenhouse", diff: "medium" },
    { id: "parlour-detailed", sceneKey: "parlour", diff: "detailed" },
    { id: "rooftop-detailed", sceneKey: "rooftop", diff: "detailed" },
    { id: "greenhouse-bold", sceneKey: "greenhouse", diff: "bold" },
  ];

  const SCALE_PHOTO = {
    webp: "assets/hero-coloring-lifestyle.webp?v=1",
    jpg: "assets/hero-coloring-lifestyle.jpg?v=1",
  };


  const CATS = {
    lineart: { grid: document.getElementById("grid-lineart"), kind: "Line Art PDF" },
    printed: { grid: document.getElementById("grid-printed"), kind: "Printed Poster" },
  };
  const filters = { lineart: "all", printed: "all" };
  const cardViewState = {};

  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));

  function renderCatalog(cat) {
    const f = filters[cat];
    const visible = f === "all" ? PRODUCTS : PRODUCTS.filter((item) => item.diff === f);
    const isPdf = cat === "lineart";

    CATS[cat].grid.innerHTML = visible
      .map((item) => {
        const scene = SCENES[item.sceneKey];
        const meta = DIFF_META[item.diff];
        const key = cat + ":" + item.id;
        const mode = cardViewState[key] || "line";
        const imgAsset = mode === "colored" ? scene.colored : scene.lineByDiff[item.diff];
        const altText =
          mode === "colored"
            ? scene.title + " (" + meta.label + ") hand-coloured pencil example"
            : scene.title + " (" + meta.label + ") black-and-white line art coloring poster";
        const price = isPdf
          ? '<strong>$10 Digital Line Art</strong><span>Printable PDF &middot; A2 &amp; A3</span>'
          : '<strong>$29 Printed Poster</strong><span>A2 / 18&times;24&Prime; &middot; 24&times;36&Prime; $39</span>';

        return '<article class="product-card" data-product-id="' + item.id + '">' +
            '<div class="card-art-stage">' +
              '<div class="card-top-bar">' +
                '<span class="badge ' + meta.badgeClass + '">' + meta.label + '</span>' +
                '<div class="mode-toggle" role="group" aria-label="Toggle line art or colored example">' +
                  '<button type="button" class="mode-btn ' + (mode === "line" ? "is-active" : "") + '" data-card-mode="line" data-key="' + key + '">Line Art</button>' +
                  '<button type="button" class="mode-btn ' + (mode === "colored" ? "is-active" : "") + '" data-card-mode="colored" data-key="' + key + '">Pencil</button>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="card-art-trigger" data-open-modal="' + item.id + '" data-cat="' + cat + '" aria-label="Inspect ' + scene.title + ' in ' + meta.label + '">' +
                '<picture>' +
                  '<source srcset="' + imgAsset.webp + '" type="image/webp" />' +
                  '<img src="' + imgAsset.jpg + '" alt="' + altText + '" width="864" height="1152" loading="lazy" />' +
                '</picture>' +
              '</button>' +
            '</div>' +
            '<div class="card-body">' +
              '<span class="card-scene">' + CATS[cat].kind + ' &middot; ' + meta.label + '</span>' +
              '<h3 class="card-title">' + scene.title + '</h3>' +
              '<p class="card-summary">' + scene.tagline + '</p>' +
              '<div class="card-footer">' +
                '<div class="card-price">' + price + '</div>' +
                '<button type="button" class="btn btn-outline btn-sm" data-open-modal="' + item.id + '" data-cat="' + cat + '">Inspect</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      })
      .join("");
  }

  function setFilter(cat, nextFilter) {
    filters[cat] = nextFilter;
    filterButtons
      .filter((btn) => btn.dataset.cat === cat)
      .forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.filter === nextFilter);
      });
    renderCatalog(cat);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.cat, btn.dataset.filter));
  });

  const catTabs = Array.from(document.querySelectorAll("[data-cat-tab]"));
  const panels = { "line-art": document.getElementById("line-art"), supplies: document.getElementById("supplies"), posters: document.getElementById("posters") };

  function activateCategory(hash, scroll) {
    const key = panels[hash] ? hash : "line-art";
    catTabs.forEach((t) => {
      const on = t.dataset.catTab === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    Object.entries(panels).forEach(([k, p]) => { p.hidden = k !== key; });
    if (scroll) {
      const bar = document.querySelector(".cat-tabs");
      if (bar) bar.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  catTabs.forEach((t) => {
    t.addEventListener("click", () => {
      const key = t.dataset.catTab;
      history.replaceState(null, "", "#" + key);
      activateCategory(key, false);
    });
  });
  window.addEventListener("hashchange", () => activateCategory(location.hash.replace("#", ""), true));
  activateCategory(location.hash.replace("#", ""), false);
  if (location.hash) {
    window.addEventListener("load", () => activateCategory(location.hash.replace("#", ""), true));
  }

  const modalBackdrop = document.getElementById("product-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalCaption = document.getElementById("modal-media-caption");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalDiffHint = document.getElementById("modal-diff-hint");
  const modalAddBtn = document.getElementById("modal-add-btn");
  const previewNotice = document.getElementById("preview-notice");
  const noticeDismiss = document.getElementById("notice-dismiss");
  const viewTabs = Array.from(document.querySelectorAll(".view-tab"));
  const diffChoices = Array.from(document.querySelectorAll(".diff-choice"));
  const formatRadios = Array.from(document.querySelectorAll('input[name="poster-format"]'));

  let modalState = { sceneKey: "parlour", diff: "bold", view: "line", price: 29, cat: "printed" };

  function selectFormat(value) {
    formatRadios.forEach((r) => {
      const on = r.value === value;
      r.checked = on;
      r.closest(".format-option").classList.toggle("is-selected", on);
      if (on) modalState.price = Number(r.dataset.price);
    });
  }

  function updateModalUI() {
    const scene = SCENES[modalState.sceneKey];
    const meta = DIFF_META[modalState.diff];

    modalTitle.textContent = scene.title;
    modalDesc.textContent = scene.description + " " + meta.shortNote;
    modalBadge.textContent = meta.label;
    modalBadge.className = "badge " + meta.badgeClass;
    modalDiffHint.textContent = meta.hint;

    diffChoices.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.diff === modalState.diff);
    });

    viewTabs.forEach((tab) => {
      const isMatch = tab.dataset.view === modalState.view;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (modalState.view === "line") {
      const asset = scene.lineByDiff[modalState.diff];
      modalImage.src = asset.webp;
      modalImage.alt = scene.title + " " + meta.label + " blank line art poster";
      modalCaption.textContent = scene.hasDistinctLinePerDiff
        ? "Showing " + meta.label + " blank line art (live preview updates when you switch difficulty)."
        : "Showing blank line art preview (" + meta.label + " edition line weight prepared for final print file).";
    } else if (modalState.view === "colored") {
      modalImage.src = scene.colored.webp;
      modalImage.alt = scene.title + " hand-coloured with coloured pencils";
      modalCaption.textContent = "Coloured pencil example, coloured by hand on 200 gsm uncoated matte paper.";
    } else if (modalState.view === "acrylic") {
      modalImage.src = scene.acrylic.webp;
      modalImage.alt = scene.title + " hand-painted with acrylic paint";
      modalCaption.textContent = "Acrylic example, painted by hand with acrylic paint and acrylic markers.";
    } else {
      modalImage.src = SCALE_PHOTO.webp;
      modalImage.alt = "In-progress A2 poster-size coloring page spread flat on a wooden dining table";
      modalCaption.textContent = "Real A2 / 18 by 24 inch tabletop scale, plenty of room for slow, relaxing evenings.";
    }

    modalAddBtn.textContent = "Add to Bag — $" + modalState.price;
  }

  function openModal(productId, cat) {
    const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    modalState.sceneKey = product.sceneKey;
    modalState.diff = product.diff;
    modalState.cat = cat === "lineart" ? "lineart" : "printed";
    modalState.view = cardViewState[modalState.cat + ":" + product.id] === "colored" ? "colored" : "line";
    selectFormat(modalState.cat === "lineart" ? "pdf" : "a2");
    previewNotice.hidden = true;
    updateModalUI();
    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.addEventListener("click", (e) => {
    const modeBtn = e.target.closest("[data-card-mode]");
    if (modeBtn) {
      const key = modeBtn.dataset.key;
      cardViewState[key] = modeBtn.dataset.cardMode;
      renderCatalog(key.split(":")[0]);
      return;
    }
    const openTrigger = e.target.closest("[data-open-modal]");
    if (openTrigger) {
      openModal(openTrigger.dataset.openModal, openTrigger.dataset.cat);
    }
  });

  viewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      modalState.view = tab.dataset.view;
      updateModalUI();
    });
  });

  diffChoices.forEach((btn) => {
    btn.addEventListener("click", () => {
      modalState.diff = btn.dataset.diff;
      if (modalState.view === "scale") modalState.view = "line";
      updateModalUI();
    });
  });

  formatRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      modalState.price = Number(radio.dataset.price);
      formatRadios.forEach((r) => {
        r.closest(".format-option").classList.toggle("is-selected", r.checked);
      });
      updateModalUI();
    });
  });

  modalAddBtn.addEventListener("click", () => {
    previewNotice.hidden = false;
    previewNotice.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  noticeDismiss.addEventListener("click", () => {
    previewNotice.hidden = true;
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  const supplyNote = document.getElementById("supply-note");
  const supplyNoteText = document.getElementById("supply-note-text");
  document.querySelectorAll(".supply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.supply.replace(/&amp;/g, "&");
      supplyNoteText.textContent = "Our recommended pick for " + name + " will link to partner and affiliate stores (Amazon, Temu, and art-supply partners) once Colourish launches. No links are connected yet.";
      supplyNote.hidden = false;
      supplyNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
  document.getElementById("supply-note-dismiss").addEventListener("click", () => {
    supplyNote.hidden = true;
  });

  renderCatalog("lineart");
  renderCatalog("printed");
})();
