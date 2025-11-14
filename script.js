/* === TILT EFFECT === */
(function(){
  const tiltElems = document.querySelectorAll('[data-tilt]');
  const settings = { max: 14, perspective: 800, scale: 1.02, speed: 150 };

  function onMove(e, el){
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * settings.max * -1;
    const rotateX = (y - 0.5) * settings.max;
    el.style.transform = `perspective(${settings.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${settings.scale},${settings.scale},${settings.scale})`;
  }

  function onEnter(e, el){
    el.style.transition = `transform ${settings.speed}ms cubic-bezier(.2,.9,.2,1)`;
  }

  function onLeave(e, el){
    el.style.transition = `transform ${settings.speed}ms cubic-bezier(.2,.9,.2,1)`;
    el.style.transform = `perspective(${settings.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;
  }

  tiltElems.forEach(el=>{
    el.addEventListener('mousemove', ev=> onMove(ev, el));
    el.addEventListener('mouseenter', ev=> onEnter(ev, el));
    el.addEventListener('mouseleave', ev=> onLeave(ev, el));
  });
})();

/* === GALLERY POPUP === */
(function(){
  const openBtn = document.querySelector('.photos-btn');
  const closeBtn = document.querySelector('.close-popup');
  const popup = document.getElementById('photo-popup');

  if(openBtn){
    openBtn.addEventListener('click', ()=> popup.style.display = 'flex');
  }
  if(closeBtn){
    closeBtn.addEventListener('click', ()=> popup.style.display = 'none');
  }
  if(popup){
    popup.addEventListener('click', e=> { if(e.target === popup) popup.style.display = 'none'; });
  }
})();

/* === CONTACT PREVIEW SHOW/HIDE === */
(function(){
  const wraps = document.querySelectorAll('.contact-item');
  wraps.forEach(wrap=>{
    const btn = wrap.querySelector('.contact-btn');
    const preview = wrap.querySelector('.preview-img');

    btn.addEventListener('mouseenter', ()=>{
      document.querySelectorAll('.preview-img').forEach(img => img.classList.remove('show'));
      preview.classList.add('show');
    });

    btn.addEventListener('mouseleave', ()=>{
      setTimeout(()=> preview.classList.remove('show'), 80);
    });

    if(preview){
      preview.addEventListener('mouseenter', ()=> preview.classList.add('show'));
      preview.addEventListener('mouseleave', ()=> preview.classList.remove('show'));
    }
  });
})();
