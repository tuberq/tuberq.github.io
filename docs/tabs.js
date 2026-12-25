// Turns each <div class="tabs"> into tabs, one per <section data-lang>, named by
// its <h3>. The reader's language is remembered, and picking it picks it in every
// group on the page.
(function () {
  var groups = [];

  function show(lang) {
    groups.forEach(function (group) {
      if (!group.some(function (tab) { return tab.lang === lang; })) return;
      group.forEach(function (tab) {
        var on = tab.lang === lang;
        tab.button.setAttribute("aria-selected", on);
        tab.button.tabIndex = on ? 0 : -1;
        tab.panel.hidden = !on;
      });
    });
  }

  function pick(lang) {
    show(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".tabs").forEach(function (box, n) {
    var list = document.createElement("div");
    list.className = "tablist";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Language");

    var group = Array.prototype.map.call(box.querySelectorAll(":scope > section[data-lang]"), function (panel) {
      var heading = panel.querySelector("h3");
      var button = document.createElement("button");
      var lang = panel.dataset.lang;
      button.type = "button";
      button.textContent = heading.textContent;
      button.id = "tab-" + n + "-" + lang;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", "panel-" + n + "-" + lang);
      button.addEventListener("click", function () { pick(lang); });
      panel.id = "panel-" + n + "-" + lang;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);
      heading.hidden = true;
      list.appendChild(button);
      return { lang: lang, button: button, panel: panel };
    });

    list.addEventListener("keydown", function (event) {
      var at = group.findIndex(function (tab) { return tab.button === event.target; });
      var to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: group.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      var tab = group[(to + group.length) % group.length];
      pick(tab.lang);
      tab.button.focus();
    });

    box.insertBefore(list, box.firstChild);
    groups.push(group);
    show(group[0].lang);
  });

  try { show(localStorage.getItem("lang")); } catch (e) {}
})();
