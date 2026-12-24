/** Moves keyboard focus to a section's heading after a jump, without scrolling. */
export function focusSection(section: HTMLElement) {
  const heading = section.querySelector<HTMLElement>('h1, h2') ?? section;
  heading.tabIndex = -1;
  heading.classList.add('outline-none');
  heading.focus({ preventScroll: true });
}
