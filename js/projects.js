/* ==========================================================================
   The site's one project list.

   Every project card on the homepage WORK section and on projects.html comes
   from PROJECTS below. To add, edit, reorder or hide a project, change one
   entry here — both pages update together. No HTML needs editing.

   Fields:
     name             Card title.
     description      One line, used on projects.html.
     homeDescription  Optional longer paragraph for the homepage WORK card.
                      Falls back to description when omitted.
     url              Repo or main page. Used for the card's title link, and is
                      the card's only link when there is no play page.
     play             Optional playable live page. Adds the Play pill; leave it
                      as "" when there is nothing to play yet.
     linkLabel        Text on the card's link pill: "Play" or "View repo".
     tags             Tech chips. Shown on the homepage WORK cards only.
     status           "Live", "In progress" or "Private". Shown on projects.html.
     pages            Which pages list it: "home", "projects", or both.
     visible          false hides it from BOTH pages. Hidden entries are not
                      rendered at all, so numbering and the grid stay clean.

   Array order is the order both pages use: the homepage's own order, newest
   first. Projects that are not on the homepage are listed after the ones that
   are.
   ========================================================================== */

window.PROJECTS = [
  {
    name: "powella.github.io",
    description:
      "This site — hand-written HTML, CSS and a little JavaScript, with no framework and no build step.",
    homeDescription:
      "This site. Hand-written HTML and CSS, a little JavaScript for the details, and nothing to install. It replaced a resume template and loads about as fast as a page can.",
    url: "https://github.com/powella/powella.github.io",
    play: "",
    linkLabel: "View repo",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    pages: ["home", "projects"],
    visible: true
  },
  {
    /* The homepage has long called this one "Daily"; the projects page uses the
       project's own name. One entry, one name. */
    name: "DailyCheck",
    description:
      "A daily check-in app with beacons: one press a day keeps a streak and pools a point into a circle with everyone on the same name.",
    homeDescription:
      "A daily check-in app with beacons. One press a day keeps a streak, and every check-in pools a point into a circle you share with everyone on the same name. Boards rank players, circles and countries; the page keeps working offline, and a small ColdFusion API on MariaDB does the shared part. Playable in the browser right now.",
    url: "https://github.com/powella/daily-checkin",
    play: "https://andrewmaricel.com/apps/checkin/",
    linkLabel: "Play",
    tags: ["JavaScript", "ColdFusion", "MariaDB"],
    status: "Live",
    pages: ["home", "projects"],
    visible: true
  },
  {
    /* Homepage only — the Projects page is the directory of Drew's own apps and
       games; this one is a build for his kid and is showcased on the homepage. */
    name: "Candy Tower",
    description:
      "A building game for a seven-year-old: tap shapes from the tray to stack a pastel candy office tower, with no timer and no way to lose.",
    homeDescription:
      "A building game for my seven-year-old. Tap a shape from the tray, stack it into a pastel candy office tower, and tap any piece to spin or remove it. The shop swaps eight shapes in and out, birds and traffic keep the street busy, and there is no timer, no score and no way to lose. Playable in the browser right now — one HTML file, no build step.",
    url: "https://github.com/powella/Candy-Tower",
    play: "https://powella.github.io/Candy-Tower/",
    linkLabel: "Play",
    tags: ["HTML", "CSS", "JavaScript", "SVG"],
    status: "Live",
    pages: ["home"],
    visible: true
  },
  {
    /* The homepage has long called this one "Pocket Pal"; it is the same game
       and play page as Pets Alive. One entry, one name. */
    name: "Pets Alive",
    description:
      "A cozy 8-bit pocket pet drawn pixel by pixel on a canvas: pick a starter, name it, then feed, water and pet it through three growth stages.",
    homeDescription:
      "A cozy 8-bit pocket pet that lives in a handheld. Pick a starter, tint it, name it, then feed, water and pet it through three growth stages before hunger, thirst and happiness start drifting down again. The store is the home screen, with doors out to a playground, the closet and a care room; swipe the stage to change the sky. Every sprite is drawn pixel by pixel on a canvas — no images, no build step, and the save lives in your browser. Playable in the browser right now.",
    url: "https://github.com/powella/Pets-Alive",
    play: "https://powella.github.io/Pets-Alive/",
    linkLabel: "Play",
    tags: ["Canvas", "JavaScript", "Web Audio"],
    status: "Live",
    pages: ["home", "projects"],
    visible: true
  },
  {
    name: "Power Connection",
    description:
      "A domino circuit puzzle: lay dominoes on a 13×13 board to carry current from the core out to every appliance.",
    homeDescription:
      "A domino circuit puzzle. Lay dominoes on a 13×13 board to carry current from the power core out to every appliance in the room, routing around coolant blocks and dead ends. Seven hand-built levels run from a lone appliance in First Light to Overload, and the boneyard you leave behind is your score. Playable in the browser right now — three files, no build step.",
    url: "https://github.com/powella/Power-Connection-Dominos",
    play: "https://powella.github.io/Power-Connection-Dominos/",
    linkLabel: "Play",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    pages: ["home", "projects"],
    visible: true
  },
  {
    name: "Gotcha AirConsole",
    description:
      "An AirConsole party game for 4–6 players: one TV screen, a phone each, and a card game of marbles and Gotchas.",
    /* No play page yet — not uploaded to AirConsole. The card shows the repo
       link only; add a play URL once it is live. */
    url: "https://github.com/powella/Gotcha-AirConsole",
    play: "",
    linkLabel: "View repo",
    tags: ["JavaScript", "HTML", "CSS"],
    status: "In progress",
    pages: ["projects"],
    visible: true
  },
  {
    name: "Construction Builder",
    /* TODO Drew: no public repo or live page was found for this one, so the
       description is a placeholder and the card has no link yet. Replace the
       description and add the real url (and linkLabel) once it has a home. */
    description: "Details coming soon.",
    url: "",
    play: "",
    linkLabel: "View project",
    tags: [],
    status: "In progress",
    pages: ["projects"],
    visible: true
  }
];

