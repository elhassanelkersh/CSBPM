const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const heroVisual = document.getElementById("hero-visual");
const directories = document.querySelectorAll("[data-directory]");
const samePageLinks = navLinks.filter((link) => {
  const href = link.getAttribute("href") || "";
  return href.startsWith("#");
});
const sections = samePageLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const toggleHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 18);
};

const closeMenu = () => {
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

toggleHeaderState();
window.addEventListener("scroll", toggleHeaderState);

menuToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 880) {
      closeMenu();
    }
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 880) {
    closeMenu();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const animateCounter = (element) => {
  const target = Number(element.dataset.target || 0);
  const duration = 1400;
  const start = performance.now();

  const step = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const setActiveLink = () => {
  if (!sections.length) {
    return;
  }
  const current = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 140 && rect.bottom >= 180;
  });

  samePageLinks.forEach((link) => {
    const isActive = current && link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", Boolean(isActive));
  });
};

setActiveLink();
window.addEventListener("scroll", setActiveLink);

heroVisual?.addEventListener("pointermove", (event) => {
  const rect = heroVisual.getBoundingClientRect();
  const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
  const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
  heroVisual.style.transform = `rotateX(${offsetY * -4}deg) rotateY(${offsetX * 5}deg)`;
});

heroVisual?.addEventListener("pointerleave", () => {
  heroVisual.style.transform = "rotateX(0deg) rotateY(0deg)";
});

const directoryProfiles = {
  team: {
    "mohamed-abdeltawab": {
      initials: "MA",
      name: "Mohamed Ahmed Abd El-Tawab",
      role: "Embedded Systems",
      summary:
        "Contributed to the embedded implementation of the project, helping shape the ESP32 control flow, hardware coordination, and the practical behavior of the health-monitoring prototype.",
      points: ["ESP32 workflow", "Hardware control", "System integration"],
    },
    "alhassan-ahmed": {
      initials: "AH",
      name: "Alhassan Hesham Ahmed",
      role: "Signal Processing",
      summary:
        "Supported the signal interpretation side of the system, focusing on how measurement data can be organized and understood clearly within the connected biomedical device experience.",
      points: ["Signal handling", "Measurement quality", "Data interpretation"],
    },
    "abdullah-saeid": {
      initials: "AS",
      name: "Abdullah Ahmed Saeid",
      role: "Device Control",
      summary:
        "Worked on practical device behavior and measurement flow, helping link sensor readings, state transitions, and reliable operation across the prototype lifecycle.",
      points: ["Device states", "Measurement flow", "Control logic"],
    },
    "mohamed-kamal": {
      initials: "MK",
      name: "Mohamed Ahmed Kamal",
      role: "Firmware Logic",
      summary:
        "Contributed to the firmware logic layer by supporting structured measurement handling, process flow, and the overall reliability of the embedded implementation.",
      points: ["Firmware design", "Logic sequencing", "Prototype behavior"],
    },
    "mohamed-abbass": {
      initials: "MS",
      name: "Mohamed Sherif Abbass",
      role: "Cloud Connectivity",
      summary:
        "Focused on the connected side of the project, supporting the path between the device, Wi-Fi communication, MQTT messaging, and remote visibility of health data.",
      points: ["MQTT messaging", "Wi-Fi link", "Remote telemetry"],
    },
    "mostafa-ragaei": {
      initials: "MR",
      name: "Mostafa Sayed Ragaei",
      role: "Testing & Validation",
      summary:
        "Helped strengthen the prototype through testing, evaluation, and practical review of the measurement experience to improve clarity and stability.",
      points: ["Prototype review", "Validation", "Quality checks"],
    },
    "mina-fahmy": {
      initials: "MF",
      name: "Mina Sabry Fahmy",
      role: "Biomedical Integration",
      summary:
        "Contributed to the biomedical dimension of the project by supporting the integration of patient-oriented measurements and the overall clinical meaning of the system.",
      points: ["Biomedical context", "Sensor integration", "Clinical framing"],
    },
    "abrar-hussein": {
      initials: "AK",
      name: "Abrar Khalid Hussein",
      role: "Interface Design",
      summary:
        "Supported the visual and presentation side of the project, helping communicate technical value through clearer interface ideas, organization, and user-facing structure.",
      points: ["UI support", "Visual structure", "User presentation"],
    },
    "basmala-abdo": {
      initials: "BA",
      name: "Basmala Mohamed Abdo",
      role: "Presentation & Research",
      summary:
        "Helped present the project professionally through structured communication, supporting research framing, explanation quality, and overall portfolio readiness.",
      points: ["Project presentation", "Research support", "Documentation"],
    },
  },
  supervisor: {
    "gamal-elsheikh": {
      initials: "GS",
      name: "Prof. Gamal El-Sheikh",
      role: "Lead Supervisor",
      summary:
        "Provided senior academic supervision for the project, guiding its technical direction, review quality, and the professional standard of the final presentation.",
      points: ["Academic leadership", "Technical oversight", "Project guidance"],
    },
    "asmaa-rady": {
      initials: "AR",
      name: "Ass. Lecturer Asmaa Rady",
      role: "Co-Supervisor",
      summary:
        "Supported the team through continuous academic follow-up, helping refine the project structure, presentation quality, and alignment with biomedical project goals.",
      points: ["Team mentoring", "Academic follow-up", "Presentation support"],
    },
  },
};

