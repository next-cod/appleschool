// ===== Версия для слабовидящих =====
(function(){
  const STORAGE = 'a11y-settings-v1';
  const defaults = { on:false, theme:'white', size:'md', images:'on', spacing:'normal' };

  function load(){
    try{ return Object.assign({}, defaults, JSON.parse(localStorage.getItem(STORAGE)||'{}')); }
    catch(e){ return {...defaults}; }
  }
  function save(s){ localStorage.setItem(STORAGE, JSON.stringify(s)); }

  function apply(s){
    const b = document.body;
    b.classList.toggle('a11y-on', s.on);
    ['white','black','beige','blue'].forEach(t=>b.classList.toggle('a11y-theme-'+t, s.on && s.theme===t));
    ['md','lg','xl'].forEach(z=>b.classList.toggle('a11y-size-'+z, s.on && s.size===z));
    b.classList.toggle('a11y-images-off', s.on && s.images==='off');
    b.classList.toggle('a11y-spacing-wide', s.on && s.spacing==='wide');
    // обновить активные кнопки
    document.querySelectorAll('.a11y-btn[data-key]').forEach(btn=>{
      const k = btn.dataset.key, v = btn.dataset.val;
      btn.classList.toggle('active', s[k]===v);
    });
  }

  function buildPanel(){
    const panel = document.createElement('div');
    panel.className = 'a11y-panel';
    panel.id = 'a11y-panel';
    panel.innerHTML = `
      <div class="container">
        <div class="a11y-group">
          <b>Цвет:</b>
          <button class="a11y-btn" data-key="theme" data-val="white" title="Чёрным по белому">А</button>
          <button class="a11y-btn" data-key="theme" data-val="black" style="background:#000;color:#fff" title="Белым по чёрному">А</button>
          <button class="a11y-btn" data-key="theme" data-val="beige" style="background:#f7f3d6;color:#4d4b43" title="Тёмным по бежевому">А</button>
          <button class="a11y-btn" data-key="theme" data-val="blue" style="background:#9dd1ff;color:#063462" title="Тёмно-синим по голубому">А</button>
        </div>
        <div class="a11y-group">
          <b>Размер:</b>
          <button class="a11y-btn" data-key="size" data-val="md">A</button>
          <button class="a11y-btn" data-key="size" data-val="lg" style="font-size:18px">A</button>
          <button class="a11y-btn" data-key="size" data-val="xl" style="font-size:22px">A</button>
        </div>
        <div class="a11y-group">
          <b>Интервал:</b>
          <button class="a11y-btn" data-key="spacing" data-val="normal">Обычный</button>
          <button class="a11y-btn" data-key="spacing" data-val="wide">Большой</button>
        </div>
        <div class="a11y-group">
          <b>Изображения:</b>
          <button class="a11y-btn" data-key="images" data-val="on">Вкл.</button>
          <button class="a11y-btn" data-key="images" data-val="off">Выкл.</button>
        </div>
        <button class="a11y-close" id="a11y-close">Обычная версия</button>
      </div>
    `;
    document.body.insertBefore(panel, document.body.firstChild);

    panel.addEventListener('click', e=>{
      const btn = e.target.closest('.a11y-btn');
      if (btn){
        const s = load();
        s[btn.dataset.key] = btn.dataset.val;
        s.on = true;
        save(s); apply(s);
        return;
      }
      if (e.target.id === 'a11y-close'){
        const s = load(); s.on = false; save(s); apply(s);
        panel.classList.remove('open');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    buildPanel();
    const s = load();
    apply(s);
    if (s.on) document.getElementById('a11y-panel').classList.add('open');

    document.querySelectorAll('.a11y-toggle').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const panel = document.getElementById('a11y-panel');
        const willOpen = !panel.classList.contains('open');
        panel.classList.toggle('open', willOpen);
        const s = load();
        s.on = willOpen;
        save(s); apply(s);
      });
    });
  });
})();
