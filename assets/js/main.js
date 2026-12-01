const themeStorageKey = "nanashi-link-hub-theme";
const documentRoot = document.documentElement;

try {
  const savedTheme = localStorage.getItem(themeStorageKey);
  if (savedTheme === "dark" || savedTheme === "light") {
    documentRoot.dataset.theme = savedTheme;
  }
} catch {
  // Keep the OS theme when browser storage is unavailable.
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeLabel = document.querySelector("[data-theme-label]");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const portrait = document.querySelector("[data-portrait]");

  const updateThemeControl = (theme) => {
    const nextTheme = theme === "light" ? "dark" : "light";
    themeLabel.textContent = nextTheme === "light" ? "ライトモードへ" : "ダークモードへ";
    themeToggle.setAttribute("aria-label", `${nextTheme === "light" ? "ライト" : "ダーク"}モードに切り替え`);
    themeColor.content = theme === "light" ? "#eff1f5" : "#11111b";
  };

  const currentTheme = () => documentRoot.dataset.theme
    || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  updateThemeControl(currentTheme());
  themeToggle.hidden = false;
  themeToggle.addEventListener("click", () => {
    const nextTheme = currentTheme() === "light" ? "dark" : "light";
    documentRoot.dataset.theme = nextTheme;
    updateThemeControl(nextTheme);
    try {
      localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The selected theme still applies for this page view.
    }
  });

  if (portrait) {
    const image = portrait.querySelector(".portrait-image");
    const showImage = () => portrait.classList.add("has-image");
    const useFallback = () => portrait.classList.add("image-error");

    image.addEventListener("load", showImage, { once: true });
    image.addEventListener("error", useFallback, { once: true });

    if (image.complete) {
      if (image.naturalWidth > 0) showImage();
      else useFallback();
    }
  }
});
