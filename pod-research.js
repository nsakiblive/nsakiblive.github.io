(() => {
  const dialog = document.querySelector('#pod-viewer');
  const image = document.querySelector('#pod-viewer-image');
  const title = document.querySelector('#pod-viewer-title');
  const caption = document.querySelector('#pod-viewer-caption');
  const original = document.querySelector('#pod-viewer-original');
  let opener;
  let previousOverflow = '';
  if (dialog && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-pod-image]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        title.textContent = link.closest('figure').querySelector('figcaption strong').textContent;
        caption.textContent = [...link.closest('figure').querySelector('figcaption').childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' ');
        original.href = link.href;
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();
      });
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow;
      image.removeAttribute('src');
      opener?.focus({preventScroll: true});
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
  const links = [...document.querySelectorAll('.pod-chapters a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin: '-20% 0px -55% 0px'});
    links.forEach(link => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
  }
})();