/* ---------- rendering (no need to touch below) ---------- */

(function () {
  "use strict";

  var grid = document.getElementById("projectGrid");
  if (!grid) return;

  var page = grid.getAttribute("data-page") || "projects";
  var isWork = page === "home";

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

  function externalLink(node, href) {
    node.href = href;
    node.target = "_blank";
    node.rel = "noreferrer";
    return node;
  }

  var visible = window.PROJECTS.filter(function (project) {
    if (project.visible === false) return false;
    var pages = project.pages || ["home", "projects"];
    return pages.indexOf(page) !== -1;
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
    if (index) card.style.setProperty("--d", index * (isWork ? 110 : 90) + "ms");

    var top = el("div", "card__top");
    top.appendChild(el("span", "card__no", String(index + 1).padStart(2, "0")));
    if (isWork) {
      var arrow = el("span", "card__arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      top.appendChild(arrow);
    } else {
      var status = project.status || "In progress";
      top.appendChild(
        el("span", "card__status card__status--" + (statusClass[status] || "in-progress"), status)
      );
    }
    card.appendChild(top);

    var target = isWork ? project.url : (project.play || project.url);
    var heading = el("h3");
    if (target) {
      heading.appendChild(externalLink(el("a", "card__title", project.name), target));
    } else {
      heading.textContent = project.name;
    }
    card.appendChild(heading);

    card.appendChild(
      el("p", "", isWork ? (project.homeDescription || project.description) : project.description)
    );

    if (isWork && project.tags && project.tags.length) {
      var tags = el("ul", "tags");
      project.tags.forEach(function (tag) { tags.appendChild(el("li", "", tag)); });
      card.appendChild(tags);
    }

    var pillHref = isWork ? project.play : (project.play || project.url);
    if (pillHref) {
      var links = el("div", "card__links");
      var label = isWork ? "Play" : (project.linkLabel || (project.play ? "Play" : "View repo"));
      var pill = externalLink(el("a", "card__play", label), pillHref);
      var glyph = el("span", "", isWork ? "▶" : "↗");
      glyph.setAttribute("aria-hidden", "true");
      pill.appendChild(document.createTextNode(" "));
      pill.appendChild(glyph);
      links.appendChild(pill);
      card.appendChild(links);
    }

    grid.appendChild(card);
  });
})();
