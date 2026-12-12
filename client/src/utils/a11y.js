// Adds accessible names to elements injected by third-party plugins (Owl Carousel, Swiper, etc.)
const labelPluginControls = (root = document) => {
  root.querySelectorAll('.owl-dots .owl-dot').forEach((el, i) => {
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', `Go to slide ${i + 1}`);
  });
  root.querySelectorAll('.owl-nav .owl-prev').forEach((el) => {
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'Previous slide');
  });
  root.querySelectorAll('.owl-nav .owl-next').forEach((el) => {
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'Next slide');
  });
  root.querySelectorAll('.swiper-button-prev:not([aria-label])').forEach((el) => el.setAttribute('aria-label', 'Previous slide'));
  root.querySelectorAll('.swiper-button-next:not([aria-label])').forEach((el) => el.setAttribute('aria-label', 'Next slide'));
};

export const initA11yObserver = () => {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;
  let queued = false;
  const run = () => {
    queued = false;
    labelPluginControls();
  };
  const observer = new MutationObserver(() => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  labelPluginControls();
};
