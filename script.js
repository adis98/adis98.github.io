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
