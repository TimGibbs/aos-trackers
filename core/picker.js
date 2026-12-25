// The faction picker (the root index.html): lets the player pin trackers to
// the top of the list. The links are plain HTML and work without this file.
(function () {
  "use strict";

  const PINNED_KEY = "aos-trackers-pinned"; // list of faction folder names
  // An outline that the CSS fills in once the tracker is pinned.
  const ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 3h8M9 3v7l-3 4v1h12v-1l-3-4V3M12 15v6"/></svg>';
  const list = document.getElementById("factions");

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(PINNED_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (e) {
      return [];
    }
  }

  let pinned = read();

  const rows = Array.from(list.querySelectorAll("a.card")).map((link) => {
    const id = link.getAttribute("href").split("/")[1];
    const row = document.createElement("div");
    row.className = "pick";
    row.style.cssText = link.style.cssText; // the pin takes the faction's colours too
    const button = document.createElement("button");
    button.className = "pin";
    button.innerHTML = ICON;
    button.setAttribute("aria-label", `Pin ${link.querySelector(".card-name").textContent} to the top`);
    button.addEventListener("click", () => {
      pinned = read(); // another tab may have changed it
      pinned = pinned.includes(id) ? pinned.filter((x) => x !== id) : pinned.concat(id);
      try {
        localStorage.setItem(PINNED_KEY, JSON.stringify(pinned));
      } catch (e) {
        /* storage full or blocked: it lasts until the page is closed */
      }
      render();
      button.focus({ preventScroll: true }); // moving the row drops the focus
    });
    row.append(link, button);
    return { id, row, button };
  });

  // Pinned trackers come first. Both parts keep the order of the HTML.
  function render() {
    const isPinned = (x) => pinned.includes(x.id);
    rows.forEach((x) => {
      x.button.setAttribute("aria-pressed", isPinned(x));
    });
    list.append(...rows.filter(isPinned).concat(rows.filter((x) => !isPinned(x))).map((x) => x.row));
  }

  render();
})();
