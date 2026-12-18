(() => {
  const wrap = document.querySelector(".nav-shop");
  if (!wrap) return;
  const toggle = wrap.querySelector(".nav-shop-toggle");
  const menu = wrap.querySelector(".shop-submenu");

  function setOpen(open) {
    wrap.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!wrap.classList.contains("is-open"));
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && wrap.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
})();
