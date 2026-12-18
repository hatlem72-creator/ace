(() => {
  const SCENES = {
    parlour: { name: "The Parlour Boss", colored: "assets/crew1-colored.webp?v=1", line: "assets/crew1-medium-line.webp?v=1" },
    rooftop: { name: "Midnight Rooftop Crew", colored: "assets/crew2-colored.webp?v=1", line: "assets/crew2-line.webp?v=1" },
    greenhouse: { name: "Sunday Greenhouse Crew", colored: "assets/crew3-colored.webp?v=1", line: "assets/crew3-line.webp?v=1" },
  };

  const slider = document.getElementById("ba-slider");
  const range = document.getElementById("ba-range");
  const lineImg = document.getElementById("ba-line");
  const coloredImg = document.getElementById("ba-colored");
  const tabs = Array.from(document.querySelectorAll(".scene-tab"));

  function setPos(v) {
    const pct = Math.min(100, Math.max(0, Number(v)));
    lineImg.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
    slider.style.setProperty("--pos", pct + "%");
  }

  range.addEventListener("input", () => setPos(range.value));
  setPos(range.value);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const s = SCENES[tab.dataset.scene];
      if (!s) return;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      coloredImg.src = s.colored;
      coloredImg.alt = s.name + " colouring poster fully coloured";
      lineImg.src = s.line;
      lineImg.alt = s.name + " blank black-and-white line art colouring poster";
      range.value = 50;
      setPos(50);
    });
  });

  // gentle intro wiggle so visitors notice it is draggable
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const keyframes = [50, 66, 34, 50];
    let i = 0;
    let touched = false;
    const stop = () => { touched = true; };
    slider.addEventListener("pointerdown", stop, { once: true });
    setTimeout(() => {
      const tick = () => {
        if (touched) return;
        i += 1;
        if (i >= keyframes.length) return;
        range.value = keyframes[i];
        setPos(keyframes[i]);
        setTimeout(tick, 650);
      };
      tick();
    }, 900);
  }
})();
