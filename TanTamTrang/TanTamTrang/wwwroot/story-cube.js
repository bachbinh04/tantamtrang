(() => {
  const faces = Array.from(document.querySelectorAll('.story-face'));
  if (!faces.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pictures = ['images/about/hero.jpg', ...Array.from({length:6}, (_, i) => `images/my-story-0${i + 1}.jpg`), 'images/about/portrait.jpg'];
  const edgeTop = document.querySelector('.story-edge-top');
  const edgeBottom = document.querySelector('.story-edge-bottom');
  let current = 0;
  let moving = false;
  let lastWheel = 0;
  let touchStart = null;

  function update() {
    faces.forEach((face, index) => {
      face.hidden = index !== current;
      face.inert = index !== current;
      face.setAttribute('aria-hidden', index !== current ? 'true' : 'false');
    });
    edgeTop.style.backgroundImage = `url('${pictures[(current - 1 + pictures.length) % pictures.length]}')`;
    edgeBottom.style.backgroundImage = `url('${pictures[(current + 1) % pictures.length]}')`;

  }

  function turn(step) {
    const target = (current + step + faces.length) % faces.length;
    if (moving || document.documentElement.classList.contains('lb-lock')) return;
    const from = faces[current];
    const to = faces[target];
    if (reduced.matches || typeof document.body.animate !== 'function') { current = target; to.scrollTop = 0; update(); return; }
    moving = true;
    to.hidden = false;
    to.inert = true;
    to.style.visibility = 'hidden';
    to.scrollTop = 0;
    const fromImage = from.querySelector('.story-image, .story-cover-image');
    const toImage = to.querySelector('.story-image, .story-cover-image');
    const rect = (fromImage || toImage).getBoundingClientRect();
    const stage = document.createElement('div');
    stage.className = 'story-image-roll';
    stage.setAttribute('aria-hidden', 'true');
    Object.assign(stage.style, { left:`${rect.left}px`, top:`${rect.top}px`, width:`${rect.width}px`, height:`${rect.height}px` });
    const box = document.createElement('div');
    box.className = 'story-image-box';
    const depth = rect.height / 2;
    const direction = step > 0 ? 1 : -1;
    const front = document.createElement('div');
    const incoming = document.createElement('div');
    front.className = incoming.className = 'story-image-plane';
    front.style.backgroundImage = `url('${pictures[current]}')`;
    incoming.style.backgroundImage = `url('${pictures[target]}')`;
    front.style.transform = `translateZ(${depth}px)`;
    incoming.style.transform = `rotateX(${-90 * direction}deg) translateZ(${depth}px)`;
    box.append(front, incoming);
    stage.appendChild(box);
    document.body.appendChild(stage);
    if (fromImage) fromImage.style.visibility = 'hidden';
    if (toImage) toImage.style.visibility = 'hidden';
    const animation = box.animate([
      { transform:`translateZ(${-depth}px) rotateX(0deg)` },
      { transform:`translateZ(${-depth}px) rotateX(${90 * direction}deg)` }
    ], {duration:950, easing:'cubic-bezier(.45,0,.2,1)', fill:'both'});
    const midpoint = setTimeout(() => {
      current = target;
      update();
      to.style.visibility = '';
    }, 475);
    animation.finished.catch(() => {}).then(() => {
      clearTimeout(midpoint);
      current = target;
      update();
      to.style.visibility = '';
      if (fromImage) fromImage.style.visibility = '';
      if (toImage) toImage.style.visibility = '';
      animation.cancel();
      stage.remove();
      moving = false;
    });
  }

  window.addEventListener('wheel', event => {
    if (document.documentElement.classList.contains('lb-lock') || Math.abs(event.deltaY) < 8) return;
    const face = faces[current];
    const down = event.deltaY > 0;
    const canScroll = down ? face.scrollTop + face.clientHeight < face.scrollHeight - 2 : face.scrollTop > 2;
    if (canScroll) return;
    event.preventDefault();
    const now = Date.now();
    if (moving || now - lastWheel < 950) return;
    lastWheel = now;
    turn(down ? 1 : -1);
  }, {passive:false});
  document.querySelector('.story-stage').addEventListener('touchstart', event => {
    touchStart = {y:event.changedTouches[0].clientY, scroll:faces[current].scrollTop};
  }, {passive:true});
  document.querySelector('.story-stage').addEventListener('touchend', event => {
    if (!touchStart || document.documentElement.classList.contains('lb-lock')) return;
    const distance = event.changedTouches[0].clientY - touchStart.y;
    const face = faces[current];
    const atBottom = face.scrollTop + face.clientHeight >= face.scrollHeight - 2;
    if (Math.abs(distance) > 70 && Math.abs(face.scrollTop - touchStart.scroll) < 4 && (distance < 0 ? atBottom : face.scrollTop <= 0)) turn(distance < 0 ? 1 : -1);
    touchStart = null;
  }, {passive:true});
  window.addEventListener('keydown', event => {
    if (event.target.closest('a,button,input,textarea,select') || document.documentElement.classList.contains('lb-lock')) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); turn(event.key === 'ArrowDown' ? 1 : -1); }
  });
  document.body.classList.add('story-cube-ready');
  update();
})();
