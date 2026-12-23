/**
 * Decorates the ATSOPS teaser block.
 * Expected structure:
 * Row 1: Image | Content
 */
export default function decorate(block) {
  block.classList.add('atsops-teaser');

  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cells = [...row.children];

  if (cells.length < 2) return;

  cells[0].classList.add('teaser-image');
  cells[1].classList.add('teaser-content');

  const image = cells[0].querySelector('img');

  if (image) {
    image.loading = 'lazy';
  }
}