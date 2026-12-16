(() => {
  const hero = document.querySelector('.hero, .emotion-hero');
  if (!hero) return;
  const home = hero.matches('.hero');
  const paper = home ? getComputedStyle(hero.nextElementSibling).backgroundColor : '#fffbf5';
  hero.insertAdjacentHTML('beforeend', `<svg class="art-wave" aria-hidden="true" viewBox="0 0 1000 60" preserveAspectRatio="none">
    <path fill="${paper === 'rgba(0, 0, 0, 0)' ? '#faf7f2' : paper}" d="M0 30 Q125 -6 250 30 T500 30 T750 30 T1000 30 T1250 30 T1500 30 T1750 30 T2000 30 V61 H0Z"/>
  </svg>`);
  hero.querySelector('h1').insertAdjacentHTML('beforeend', `<svg class="art-stroke" aria-hidden="true" viewBox="0 0 320 20" preserveAspectRatio="none">
    <path d="M5 14 Q122 -3 312 8 Q222 7 146 16" pathLength="1" fill="none" stroke="${home ? '#e9c468' : '#eb9479'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`);
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('art-arrive');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.emotion-section h2,.emotion-section article,.story-copy,.hero ~ section h2').forEach(el => {
    if (el.matches('article')) el.style.setProperty('--delay', (Array.from(el.parentNode.children).indexOf(el) % 4) * 90 + 'ms');
    reveal.observe(el);
  });
})();

(() => {
  const frame = document.querySelector('.hero-right');
  if (!frame) return;
  const photos = [frame.querySelector('img')];
  for (const [file, alt] of [['flower-work','孩子的花朵創作'],['collage-mural','孩子共同完成的拼貼壁畫']]) {
    const photo = new Image();
    photo.src = 'assets/site-life/' + file + '.jpg';
    photo.alt = alt;
    photo.className = 'next-photo';
    photo.setAttribute('aria-hidden','true');
    frame.append(photo);
    photos.push(photo);
  }
  frame.insertAdjacentHTML('beforeend','<div class="art-controls" role="group" aria-label="課堂照片"><button aria-label="上一張">←</button><button></button><button aria-label="下一張">→</button></div>');
  const [prev, toggle, next] = frame.querySelectorAll('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches, index = 0, timer;
  function show(step) {
    index = (index + step + photos.length) % photos.length;
    photos.forEach((photo, i) => {
      photo.classList.toggle('active', i === index);
      photo.setAttribute('aria-hidden', String(i !== index));
    });
  }
  function playback(on) {
    playing = on;
    clearInterval(timer);
    if (on) timer = setInterval(() => show(1), 5400);
    toggle.textContent = on ? 'Ⅱ' : '▶';
    toggle.setAttribute('aria-label', on ? '暫停輪播' : '播放輪播');
  }
  prev.onclick = () => { playback(false); show(-1); };
  next.onclick = () => { playback(false); show(1); };
  toggle.onclick = () => playback(!playing);
  motion.onchange = () => playback(!motion.matches);
  playback(playing);
})();
