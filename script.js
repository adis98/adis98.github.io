const bibtexData = {
  "harpoon2026": `@inproceedings{shankar2026harpoon,
  title     = {Harpoon: Generalised Manifold Guidance for Conditional Tabular Diffusion},
  author    = {Shankar, Aditya and Wang, Yuandou and Hai, Rihan and Chen, Lydia},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2026}
}`,
  "wavestitch2026": `@inproceedings{shankar2026wavestitch,
  title     = {WaveStitch: Flexible and Fast Conditional Time Series Generation with Diffusion Models},
  author    = {Shankar, Aditya and Chen, Lydia and van Deursen, Arie and Hai, Rihan},
  booktitle = {ACM SIGMOD},
  year      = {2026}
}`,
  // ...one entry per publication
};

document.querySelectorAll('.pub__links a[data-bibtex-key]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const key = link.getAttribute('data-bibtex-key');
    const text = bibtexData[key];
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
      const original = link.textContent;
      link.textContent = 'Copied!';
      setTimeout(() => { link.textContent = original; }, 1500);
    });
  });
});
(function () {
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const panels = Array.from(document.querySelectorAll(".panel"));
  const tabsContainer = document.querySelector(".tabs");
  const navToggle = document.getElementById("navToggle");

  function activate(name, { updateHash = true, focusTab = false } = {}) {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.tab === name;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      if (isMatch && focusTab) tab.focus();
    });
    panels.forEach((panel) => {
      const isMatch = panel.id === `panel-${name}`;
      panel.classList.toggle("is-active", isMatch);
      panel.hidden = !isMatch;
    });
    if (updateHash) {
      history.replaceState(null, "", `#${name}`);
    }
    tabsContainer.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab.dataset.tab));
  });

  // Any in-page link with data-goto jumps to that tab
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      activate(el.dataset.goto);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  navToggle.addEventListener("click", () => {
    const open = tabsContainer.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Deep link on load (e.g. yoursite.com/#publications)
  const initial = window.location.hash.replace("#", "");
  const validNames = tabs.map((t) => t.dataset.tab);
  if (initial && validNames.includes(initial)) {
    activate(initial, { updateHash: false });
  }
})();
