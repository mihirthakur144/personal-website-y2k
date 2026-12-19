/* Builds the menu, the text and the pictures from content.js. */
(() => {
  const $ = (id) => document.getElementById(id);
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const tints = ['#C9DBFF', '#FFD9B8', '#D5D0F5'];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuButtons = [];
  let enlarged = null;

  function icon(name, size) {
    const img = make('img');
    const pick = () => { img.src = 'assets/' + name + (calm.matches ? '-still.png' : '.gif'); };
    img.alt = ''; img.width = size; img.height = size; img.style.imageRendering = 'pixelated';
    pick(); calm.addEventListener('change', pick);
    return img;
  }

  function shrink() {
    if (!enlarged) return;
    enlarged.shot.classList.remove('big');
    if (enlarged.player) { enlarged.player.remove(); enlarged.button.hidden = false; }
    enlarged.button.setAttribute('aria-label', 'Enlarge ' + enlarged.label);
    enlarged = null; $('shade').hidden = true;
  }

  function picture(src, i, item) {
    const isVideo = /\.(mp4|webm|mov)$/i.test(src), label = (isVideo ? 'video ' : 'picture ') + (i + 1);
    const shot = make('div', 'shot'), bar = make('div', 'bar vbar'), zoom = make('button', 'zoom');
    bar.append(make('span', '', (i + 1) + ' of ' + item.images.length), make('small', '', 'Click to close'));
    bar.addEventListener('click', shrink);
    zoom.type = 'button'; zoom.setAttribute('aria-label', 'Enlarge ' + label);
    const slot = make(isVideo ? 'video' : src ? 'img' : 'span', 'slot', src ? undefined : 'Image ' + (i + 1));
    if (isVideo) { slot.src = src + '#t=0.1'; slot.muted = true; slot.playsInline = true; slot.preload = 'metadata'; }
    else if (src) { slot.src = src; slot.alt = item.title + ', picture ' + (i + 1); }
    else slot.style.background = tints[i % tints.length];
    zoom.append(slot);
    if (isVideo) {
      const play = make('span', 'play');
      play.innerHTML = '<svg width="20" height="28" viewBox="0 0 5 7" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1v1H3v1H2v1H1v1H0Z" fill="#03061A"/></svg>';
      zoom.append(play);
    }
    zoom.addEventListener('click', () => {
      if (enlarged) { shrink(); return; }
      enlarged = { shot, button: zoom, label };
      shot.classList.add('big'); $('shade').hidden = false;
      zoom.setAttribute('aria-label', 'Shrink ' + label);
      if (isVideo) {
        const player = make('video', 'player');
        player.src = src; player.controls = true; player.playsInline = true;
        zoom.hidden = true; shot.append(player); enlarged.player = player;
        player.play().catch(() => {});
      }
    });
    shot.append(bar, zoom); return shot;
  }

  /* A paragraph. [words](https://address) inside it becomes a link. */
  function paragraph(text) {
    const p = make('p'), link = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    let from = 0, hit;
    while ((hit = link.exec(text))) {
      const a = make('a', '', hit[1]);
      a.href = hit[2]; a.target = '_blank'; a.rel = 'noopener';
      p.append(text.slice(from, hit.index), a); from = link.lastIndex;
    }
    p.append(text.slice(from)); return p;
  }

  /* Every page in order: home, then each item of each menu. The arrows walk through this list. */
  const pages = [{ section: SITE.home, item: SITE.home }];
  let current = 0;

  function show(index) {
    current = (index + pages.length) % pages.length;
    const { section, item } = pages[current];
    shrink(); openMenu(null);
    /* Nothing to go back to on the first page. Hand keyboard focus on before the button goes gray. */
    if (current === 0 && document.activeElement === $('prev')) $('next').focus();
    $('prev').disabled = current === 0;

    const article = make('article'), heading = make('div', 'heading');
    heading.append(icon(section.icon, 64), make('h1', '', item.title));
    article.append(heading, ...(item.role ? [make('p', 'role', item.role)] : []), ...item.text.map(paragraph));
    if (item.link || item.linkText) {
      const p = make('p'), a = make(item.link ? 'a' : 'span', 'link', item.linkText || item.link);
      if (item.link) { a.href = item.link; a.target = '_blank'; a.rel = 'noopener'; }
      p.append(a); article.append(p);
    }
    $('text').replaceChildren(article); $('text').scrollTop = 0;

    $('pictures').replaceChildren(...item.images.map((src, i) => picture(src, i, item)));
  }

  /* Opens one list and closes the others. With nothing open, the current section is the dark blue one. */
  function openMenu(which) {
    menuButtons.forEach(({ button, list, section }) => {
      const open = !!list && button === which;
      if (list) { list.hidden = !open; button.setAttribute('aria-expanded', open); }
      button.classList.toggle('open', which ? open : section === pages[current].section);
    });
    pages.forEach((page, i) => {
      if (!page.button) return;
      page.button.classList.toggle('on', i === current);
      if (i === current) page.button.setAttribute('aria-current', 'page'); else page.button.removeAttribute('aria-current');
    });
  }

  [SITE.home, ...SITE.menu].forEach((section) => {
    const box = make('div'), button = make('button', 'top');
    button.type = 'button'; button.append(icon(section.icon, 40), make('span', '', section.label));
    box.append(button); $('menu').append(box);
    if (!section.items) {
      button.addEventListener('click', () => show(0));
      menuButtons.push({ button, section }); return;
    }
    const list = make('ul', 'drop'); list.hidden = true;
    button.insertAdjacentHTML('beforeend', '<svg width="18" height="12" viewBox="0 0 9 6" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h9v2H8v1H7v1H6v1H5v1H4V5H3V4H2V3H1V2H0Z" fill="currentColor"/></svg>');
    button.addEventListener('click', () => {
      openMenu(list.hidden ? button : null);
      if (!list.hidden) box.scrollIntoView({ block: 'nearest' });
    });
    section.items.forEach((item) => {
      const li = make('li'), b = make('button', 'item', item.title), index = pages.length;
      b.type = 'button'; b.addEventListener('click', () => { show(index); button.focus(); });
      pages.push({ section, item, button: b }); li.append(b); list.append(li);
    });
    box.append(list); menuButtons.push({ button, list, section });
  });

  /* One click swaps the strip for YouTube's own player, looping. It stays put while you change pages.
     YouTube refuses to play inside a page opened straight from disk, so there the strip is just a link. */
  const song = SITE.song, video = song && /(?:v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(song.youtube);
  if (video) {
    const fromDisk = location.protocol === 'file:', box = $('song');
    const strip = make(fromDisk ? 'a' : 'button', 'song'), words = make('span');
    strip.innerHTML = '<svg width="20" height="28" viewBox="0 0 5 7" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1v1H3v1H2v1H1v1H0Z" fill="#FF8A2B"/></svg>';
    words.append(make('strong', '', song.title), make('small', '', song.artist)); strip.append(words);
    strip.setAttribute('aria-label', 'Play ' + song.title + ' by ' + song.artist);
    if (fromDisk) { strip.href = song.youtube; strip.target = '_blank'; strip.rel = 'noopener'; }
    else {
      strip.type = 'button';
      strip.addEventListener('click', () => {
        const player = make('iframe'), stop = make('button', 'stop');
        player.title = song.title + ' by ' + song.artist;
        player.allow = 'autoplay; encrypted-media; picture-in-picture'; player.referrerPolicy = 'strict-origin-when-cross-origin';
        player.src = 'https://www.youtube-nocookie.com/embed/' + video[1] + '?autoplay=1&loop=1&playsinline=1&playlist=' + video[1];
        stop.type = 'button'; stop.setAttribute('aria-label', 'Stop the music');
        stop.innerHTML = '<svg width="18" height="18" viewBox="0 0 6 6" aria-hidden="true"><path d="M0 0h6v6H0Z" fill="#03061A"/></svg>';
        stop.addEventListener('click', () => { box.classList.remove('playing'); box.replaceChildren(strip); strip.focus(); });
        box.classList.add('playing'); box.replaceChildren(player, stop); stop.focus();
      });
    }
    box.append(strip); box.hidden = false;
  }

  $('name').textContent = SITE.name;
  if (!SITE.name.startsWith('[')) document.title = SITE.name;
  $('shade').addEventListener('click', shrink);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (enlarged) shrink(); else openMenu(null); } });
  $('prev').addEventListener('click', () => show(current - 1));
  $('next').addEventListener('click', () => show(current + 1));
  show(0);
})();
