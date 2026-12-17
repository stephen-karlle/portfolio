const HOME = "home";

export function scrollToSection(container: HTMLElement | null, sectionId: string) {
  if (sectionId === HOME) {
    container?.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
    return;
  }

  const section = document.getElementById(sectionId);
  if (!section) return;

  section.scrollIntoView({ behavior: "smooth" });
  window.history.replaceState(null, "", `#${sectionId}`);
}
