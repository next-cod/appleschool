// ===== Apple-style interactions =====
document.addEventListener('DOMContentLoaded', () => {
  // Бургер-меню
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // Появление при скролле — мягкий ease, без повторов
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Шапка плотнеет при скролле (Apple style)
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 8) header.style.background = 'rgba(251,251,253,.92)';
      else header.style.background = '';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Параллакс-подсветка на карточках (mouse follow glow)
  const supportsHover = window.matchMedia('(hover: hover)').matches;
  if (supportsHover) {
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });
    });
  }

  // Лёгкий параллакс hero (mouse) — только desktop
  const aurora = document.querySelector('.hero-aurora');
  if (aurora && supportsHover) {
    document.querySelector('.hero')?.addEventListener('pointermove', (e) => {
      const w = window.innerWidth, h = window.innerHeight;
      const dx = (e.clientX / w - 0.5) * 14;
      const dy = (e.clientY / h - 0.5) * 14;
      aurora.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
  }

  // Плавный скролл по якорям
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id && id.length > 1) {
        const t = document.querySelector(id);
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
    });
  });

  // Hero-видео: играем при входе в зону видимости, замораживаем на последнем кадре,
  // перезапускаем с начала при следующем входе.
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.removeAttribute('loop');
    let inView = false;
    const playFromStart = () => {
      try { heroVideo.currentTime = 0; } catch (_) {}
      const p = heroVideo.play();
      if (p && p.catch) p.catch(() => {});
    };
    // Старт при загрузке, если видео в зоне видимости
    const vio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !inView) {
          inView = true;
          playFromStart();
        } else if (!e.isIntersecting) {
          inView = false;
          // Уходим — оставляем последний кадр без перемотки
        }
      });
    }, { threshold: 0.25 });
    vio.observe(heroVideo);
    // Когда видео закончилось — стоим на последнем кадре
    heroVideo.addEventListener('ended', () => {
      heroVideo.pause();
      // currentTime автоматически на конце; не трогаем
    });
  }

  // Год в подвале
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
