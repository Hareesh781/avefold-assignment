const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const themeIcon = document.querySelector(".theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');
const tabButtons = [...document.querySelectorAll("[role='tab']")];
const tabPanels = [...document.querySelectorAll("[role='tabpanel']")];
const profilePhoto = document.querySelector(".profile-photo");

const icons = {
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" /></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>',
};

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeLabel.textContent = `${isDark ? "Light" : "Dark"} mode`;
  themeIcon.innerHTML = isDark ? icons.sun : icons.moon;
  themeColor.content = isDark ? "#111318" : "#f5f6f8";

  try {
    localStorage.setItem("profile-theme", theme);
  } catch {
    // Theme switching still works when browser storage is unavailable.
  }
}

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem("profile-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Use the default theme when browser storage is unavailable.
  }

  return "light";
}

function selectTab(selectedButton, moveFocus = false) {
  const selectedName = selectedButton.dataset.tab;

  tabButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });

  tabPanels.forEach((panel) => {
    const isSelected = panel.dataset.panel === selectedName;
    panel.classList.toggle("is-active", isSelected);
    panel.hidden = !isSelected;
  });

  if (moveFocus) selectedButton.focus();
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectTab(button));
  button.addEventListener("keydown", (event) => {
    let nextIndex;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabButtons.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      selectTab(tabButtons[nextIndex], true);
    }
  });
});

profilePhoto.addEventListener("error", () => {
  profilePhoto.classList.add("is-missing");
});

setTheme(getSavedTheme());
