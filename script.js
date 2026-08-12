(function () {
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const tabsContainer = document.querySelector(".tabs");
  const navToggle = document.getElementById("navToggle");

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    tabsContainer.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  // Tabs: use their href="#panel-xxx" directly
  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      const id = tab.getAttribute("href").replace("#", "");
      scrollToId(id);
    });
  });

  // data-goto elements: map "about" -> "panel-about"
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToId(`panel-${el.dataset.goto}`);
    });
  });

  navToggle.addEventListener("click", () => {
    const open = tabsContainer.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Deep link on load
  const initial = window.location.hash.replace("#", "");
  if (initial) {
    const el = document.getElementById(initial);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }

  // Highlight the tab whose section is currently in view
  const panels = Array.from(document.querySelectorAll(".panel"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tabs.forEach((tab) => {
            tab.classList.toggle("is-active", tab.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  panels.forEach((panel) => observer.observe(panel));
})();