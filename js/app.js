(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    activeTab: "about",
    activeFilter: "all",
    activeProjectId: null,
    lightboxItems: [],
    lightboxIndex: 0
  };

  const tabButtons = Array.from(document.querySelectorAll(".nav-tab"));
  const tabPanels = {
    about: document.getElementById("panel-about"),
    projects: document.getElementById("panel-projects"),
    resume: document.getElementById("panel-resume")
  };

  const aboutFeaturedGrid = document.getElementById("about-featured-grid");
  const projectsGalleryView = document.getElementById("projects-gallery-view");
  const projectDetailView = document.getElementById("project-detail-view");
  const projectsGrid = document.getElementById("projects-grid");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
  const resumeSheet = document.getElementById("resume-sheet");
  const printResumeBtn = document.getElementById("print-resume-btn");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function findProject(id) {
    return data.projects.find((p) => p.id === id) || null;
  }

  /* ------------------------------------------------------------------------
     Rendering: Featured Mini Cards (About Me)
     ------------------------------------------------------------------------ */
  function renderAboutFeatured() {
    aboutFeaturedGrid.innerHTML = data.projects
      .map(
        (project) => `
        <button
          type="button"
          class="mini-project-card"
          data-open-project="${escapeHtml(project.id)}"
          aria-label="Open case study: ${escapeHtml(project.title)}"
        >
          <div class="mini-project-thumb">
            <img
              src="${escapeHtml(project.coverImage)}"
              alt="${escapeHtml(project.coverAlt)}"
              style="object-position: ${escapeHtml(project.coverPosition || "center center")}"
              loading="lazy"
            />
          </div>
          <div class="mini-project-body">
            <span class="mini-project-tag">${escapeHtml(project.categoryLabel.split("·")[0].trim())}</span>
            <h3 class="mini-project-title">${escapeHtml(project.title)}</h3>
          </div>
        </button>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Rendering: Projects Gallery Grid
     ------------------------------------------------------------------------ */
  function renderProjectsGrid() {
    const filtered =
      state.activeFilter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === state.activeFilter);

    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
        <article class="project-card">
          <button
            type="button"
            class="project-cover-btn"
            data-open-project="${escapeHtml(project.id)}"
            aria-label="View ${escapeHtml(project.title)} case study"
          >
            <img
              src="${escapeHtml(project.coverImage)}"
              alt="${escapeHtml(project.coverAlt)}"
              style="object-position: ${escapeHtml(project.coverPosition || "center center")}"
              loading="lazy"
            />
            <span class="cover-overlay">
              <span class="cover-badge">Read Case Study →</span>
            </span>
          </button>

          <div class="project-card-body">
            <div class="project-meta-row">
              <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
              <span class="project-timeline">${escapeHtml(project.timeline)}</span>
            </div>

            <button
              type="button"
              class="project-title-btn"
              data-open-project="${escapeHtml(project.id)}"
            >
              ${escapeHtml(project.title)}
            </button>

            <p class="project-summary">${escapeHtml(project.summary)}</p>

            <div class="project-tags">
              ${project.tags
                .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>

            <button
              type="button"
              class="project-footer-cta"
              data-open-project="${escapeHtml(project.id)}"
            >
              Explore Case Study <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Rendering: Case Study Detail View
     ------------------------------------------------------------------------ */
  function renderProjectDetail(project) {
    const index = data.projects.findIndex((p) => p.id === project.id);
    const prevProject = index > 0 ? data.projects[index - 1] : null;
    const nextProject = index < data.projects.length - 1 ? data.projects[index + 1] : null;

    const imageMedia = project.media.filter((item) => item.type === "image");
    state.lightboxItems = imageMedia;
    const coverLightboxIdx = Math.max(
      0,
      imageMedia.findIndex((item) => item.src === project.coverImage)
    );

    const deliverableHtml = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          project.deliverable
        )} ↗</a>`
      : `<p>${escapeHtml(project.deliverable)}</p>`;

    projectDetailView.innerHTML = `
      <div class="case-study-topbar">
        <button type="button" class="back-btn" id="back-to-projects-btn">
          <span aria-hidden="true">←</span> Back to Projects
        </button>
        <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
      </div>

      <header class="case-study-header">
        <h1 class="case-study-title">${escapeHtml(project.title)}</h1>
        <p class="case-study-subtitle">${escapeHtml(project.subtitle)}</p>

        <div class="case-meta-grid">
          <div class="case-meta-item">
            <h3>Role</h3>
            <p>${escapeHtml(project.role)}</p>
          </div>
          <div class="case-meta-item">
            <h3>Timeline</h3>
            <p>${escapeHtml(project.timeline)}</p>
          </div>
          <div class="case-meta-item">
            <h3>Tools &amp; Methods</h3>
            <p>${escapeHtml(project.tools)}</p>
          </div>
          <div class="case-meta-item">
            <h3>Outcome</h3>
            ${deliverableHtml}
          </div>
        </div>
      </header>

      <div class="case-hero-media">
        <img
          src="${escapeHtml(project.coverImage)}"
          alt="${escapeHtml(project.coverAlt)}"
          style="object-position: ${escapeHtml(project.coverPosition || "center center")}"
          data-lightbox-index="${coverLightboxIdx}"
        />
      </div>

      <div class="case-study-sections">
        <div class="case-narrative">
          ${project.sections
            .map(
              (sec) => `
              <section class="case-block">
                <h2>${escapeHtml(sec.heading)}</h2>
                ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              </section>
            `
            )
            .join("")}
        </div>

        <aside class="case-highlights-aside" aria-label="Key project highlights">
          <h2>Key Highlights</h2>
          <ul class="aside-stat-list">
            ${project.highlights
              .map(
                (item) => `
                <li>
                  <strong>${escapeHtml(item.label)}</strong>
                  <span>${escapeHtml(item.detail)}</span>
                </li>
              `
              )
              .join("")}
          </ul>
        </aside>
      </div>

      <section class="gallery-section" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading">Process &amp; Documentation Gallery</h2>
        <p class="gallery-hint">Click any image to view it larger.</p>

        <div class="media-gallery">
          ${project.media
            .map((item) => {
              if (item.type === "video") {
                return `
                  <figure class="media-card">
                    <video controls preload="metadata" playsinline>
                      <source src="${escapeHtml(item.src)}" type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                    <figcaption>
                      <strong>${escapeHtml(item.title)}</strong>
                      ${escapeHtml(item.caption)}
                    </figcaption>
                  </figure>
                `;
              }
              const imgIdx = imageMedia.indexOf(item);
              return `
                <figure class="media-card">
                  <button
                    type="button"
                    class="media-card-trigger"
                    data-lightbox-index="${imgIdx}"
                    aria-label="Zoom image: ${escapeHtml(item.title)}"
                  >
                    <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
                  </button>
                  <figcaption>
                    <strong>${escapeHtml(item.title)}</strong>
                    ${escapeHtml(item.caption)}
                  </figcaption>
                </figure>
              `;
            })
            .join("")}
        </div>
      </section>

      <nav class="case-pager" aria-label="Adjacent case studies">
        ${
          prevProject
            ? `<button type="button" class="btn btn-secondary" data-open-project="${escapeHtml(prevProject.id)}">
                ← ${escapeHtml(prevProject.title)}
              </button>`
            : `<span></span>`
        }
        ${
          nextProject
            ? `<button type="button" class="btn btn-primary" data-open-project="${escapeHtml(nextProject.id)}">
                ${escapeHtml(nextProject.title)} →
              </button>`
            : `<span></span>`
        }
      </nav>
    `;

    const backBtn = document.getElementById("back-to-projects-btn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        navigateTo("projects", null);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Rendering: Resume
     ------------------------------------------------------------------------ */
  function renderResume() {
    const r = data.resume;
    const contactHtml = r.contact
      .map((c) =>
        c.href
          ? `<a href="${escapeHtml(c.href)}" ${
              c.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
            }>${escapeHtml(c.label)}</a>`
          : `<span>${escapeHtml(c.label)}</span>`
      )
      .join('<span aria-hidden="true">•</span>');

    const educationHtml = r.education
      .map(
        (ed) => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <h3 class="resume-org">${escapeHtml(ed.school)}</h3>
            <span class="resume-dates">${escapeHtml(ed.dates)}</span>
          </div>
          <p class="resume-role">${escapeHtml(ed.degree)}</p>
          <p class="resume-coursework"><strong>Relevant Coursework:</strong> ${escapeHtml(ed.coursework)}</p>
        </div>
      `
      )
      .join("");

    const experienceHtml = r.experience
      .map(
        (exp) => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <h3 class="resume-org">${escapeHtml(exp.org)}</h3>
            <span class="resume-dates">${escapeHtml(exp.dates)}</span>
          </div>
          <p class="resume-role">${escapeHtml(exp.role)}</p>
          <ul class="resume-bullets">
            ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    const creativeHtml = r.creativeProjects
      .map(
        (proj) => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <h3 class="resume-org">${escapeHtml(proj.org)}</h3>
            <span class="resume-dates">${escapeHtml(proj.dates)}</span>
          </div>
          <ul class="resume-bullets">
            ${proj.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    resumeSheet.innerHTML = `
      <div class="resume-top">
        <h2 class="resume-name">${escapeHtml(r.name)}</h2>
        <div class="resume-contact">${contactHtml}</div>
      </div>

      <section class="resume-section">
        <h3 class="resume-section-title">Education</h3>
        ${educationHtml}
      </section>

      <section class="resume-section">
        <h3 class="resume-section-title">Work Experience</h3>
        ${experienceHtml}
      </section>

      <section class="resume-section">
        <h3 class="resume-section-title">Creative Projects &amp; Design</h3>
        ${creativeHtml}
      </section>

      <section class="resume-section">
        <h3 class="resume-section-title">Skills</h3>
        <div class="skills-groups">
          <div>
            <p class="skill-group-label">General Skills</p>
            <div class="skill-pills">
              ${r.skills.general.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
          <div>
            <p class="skill-group-label">Technical Skills</p>
            <div class="skill-pills">
              ${r.skills.technical.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Tab & Hash Routing
     ------------------------------------------------------------------------ */
  function setActiveState(tabName, projectId, pushHash) {
    const validTab = tabPanels[tabName] ? tabName : "about";
    state.activeTab = validTab;
    state.activeProjectId = validTab === "projects" && projectId ? projectId : null;

    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === validTab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    Object.entries(tabPanels).forEach(([key, panel]) => {
      const isMatch = key === validTab;
      panel.classList.toggle("is-active", isMatch);
      panel.hidden = !isMatch;
    });

    if (validTab === "projects") {
      const project = state.activeProjectId ? findProject(state.activeProjectId) : null;
      if (project) {
        renderProjectDetail(project);
        projectsGalleryView.hidden = true;
        projectDetailView.hidden = false;
      } else {
        state.activeProjectId = null;
        projectsGalleryView.hidden = false;
        projectDetailView.hidden = true;
      }
    }

    if (pushHash) {
      const targetHash =
        validTab === "projects" && state.activeProjectId
          ? `#projects/${state.activeProjectId}`
          : `#${validTab}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, "", targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateTo(tabName, projectId) {
    setActiveState(tabName, projectId, true);
  }

  function syncFromHash() {
    const raw = (window.location.hash || "#about").replace(/^#/, "");
    if (raw.startsWith("projects/")) {
      const id = raw.slice("projects/".length);
      if (findProject(id)) {
        setActiveState("projects", id, false);
        return;
      }
    }
    if (tabPanels[raw]) {
      setActiveState(raw, null, false);
    } else {
      setActiveState("about", null, false);
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox Modal
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    if (!state.lightboxItems.length) return;
    const safeIndex = ((index % state.lightboxItems.length) + state.lightboxItems.length) % state.lightboxItems.length;
    state.lightboxIndex = safeIndex;
    const item = state.lightboxItems[safeIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = `${item.title} — ${item.caption}`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo(btn.dataset.tab, null);
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.activeFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      renderProjectsGrid();
    });
  });

  document.addEventListener("click", (event) => {
    const gotoTabTrigger = event.target.closest("[data-goto-tab]");
    if (gotoTabTrigger) {
      navigateTo(gotoTabTrigger.dataset.gotoTab, null);
      return;
    }

    const navBrandTrigger = event.target.closest("[data-nav-tab]");
    if (navBrandTrigger) {
      event.preventDefault();
      navigateTo(navBrandTrigger.dataset.navTab, null);
      return;
    }

    const projectTrigger = event.target.closest("[data-open-project]");
    if (projectTrigger) {
      navigateTo("projects", projectTrigger.dataset.openProject);
      return;
    }

    const lightboxTrigger = event.target.closest("[data-lightbox-index]");
    if (lightboxTrigger) {
      openLightbox(Number(lightboxTrigger.dataset.lightboxIndex) || 0);
      return;
    }

    if (event.target.closest("[data-lightbox-close]")) {
      closeLightbox();
    }
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
  }

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
    if (event.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => window.print());
  }

  window.addEventListener("hashchange", syncFromHash);

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  renderAboutFeatured();
  renderProjectsGrid();
  renderResume();
  syncFromHash();
})();
