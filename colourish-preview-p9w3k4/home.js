(() => {
  const SCENES = {
    parlour: { name: "The Velvet Parlour", pencil: "assets/crew1-pencil.webp?v=7b", acrylic: "assets/crew1-acrylic.webp?v=7b", line: "assets/crew1-medium-line.webp?v=7" },
    rooftop: { name: "Midnight Rooftop", pencil: "assets/crew2-pencil.webp?v=7b", acrylic: "assets/crew2-acrylic.webp?v=7b", line: "assets/crew2-line.webp?v=7" },
    greenhouse: { name: "Sunday Greenhouse", pencil: "assets/crew3-pencil.webp?v=7b", acrylic: "assets/crew3-acrylic.webp?v=7b", line: "assets/crew3-line.webp?v=7" },
  };

  const cmp = document.getElementById("cmp");
  const lineImg = document.getElementById("cmp-line");
  const pencilImg = document.getElementById("cmp-pencil");
  const acrylicImg = document.getElementById("cmp-acrylic");
  const handle = document.getElementById("cmp-handle");
  const vdiv = document.getElementById("cmp-vdiv");
  const hdiv = document.getElementById("cmp-hdiv");
  const labLine = document.getElementById("cmp-label-line");
  const labPencil = document.getElementById("cmp-label-pencil");
  const labAcrylic = document.getElementById("cmp-label-acrylic");
  const tabs = Array.from(document.querySelectorAll(".scene-tab"));

  let x = 50; // vertical divider position (%)
  let y = 50; // horizontal divider position (%)
  let interacted = false;

  const clamp = (v) => Math.min(100, Math.max(0, v));

  function render() {
    lineImg.style.clipPath = "inset(0 " + (100 - x) + "% 0 0)";
    pencilImg.style.clipPath = "inset(0 0 " + (100 - y) + "% " + x + "%)";
    cmp.style.setProperty("--x", x + "%");
    cmp.style.setProperty("--y", y + "%");
    handle.setAttribute("aria-valuenow", String(Math.round(x)));
    // hide labels when their zone gets too small
    labLine.style.opacity = x < 24 ? "0" : "1";
    const rightW = 100 - x;
    labPencil.style.opacity = rightW < 30 || y < 12 ? "0" : "1";
    labAcrylic.style.opacity = rightW < 24 || y > 88 ? "0" : "1";
  }

  function posFromEvent(e) {
    const r = cmp.getBoundingClientRect();
    return { px: ((e.clientX - r.left) / r.width) * 100, py: ((e.clientY - r.top) / r.height) * 100 };
  }

  let drag = null; // "both" | "x" | "y"

  function startDrag(mode, e) {
    drag = mode;
    interacted = true;
    e.preventDefault();
    try { e.target.setPointerCapture(e.pointerId); } catch (_) {}
  }

  handle.addEventListener("pointerdown", (e) => startDrag("both", e));
  vdiv.addEventListener("pointerdown", (e) => startDrag("x", e));
  hdiv.addEventListener("pointerdown", (e) => startDrag("y", e));

  function moveDrag(e) {
    if (!drag) return;
    const p = posFromEvent(e);
    if (drag === "both" || drag === "x") x = clamp(p.px);
    if (drag === "both" || drag === "y") y = clamp(p.py);
    render();
  }
  [handle, vdiv, hdiv].forEach((el) => {
    el.addEventListener("pointermove", moveDrag);
    const end = () => { drag = null; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  });

  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") x = clamp(x - step);
    else if (e.key === "ArrowRight") x = clamp(x + step);
    else if (e.key === "ArrowUp") y = clamp(y - step);
    else if (e.key === "ArrowDown") y = clamp(y + step);
    else return;
    e.preventDefault();
    interacted = true;
    render();
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const s = SCENES[tab.dataset.scene];
      if (!s) return;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      pencilImg.src = s.pencil;
      pencilImg.alt = s.name + " poster hand-coloured with coloured pencils";
      acrylicImg.src = s.acrylic;
      acrylicImg.alt = s.name + " poster hand-painted with acrylic paint";
      lineImg.src = s.line;
      lineImg.alt = s.name + " blank black-and-white line art colouring poster";
      x = 50; y = 50;
      render();
    });
  });

  render();

  // gentle intro hint so visitors notice both directions
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      const frames = [[64, 50], [38, 50], [50, 66], [50, 36], [50, 50]];
      let i = 0;
      const tick = () => {
        if (interacted || i >= frames.length) return;
        x = frames[i][0]; y = frames[i][1]; i += 1;
        cmp.classList.add("is-animating");
        render();
        setTimeout(tick, 700);
      };
      setTimeout(tick, 500);
    }, { threshold: 0.5 });
    io.observe(cmp);
  }

  // Free sample modal
  const freeOpen = document.getElementById("open-free-sample");
  const freeModal = document.getElementById("free-sample-modal");
  const freeClose = document.getElementById("close-free-sample");
  if (freeOpen && freeModal) {
    const setFree = (open) => {
      freeModal.hidden = !open;
      document.body.classList.toggle("modal-open", open);
      if (open && freeClose) freeClose.focus();
      if (!open) freeOpen.focus();
    };
    freeOpen.addEventListener("click", () => setFree(true));
    if (freeClose) freeClose.addEventListener("click", () => setFree(false));
    freeModal.addEventListener("click", (e) => {
      if (e.target === freeModal) setFree(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !freeModal.hidden) setFree(false);
    });
  }
})();
