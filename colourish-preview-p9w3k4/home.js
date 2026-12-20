(() => {

  const cmp = document.getElementById("cmp");
  const lineImg = document.getElementById("cmp-line");
  const pencilImg = document.getElementById("cmp-pencil");
  const acrylicImg = document.getElementById("cmp-acrylic");
  const handle = document.getElementById("cmp-handle");
  const vdiv = document.getElementById("cmp-vdiv");
  const hdiv = document.getElementById("cmp-hdiv");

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
