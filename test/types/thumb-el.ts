import PhotoSwipe from '../../dist/types/photoswipe';
import PhotoSwipeLightbox from '../../dist/types/lightbox/lightbox';

const lightbox = new PhotoSwipeLightbox({});
const pswp = new PhotoSwipe({});

for (const instance of [lightbox, pswp]) {
  // Preserve the original value when a custom thumbnail cannot be found.
  instance.addFilter('thumbEl', (thumbnail) => thumbnail);
  instance.addFilter('thumbEl', () => document.querySelector<HTMLElement>('.thumbnail'));
  instance.addFilter('thumbEl', () => null);
  instance.addFilter('thumbEl', () => undefined);
  instance.addFilter('thumbEl', () => document.createElement('img'));

  // @ts-expect-error A thumbnail must still be an element, null or undefined.
  instance.addFilter('thumbEl', () => 'thumbnail');
}
