const themeButtons = [...document.querySelectorAll("[data-theme-value]")];
const loginForm = document.getElementById("login-form");
const loginShell = document.getElementById("login-shell");
const adminShell = document.getElementById("admin-shell");
const loginMessage = document.getElementById("login-message");
const editForm = document.getElementById("editor-form");
const selector = document.getElementById("person-selector");
const groupSelector = document.getElementById("group-selector");
const comfortInput = document.getElementById("comfort-input");
const comfortValue = document.getElementById("comfort-value");
const statusMessage = document.getElementById("status-message");
const previewBox = document.getElementById("preview-box");

let siteData = null;
let activeTheme = "serene";

const getCollection = () =>
  groupSelector.value === "supervisors" ? siteData.supervisors : siteData.team;

const selectedPerson = () => getCollection().find((person) => person.id === selector.value);

const populateSelector = () => {
  const people = getCollection();
  selector.innerHTML = people
    .map((person) => `<option value="${person.id}">${person.name}</option>`)
    .join("");
};

const renderPreview = (person) => {
  previewBox.innerHTML = person.image
    ? `<img src="${person.image}" alt="${person.name}">`
    : `<div class="empty-state">No image uploaded yet.</div>`;
};

const fillEditor = () => {
  const person = selectedPerson();
  if (!person) {
    return;
  }

  document.getElementById("person-name").value = person.name;
  document.getElementById("person-initials").value = person.initials;
  document.getElementById("person-role").value = person.role;
  document.getElementById("person-summary").value = person.summary;
  document.getElementById("person-tags").value = person.tags.join(", ");
  document.getElementById("social-facebook").value = person.socials.facebook || "";
  document.getElementById("social-instagram").value = person.socials.instagram || "";
  document.getElementById("social-linkedin").value = person.socials.linkedin || "";
  document.getElementById("social-website").value = person.socials.website || "";
  document.getElementById("social-email").value = person.socials.email || "";
  renderPreview(person);
};

const setThemeButtons = () => {
  themeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.themeValue === activeTheme);
  });
};

const applyAdminTheme = () => {
  document.body.dataset.theme = activeTheme;
  const comfort = Number(comfortInput.value || 74);
  comfortValue.textContent = `${comfort}%`;
  const gap = 18 + Math.round((comfort / 100) * 12);
  const radius = 20 + Math.round((comfort / 100) * 12);
  document.documentElement.style.setProperty("--comfort-gap", `${gap}px`);
  document.documentElement.style.setProperty("--radius", `${radius}px`);
};

const saveAll = async () => {
  siteData.site.theme = activeTheme;
  siteData.site.comfort = Number(comfortInput.value || 74);
  await window.CSBPMStore.saveData(siteData);
  statusMessage.textContent = "Saved successfully. The new version pages will use the updated content.";
};

const readImageFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

document.addEventListener("DOMContentLoaded", async () => {
  siteData = await window.CSBPMStore.getData();
  activeTheme = siteData.site.theme || "serene";
  comfortInput.value = siteData.site.comfort || 74;
  setThemeButtons();
  applyAdminTheme();

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const valid = await window.CSBPMStore.verifyCredentials(username, password);

    if (!valid) {
      loginMessage.textContent = "Wrong username or password.";
      return;
    }

    loginMessage.textContent = "";
    loginShell.classList.add("admin-hidden");
    adminShell.classList.remove("admin-hidden");
    adminShell.classList.add("is-ready");
    populateSelector();
    fillEditor();
  });

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeTheme = button.dataset.themeValue;
      setThemeButtons();
      applyAdminTheme();
    });
  });

  comfortInput.addEventListener("input", applyAdminTheme);

  groupSelector.addEventListener("change", () => {
    populateSelector();
    fillEditor();
  });

  selector.addEventListener("change", fillEditor);

  document.getElementById("image-upload").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const person = selectedPerson();
    person.image = await readImageFile(file);
    renderPreview(person);
    statusMessage.textContent = "Image loaded. Press save to keep it.";
  });

  editForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const person = selectedPerson();
    if (!person) {
      return;
    }

    person.name = document.getElementById("person-name").value.trim();
    person.initials = document.getElementById("person-initials").value.trim().slice(0, 2).toUpperCase();
    person.role = document.getElementById("person-role").value.trim();
    person.summary = document.getElementById("person-summary").value.trim();
    person.tags = document
      .getElementById("person-tags")
      .value.split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    person.socials.facebook = document.getElementById("social-facebook").value.trim();
    person.socials.instagram = document.getElementById("social-instagram").value.trim();
    person.socials.linkedin = document.getElementById("social-linkedin").value.trim();
    person.socials.website = document.getElementById("social-website").value.trim();
    person.socials.email = document.getElementById("social-email").value.trim();

    await saveAll();
    populateSelector();
    selector.value = person.id;
    fillEditor();
  });

  document.getElementById("site-settings-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    siteData.site.title = document.getElementById("site-title").value.trim();
    siteData.site.subtitle = document.getElementById("site-subtitle").value.trim();
    siteData.site.contactEmail = document.getElementById("site-email").value.trim();
    await saveAll();
  });

  document.getElementById("site-title").value = siteData.site.title;
  document.getElementById("site-subtitle").value = siteData.site.subtitle;
  document.getElementById("site-email").value = siteData.site.contactEmail;
});
