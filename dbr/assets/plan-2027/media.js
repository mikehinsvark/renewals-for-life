(() => {
  'use strict';
  const menu = document.getElementById('mobileNav');
  const menuButton = document.getElementById('menuToggle');
  function closeMenu(restoreFocus = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    menuButton.textContent = '☰';
    if (restoreFocus) menuButton.focus();
  }
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  window.matchMedia('(min-width: 921px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  const viewer = document.getElementById('imageViewer');
  const viewerImage = document.getElementById('viewerImage');
  const zoomButton = document.getElementById('zoomViewer');
  document.querySelectorAll('[data-image-viewer],#studyGraphic').forEach(link => {
    link.addEventListener('click', event => {
      if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img');
      const research = link.id === 'studyGraphic';
      viewer.classList.toggle('show-study',research);
      viewer.querySelector('.viewer-image-wrap').scrollTo(0,0);
      viewerImage.src = research ? image.src : link.href;
      viewerImage.alt = image.alt;
      document.getElementById('viewerCaption').textContent = image.alt;
      viewer.classList.remove('is-zoomed');
      zoomButton.textContent = 'Zoom in';
      zoomButton.setAttribute('aria-pressed', 'false');
      viewer.showModal();
      viewer.querySelector('.viewer-image-wrap').scrollTo(0,0);
    });
  });
  const slides = [...document.querySelectorAll('[data-image-viewer]')];
  function step(n){
    if(viewer.classList.contains('show-study'))return;
    let i=slides.findIndex(a=>a.href===viewerImage.src);
    const next=slides[(i+n+slides.length)%slides.length];
    viewerImage.src=next.href;
    viewerImage.alt=next.querySelector('img').alt;
    document.getElementById('viewerCaption').textContent=viewerImage.alt;
    viewer.classList.remove('is-zoomed');
    zoomButton.textContent='Zoom in';zoomButton.setAttribute('aria-pressed','false');
  }
  document.getElementById('prevSlide').onclick=()=>step(-1);
  document.getElementById('nextSlide').onclick=()=>step(1);
  viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
  document.getElementById('closeViewer').addEventListener('click', () => viewer.close());
  zoomButton.addEventListener('click', () => {
    const zoomed = viewer.classList.toggle('is-zoomed');
    zoomButton.textContent = zoomed ? 'Fit image' : 'Zoom in';
    zoomButton.setAttribute('aria-pressed', String(zoomed));
  });
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
})();
