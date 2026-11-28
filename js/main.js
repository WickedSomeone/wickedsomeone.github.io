(function () {
  var D = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Escape, then visibly mark [TODO: ...] placeholders.
  function t(s) {
    return esc(s).replace(/\[TODO[^\]]*\]/g, function (m) { return '<span class="todo" title="Placeholder: replace with real content">' + m + "</span>"; });
  }
  function link(label, url, cls) {
    if (!url) return "";
    var ext = /^https?:/.test(url);
    return '<a class="btn ' + (cls || "") + '" href="' + esc(url) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(label) + "</a>";
  }

  var p = D.profile, L = D.links;
  $("hero-name").innerHTML = t(p.name);
  $("hero-availability").textContent = p.availability;
  $("hero-headline").textContent = p.role + " — " + p.headline;
  $("hero-tagline").textContent = p.tagline;
  $("brand").innerHTML = t(p.name);
  $("footer-name").innerHTML = t(p.name);
  $("year").textContent = new Date().getFullYear();

  $("hero-cta").innerHTML =
    '<a class="btn primary" href="#projects">View projects</a>' +
    link("Resume", L.resume) + link("GitHub", L.github);

  $("about-body").innerHTML = p.about.map(function (x) { return "<p>" + t(x) + "</p>"; }).join("");

  $("skill-grid").innerHTML = D.skills.groups.map(function (g) {
    return '<div class="card"><h3><span aria-hidden="true">' + g.icon + "</span> " + esc(g.name) + '</h3><ul class="chips">' +
      g.items.map(function (i) { return '<li class="chip">' + t(i) + "</li>"; }).join("") + "</ul></div>";
  }).join("");

  var projects = D.projects.slice().sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
  $("project-grid").innerHTML = projects.map(function (pr) {
    var thumb = pr.image
      ? '<img class="thumb" src="' + esc(pr.image) + '" alt="' + esc(pr.title) + ' screenshot" loading="lazy">'
      : '<div class="thumb" aria-hidden="true">Screenshot / video placeholder</div>';
    return '<article class="card project">' + thumb + '<div class="body"><span class="tag">' + t(pr.type) + "</span><h3>" + t(pr.title) + "</h3><p>" + t(pr.summary) + "</p><dl>" +
      "<dt>Problem</dt><dd>" + t(pr.problem) + "</dd>" +
      "<dt>My role</dt><dd>" + t(pr.role) + "</dd>" +
      "<dt>Outcome</dt><dd>" + t(pr.outcome) + "</dd></dl>" +
      '<ul class="chips" aria-label="Technologies">' + pr.tech.map(function (x) { return '<li class="chip">' + t(x) + "</li>"; }).join("") + "</ul>" +
      '<div class="links">' + (pr.links || []).map(function (l) { return link(l.label, l.url); }).join("") + "</div></div></article>";
  }).join("");

  function eduCard(e, icon) {
    return '<div class="card"><h3><span aria-hidden="true">' + icon + "</span> " + t(e.title) + '</h3><p class="meta">' + t(e.org) + " · " + t(e.date) + "</p><p>" + t(e.detail) + "</p>" +
      (e.link ? '<p>' + link("Verify credential", e.link) + "</p>" : "") + "</div>";
  }
  $("edu-grid").innerHTML =
    D.education.map(function (e) { return eduCard(e, "🎓"); }).join("") +
    D.certifications.map(function (e) { return eduCard(e, "🏅"); }).join("");

  $("contact-links").innerHTML =
    (L.email ? link("Email me", "mailto:" + L.email, "primary") : "") +
    link("GitHub", L.github) + link("LinkedIn", L.linkedin) + link("Resume", L.resume) + link("itch.io", L.itch);

  var toggle = document.querySelector(".nav-toggle"), nav = $("nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
})();