const socialTemplates = {
  team: [
    {
      label: "Facebook",
      aria: "Facebook",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8Z" /></svg>',
    },
    {
      label: "Instagram",
      aria: "Instagram",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17" cy="7" r="1" /></svg>',
    },
    {
      label: "LinkedIn",
      aria: "LinkedIn",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9v8" /><path d="M7 6.5v.01" /><path d="M11 17V9" /><path d="M11 12.5c0-2 1.1-3.5 3.2-3.5 2.3 0 2.8 1.6 2.8 3.9V17" /></svg>',
    },
    {
      label: "Email",
      aria: "Email",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v10H4z" /><path d="m4 8 8 6 8-6" /></svg>',
    },
  ],
  supervisor: [
    {
      label: "LinkedIn",
      aria: "LinkedIn",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9v8" /><path d="M7 6.5v.01" /><path d="M11 17V9" /><path d="M11 12.5c0-2 1.1-3.5 3.2-3.5 2.3 0 2.8 1.6 2.8 3.9V17" /></svg>',
    },
    {
      label: "Research",
      aria: "Research",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18V6h6a4 4 0 0 1 0 8H5" /><path d="m11 14 5 4" /><path d="M14 7h5v11" /></svg>',
    },
    {
      label: "Website",
      aria: "Website",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" /><path d="M12 3a14.9 14.9 0 0 1 0 18" /><path d="M12 3a14.9 14.9 0 0 0 0 18" /><path d="M4.5 7.5h15" /><path d="M4.5 16.5h15" /></svg>',
    },
    {
      label: "Email",
      aria: "Email",
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v10H4z" /><path d="m4 8 8 6 8-6" /></svg>',
    },
  ],
};

const renderSocials = (container, type) => {
  if (!container) {
    return;
  }

  container.innerHTML = socialTemplates[type]
    .map(
      (item) =>
        `<a class="social-chip" href="#" aria-label="${item.aria}">${item.icon}<span>${item.label}</span></a>`
    )
    .join("");
};

directories.forEach((directory) => {
  const type = directory.dataset.directory;
  const detailPanel = document.querySelector(`[data-detail-panel="${type}"]`);
  if (!detailPanel || !directoryProfiles[type]) {
    return;
  }

  const initialsNode = detailPanel.querySelector("[data-detail-initials]");
  const nameNode = detailPanel.querySelector("[data-detail-name]");
  const roleNode = detailPanel.querySelector("[data-detail-role]");
  const summaryNode = detailPanel.querySelector("[data-detail-summary]");
  const pointsNode = detailPanel.querySelector("[data-detail-points]");
  const socialsNode = detailPanel.querySelector("[data-detail-socials]");
  const widgets = [...directory.querySelectorAll(".person-widget")];

  const applyProfile = (personId) => {
    const profile = directoryProfiles[type][personId];
    if (!profile) {
      return;
    }

    widgets.forEach((widget) => {
      widget.classList.toggle("is-active", widget.dataset.personId === personId);
    });

    initialsNode.textContent = profile.initials;
    nameNode.textContent = profile.name;
    roleNode.textContent = profile.role;
    summaryNode.textContent = profile.summary;
    pointsNode.innerHTML = profile.points.map((point) => `<span>${point}</span>`).join("");
    renderSocials(socialsNode, type);
  };

  widgets.forEach((widget) => {
    widget.addEventListener("click", () => applyProfile(widget.dataset.personId));
  });

  const initial = widgets.find((widget) => widget.classList.contains("is-active")) || widgets[0];
  if (initial) {
    applyProfile(initial.dataset.personId);
  }
});
