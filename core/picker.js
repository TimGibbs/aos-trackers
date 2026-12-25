// The faction picker (the root index.html): shows the trackers the
// player pins again at the top of the page. The links are plain HTML and work
// without this file.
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

  // Wraps a link in a row with a pin button.
  function addPin(link, id, name) {
    const row = document.createElement("div");
    row.className = "pick";
    row.style.cssText = link.style.cssText; // the pin takes the faction's colours too
    const button = document.createElement("button");
    button.className = "pin";
    button.innerHTML = ICON;
    button.setAttribute("aria-label", `Pin ${name} to the top`);
    button.addEventListener("click", () => toggle(id));
    link.replaceWith(row);
    row.append(link, button);
    return { row, button };
  }

  const pins = document.createElement("section");
  pins.className = "options";
  pins.innerHTML = "<h2>Pinned</h2>";

  // Each tracker has a row in its grand alliance and a copy to show when pinned.
  const trackers = Array.from(list.querySelectorAll("a.card")).map((link) => {
    const id = link.getAttribute("href").split("/")[1];
    const name = link.querySelector(".card-name").textContent;
    const copy = link.cloneNode(true);
    pins.append(copy);
    return { id, name, home: addPin(link, id, name), pin: addPin(copy, id, name) };
  });
  trackers.sort((a, b) => a.name.localeCompare(b.name));
  list.prepend(pins);

  function toggle(id) {
    pinned = read(); // another tab may have changed it
    pinned = pinned.includes(id) ? pinned.filter((x) => x !== id) : pinned.concat(id);
    try {
      localStorage.setItem(PINNED_KEY, JSON.stringify(pinned));
    } catch (e) {
      /* storage full or blocked: it lasts until the page is closed */
    }
    const { home, pin } = trackers.find((x) => x.id === id);
    const fromPins = pin.row.contains(document.activeElement);
    const top = home.row.getBoundingClientRect().top;
    render();
    if (fromPins) {
      home.button.focus({ preventScroll: true }); // the tapped button has gone
      return;
    }
    // Keep the tapped row still while the pinned section above it changes.
    const moved = home.row.getBoundingClientRect().top - top;
    if (moved) window.scrollBy(0, moved);
  }

  function render() {
    trackers.forEach(({ id, home, pin }) => {
      const on = pinned.includes(id);
      home.button.setAttribute("aria-pressed", on);
      pin.button.setAttribute("aria-pressed", on);
      if (on) pins.append(pin.row);
      else pin.row.remove();
    });
    pins.hidden = !pins.querySelector(".pick");
  }

  render();
})();
