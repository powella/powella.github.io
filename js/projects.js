/* ==========================================================================
   Projects list — the one place to edit.

   Add, edit or hide a project by changing one entry in PROJECTS below. Nothing
   in projects.html needs to change.

   Each entry:
     name        Project name as it should read on the card.
     description One line. Only state what the repo or live site confirms.
     url         Live page, repo, or wherever it actually lives. Leave it as
                 "" if there is no public link yet — the card renders fine
                 without one.
     linkLabel   Text on the card's link pill. Defaults to "View repo".
     status      "Live", "In progress" or "Private".
     visible     false hides the project from the public list. The card is not
                 rendered at all, so numbering and the grid close up cleanly.
   ========================================================================== */

window.PROJECTS = [
  {
    name: "Gotcha AirConsole",
    description:
      "An AirConsole party game for 4–6 players: one TV screen, a phone each, and a card game of marbles and Gotchas.",
    url: "https://github.com/powella/Gotcha-AirConsole",
    linkLabel: "View repo",
    status: "In progress",
    visible: true
  },
  {
    name: "Power Connection",
    description:
      "A domino circuit puzzle: lay dominoes on a 13×13 board to carry current from the core out to every appliance.",
    url: "https://powella.github.io/Power-Connection-Dominos/",
    linkLabel: "Play",
    status: "Live",
    visible: true
  },
  {
    name: "powella.github.io",
    description:
      "This site — hand-written HTML, CSS and a little JavaScript, with no framework and no build step.",
    url: "https://github.com/powella/powella.github.io",
    linkLabel: "View repo",
    status: "Live",
    visible: true
  },
  {
    name: "DailyCheck",
    description:
      "A daily check-in app with beacons: one press a day keeps a streak and pools a point into a circle with everyone on the same name.",
    url: "https://andrewmaricel.com/apps/checkin/",
    linkLabel: "Play",
    status: "Live",
    visible: true
  },
  {
    name: "Pets Alive",
    description:
      "A cozy 8-bit pocket pet drawn pixel by pixel on a canvas: pick a starter, name it, then feed, water and pet it through three growth stages.",
    url: "https://powella.github.io/Pets-Alive/",
    linkLabel: "Play",
    status: "Live",
    visible: true
  },
  {
    name: "Construction Builder",
    /* TODO Drew: no public repo or live page was found for this one, so the
       description is a placeholder and the card has no link yet. Replace the
       description and add the real url (and linkLabel) once it has a home. */
    description: "Details coming soon.",
    url: "",
    linkLabel: "View project",
    status: "In progress",
    visible: true
  }
];

/* ---------- rendering (no need to touch below) ---------- */

(function () {
  "use strict";

  var grid = document.getElementById("projectGrid");
  if (!grid) return;

  var statusClass = {
    "Live": "live",
    "In progress": "in-progress",
    "Private": "private"
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var visible = window.PROJECTS.filter(function (project) {
    return project.visible !== false;
  });

  if (!visible.length) {
    grid.appendChild(
      el("p", "sec-lede", "No projects to show right now. Check back soon.")
    );
    return;
  }

  visible.forEach(function (project, index) {
    var card = el("article", "card");
    card.setAttribute("data-reveal", "");
    if (index) card.style.setProperty("--d", index * 90 + "ms");

    var top = el("div", "card__top");
    top.appendChild(el("span", "card__no", String(index + 1).padStart(2, "0")));
    var status = project.status || "In progress";
    top.appendChild(
      el("span", "card__status card__status--" + (statusClass[status] || "in-progress"), status)
    );
    card.appendChild(top);

    var heading = el("h3");
    if (project.url) {
      var title = el("a", "card__title", project.name);
      title.href = project.url;
      title.target = "_blank";
      title.rel = "noreferrer";
      heading.appendChild(title);
    } else {
      heading.textContent = project.name;
    }
    card.appendChild(heading);

    card.appendChild(el("p", "", project.description));

    if (project.url) {
      var links = el("div", "card__links");
      var link = el("a", "card__play", project.linkLabel || "View repo");
      link.href = project.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.appendChild(el("span", "", "↗"));
      links.appendChild(link);
      card.appendChild(links);
    }

    grid.appendChild(card);
  });
})();
