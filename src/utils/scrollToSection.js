export const scrollToSection = (id, closeMenu = null) => {
  const element = document.getElementById(id);
  if (!element) return;

  if (closeMenu) closeMenu(false);

  const yOffset = -80; // fixed header compensation
  const y = element.getBoundingClientRect().top + window.scrollY + yOffset;

  window.scrollTo({ top: y, behavior: "smooth" });
};
