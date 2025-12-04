export const scrollToSection = (id, closeMenu = null) => {
  const el = document.getElementById(id);
  if (!el) return;

  if (closeMenu) closeMenu(false);

  const yOffset = -80;
  const y = el.getBoundingClientRect().top + window.scrollY + yOffset;

  window.scrollTo({ top: y, behavior: "smooth" });
};
