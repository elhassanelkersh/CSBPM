const SOCIAL_ICONS = {
  facebook:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8Z" /></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17" cy="7" r="1" /></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9v8" /><path d="M7 6.5v.01" /><path d="M11 17V9" /><path d="M11 12.5c0-2 1.1-3.5 3.2-3.5 2.3 0 2.8 1.6 2.8 3.9V17" /></svg>',
  website:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" /><path d="M12 3a14.9 14.9 0 0 1 0 18" /><path d="M12 3a14.9 14.9 0 0 0 0 18" /><path d="M4.5 7.5h15" /><path d="M4.5 16.5h15" /></svg>',
  email:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v10H4z" /><path d="m4 8 8 6 8-6" /></svg>',
};

const linkForSocial = (type, value) => {
  if (!value) {
    return "#";
  }
  if (type === "email" && !value.startsWith("mailto:")) {
    return `mailto:${value}`;
  }
  return value;
};

const renderSocials = (socials = {}) => {
  const entries = Object.entries(socials).filter(([, value]) => value);
  if (!entries.length) {
    return '<p class="empty-state">No social links added yet.</p>';
  }

  return entries
    .map(
      ([type, value]) =>
        `<a href="${linkForSocial(type, value)}" target="_blank" rel="noreferrer">${SOCIAL_ICONS[type] || ""}<span>${
          type.charAt(0).toUpperCase() + type.slice(1)
        }</span></a>`
    )
    .join("");
};

const applyTheme = (site) => {
  document.body.dataset.theme = site.theme || "serene";
  const comfort = Number(site.comfort || 74);
  const gap = 18 + Math.round((comfort / 100) * 12);
  const radius = 20 + Math.round((comfort / 100) * 12);
  document.documentElement.style.setProperty("--comfort-gap", `${gap}px`);
  document.documentElement.style.setProperty("--radius", `${radius}px`);
  document.documentElement.style.setProperty("--radius-small", `${Math.max(16, radius - 8)}px`);
};

const setupMenu = () => {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  if (!toggle || !nav) {
    return;
  }
  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
};

const renderPeopleDirectory = (people, containerId, detailId) => {
  const list = document.getElementById(containerId);
  const detail = document.getElementById(detailId);
  if (!list || !detail) {
    return;
  }

  list.innerHTML = people
    .map(
      (person, index) => `
        <button class="person-widget ${index === 0 ? "is-active" : ""}" type="button" data-person-id="${person.id}">
          <span class="person-chip">${person.initials}</span>
          <strong>${person.name}</strong>
          <small>${person.role}</small>
        </button>
      `
    )
    .join("");

  const renderDetail = (person) => {
    detail.innerHTML = `
      <div class="detail-top">
        <div class="detail-avatar">${person.initials}</div>
        <div>
          <p class="eyebrow">Selected Profile</p>
          <h2 class="person-name">${person.name}</h2>
          <div class="person-role">${person.role}</div>
        </div>
      </div>
      <p class="detail-summary">${person.summary}</p>
      <div class="person-tags tag-row">${person.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      ${
        person.image
          ? `<img class="person-image" src="${person.image}" alt="${person.name}">`
          : `<div class="photo-placeholder"><div><strong>${person.name}</strong><p class="support-copy">No image uploaded yet.</p></div></div>`
      }
      <div class="social-row" style="margin-top: 22px;">${renderSocials(person.socials)}</div>
    `;
  };

  const widgets = [...list.querySelectorAll(".person-widget")];
  widgets.forEach((widget) => {
    widget.addEventListener("click", () => {
      const person = people.find((entry) => entry.id === widget.dataset.personId);
      if (!person) {
        return;
      }
      widgets.forEach((item) => item.classList.remove("is-active"));
      widget.classList.add("is-active");
      renderDetail(person);
    });
  });

  if (people[0]) {
    renderDetail(people[0]);
  }
};

const setupPageTransitions = () => {
  requestAnimationFrame(() => {
    document.body.classList.remove("page-enter");
  });

  const links = [...document.querySelectorAll("a[href]")].filter((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("javascript:")) {
      return false;
    }
    return !link.hasAttribute("target");
  });

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href) {
        return;
      }
      event.preventDefault();
      document.body.classList.add("page-leave");
      window.setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });
};

const renderCommon = (data) => {
  document.querySelectorAll("[data-site-email]").forEach((node) => {
    node.textContent = data.site.contactEmail;
    if (node.tagName === "A") {
      node.setAttribute("href", `mailto:${data.site.contactEmail}`);
    }
  });

  const teamCount = document.querySelector("[data-team-count]");
  const supervisorCount = document.querySelector("[data-supervisor-count]");
  if (teamCount) {
    teamCount.textContent = data.team.length;
  }
  if (supervisorCount) {
    supervisorCount.textContent = data.supervisors.length;
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  setupMenu();
  setupPageTransitions();
  const data = await window.CSBPMStore.getData();
  applyTheme(data.site);
  renderCommon(data);
  renderPeopleDirectory(data.team, "team-widget-grid", "team-detail-card");
  renderPeopleDirectory(data.supervisors, "supervisor-widget-grid", "supervisor-detail-card");
});
