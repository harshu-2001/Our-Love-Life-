
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lb-close" aria-label="Close">\u2715</button>
    <button class="lb-prev" aria-label="Previous photo">
      <svg viewBox="0 0 24 24" width="26" height="26"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <img class="lb-img" alt="">
    <button class="lb-next" aria-label="Next photo">
      <svg viewBox="0 0 24 24" width="26" height="26"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('.lb-img');
  let currentFrames = [];
  let currentIndex = 0;

  function showCurrent() {
    lbImg.src = currentFrames[currentIndex].getAttribute('data-full');
  }
  function openLightbox(frames, index) {
    currentFrames = frames;
    currentIndex = index;
    showCurrent();
    lightbox.classList.add('open');
    document.body.classList.add('no-scroll');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.classList.remove('no-scroll');
    lbImg.src = '';
  }
  function step(delta) {
    if (!currentFrames.length) return;
    currentIndex = (currentIndex + delta + currentFrames.length) % currentFrames.length;
    showCurrent();
  }

  document.querySelectorAll('.gallery').forEach((gallery) => {
    const frames = Array.from(gallery.querySelectorAll('.frame'));
    frames.forEach((frame, i) => {
      frame.addEventListener('click', () => openLightbox(frames, i));
    });
  });

  lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lb-prev').addEventListener('click', () => step(-1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  document.querySelectorAll('.more-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const gallery = btn.previousElementSibling;
      const expanded = gallery.classList.toggle('expanded');
      const remaining = btn.getAttribute('data-remaining');
      btn.textContent = expanded ? 'Show fewer' : `+${remaining} more`;
    });
  });
});
