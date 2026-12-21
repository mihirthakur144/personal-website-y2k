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

  function picture(pic, i, total, item) {
    const src = typeof pic === 'string' ? pic : pic.src, caption = typeof pic === 'string' ? '' : pic.caption || '';
    const isVideo = /\.(mp4|webm|mov)$/i.test(src), label = (isVideo ? 'video ' : 'picture ') + (i + 1);
    const shot = make('div', 'shot'), bar = make('div', 'bar vbar'), zoom = make('button', 'zoom');
    bar.append(make('span', '', caption || (i + 1) + ' of ' + total), make('small', '', 'Click to close'));
    bar.addEventListener('click', shrink);
    zoom.type = 'button'; zoom.setAttribute('aria-label', 'Enlarge ' + label);
    const slot = make(isVideo ? 'video' : src ? 'img' : 'span', 'slot', src ? undefined : 'Image ' + (i + 1));
    if (isVideo) { slot.src = src + '#t=0.1'; slot.muted = true; slot.playsInline = true; slot.preload = 'metadata'; }
    else if (src) { slot.src = src; slot.alt = caption || item.title + ', picture ' + (i + 1); }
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
    const p = make('p'), link = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/g;
    let from = 0, hit;
    while ((hit = link.exec(text))) {
      const a = make('a', '', hit[1]);
      a.href = hit[2];
      if (!hit[2].startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
      p.append(text.slice(from, hit.index), a); from = link.lastIndex;
    }
    p.append(text.slice(from)); return p;
  }

  /* Music recs, laid out like an XP "My Music" folder. The first page holds one folder per genre; each genre folder
     holds its playlists as CDs. A toolbar with Back and an address bar sits on top, and a blue task panel on the left. */
  const folderIcon = '<svg width="48" height="48" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'
    + '<path d="M1 3h5l1 1h7v1H1Z" fill="#B88A1E"/><path d="M1 4h1v9H1Z" fill="#B88A1E"/>'
    + '<path d="M2 4h4l1 1h7v8H2Z" fill="#F4C842"/>'
    + '<path d="M6 6h6v5H6Z" fill="#C9D6F0"/><path d="M8 7h2v3H8Z" fill="#7F9DB9"/>'
    + '<path d="M1 7h13l1 0-1 7H1Z" fill="#FFDF7A"/><path d="M1 13h13v1H1Z" fill="#B88A1E"/><path d="M14 7h1l-1 7h-1Z" fill="#D9A93A"/>'
    + '<path d="M2 8h11v1H2Z" fill="#FFF0B8"/></svg>';
  const backIcon = '<svg width="20" height="20" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true">'
    + '<path d="M3 0h4v1h1v1h1v1h1v4H9v1H8v1H7v1H3V9H2V8H1V7H0V3h1V2h1V1h1Z" fill="#2E9E2E"/>'
    + '<path d="M4 2h1v1H4v1h4v2H4v1h1v1H4V7H3V6H2V4h1V3h1Z" fill="#FFFFFF"/></svg>';

  function explorer(section, item, isRoot) {
    const wrap = make('div', 'explorer'), bar = make('div', 'xbar'), back = make('button', 'xback'), addr = make('div', 'xaddr');
    back.type = 'button'; back.innerHTML = backIcon; back.append(make('span', '', 'Back'));
    /* In a genre, Back goes up to the main music folder; in the main folder, it goes home. */
    back.setAttribute('aria-label', 'Back to ' + (isRoot ? SITE.home.label : section.label));
    back.addEventListener('click', () => show(isRoot ? 0 : musicRoot(section)));
    addr.append(make('span', 'xlabel', 'Address'));
    const path = make('span', 'xpath'); path.innerHTML = folderIcon.replace(/width="48" height="48"/, 'width="16" height="16"');
    path.append(section.label + (isRoot ? '' : ' \\ ' + item.title)); addr.append(path);
    bar.append(back, addr);

    const box = make('div', 'folder'), tasks = make('aside', 'tasks'), files = make('div', 'files');
    const panel = (name) => { const p = make('section', 'tpanel'), body = make('div', 'tbody'); p.append(make('h3', '', name), body); tasks.append(p); return body; };
    const link = (words, to) => { const go = make('button', 'task', words); go.type = 'button'; go.addEventListener('click', () => show(to)); return go; };

    if (isRoot) {
      files.setAttribute('aria-label', section.label + ' folders');
      section.items.forEach((genre) => {
        const tile = make('button', 'cd fold');
        tile.type = 'button'; tile.innerHTML = folderIcon; tile.append(make('span', '', genre.title));
        tile.setAttribute('aria-label', 'Open ' + genre.title + ', ' + genre.playlists.length + ' playlists');
        tile.addEventListener('click', () => show(pages.findIndex((p) => p.item === genre)));
        files.append(tile);
      });
      const details = panel('Details');
      details.append(make('b', '', section.label), make('p', '', section.items.length + ' folders'),
        make('p', '', section.items.reduce((n, g) => n + g.playlists.length, 0) + ' Spotify playlists'));
      panel('Other places').append(link(SITE.home.label, 0));
    } else {
      files.setAttribute('role', 'listbox'); files.setAttribute('aria-label', item.title + ' playlists');
      const doTasks = panel('Music tasks'), details = panel('Details'), places = panel('Other places');
      const open = make('a', 'task', 'Open in Spotify');
      open.target = '_blank'; open.rel = 'noopener';
      doTasks.append(open, make('p', 'tdim', item.playlists.length + ' playlists'));
      places.append(link(section.label, musicRoot(section)));
      section.items.filter((other) => other !== item).forEach((other) => places.append(link(other.title, pages.findIndex((p) => p.item === other))));
      const url = (id) => 'https://open.spotify.com/playlist/' + id;
      const tiles = item.playlists.map(([name, id], i) => {
        const tile = make('button', 'cd'), disc = make('img');
        tile.type = 'button'; tile.setAttribute('role', 'option'); tile.title = touch.matches ? 'Tap to open in Spotify' : 'Double-click to open in Spotify';
        disc.src = 'assets/disc-still.png'; disc.alt = ''; disc.width = disc.height = 48;
        tile.append(disc, make('span', '', name));
        tile.addEventListener('click', () => { pick(i); if (touch.matches) window.open(url(id), '_blank', 'noopener'); });
        tile.addEventListener('dblclick', () => window.open(url(id), '_blank', 'noopener'));
        tile.addEventListener('keydown', (e) => {
          const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (e.key === 'Enter') window.open(url(id), '_blank', 'noopener');
          else if (e.key === 'Backspace') show(musicRoot(section));
          else if (step) { e.preventDefault(); pick((i + step + tiles.length) % tiles.length, true); }
        });
        files.append(tile); return tile;
      });
      const pick = (i, focus) => {
        const [name, id, songs] = item.playlists[i];
        tiles.forEach((t, k) => {
          t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1;
          t.querySelector('img').src = 'assets/disc' + (k === i && !calm.matches ? '.gif' : '-still.png');
        });
        if (focus) tiles[i].focus();
        open.href = url(id); open.setAttribute('aria-label', 'Open ' + name + ' in Spotify');
        details.replaceChildren(make('b', '', name), make('p', '', 'Spotify playlist'), make('p', '', 'Genre: ' + item.title), make('p', '', songs + ' songs'));
      };
      pick(0);
    }
    box.append(tasks, files); wrap.append(bar, box); return wrap;
  }

  /* Phones: the menu opens from a button in the top bar, and every page change brings the text window into view. */
  const phone = window.matchMedia('(max-width: 820px)'), touch = window.matchMedia('(pointer: coarse)');
  let started = false;
  function menuOpen(open) {
    $('window').classList.toggle('menu-open', open);
    $('menuBtn').setAttribute('aria-expanded', open); $('menuShade').hidden = !open;
    if (open) $('menuWin').style.top = Math.max(10, $('menuBtn').getBoundingClientRect().bottom + 8) + 'px';
  }

  /* Every page in order: home, then each item of each shown section. The arrows walk through this list. */
  const sections = [SITE.home, ...SITE.menu.filter((m) => !m.hidden && !m.inBar)];
  const pages = [{ section: SITE.home, item: SITE.home }];
  let current = 0;

  function show(index) {
    current = (index + pages.length) % pages.length;
    const { section, item } = pages[current];
    shrink();
    /* Nothing to go back to on the first page. Hand keyboard focus on before the button goes gray. */
    if (current === 0 && document.activeElement === $('prev')) $('next').focus();
    $('prev').disabled = current === 0;
    $('prev').hidden = $('next').hidden = !!pages[current].music;

    const article = make('article'), heading = make('div', 'heading');
    let mark = icon(section.icon, 44);
    if (item.logo) { mark = make('img', 'logo'); mark.src = item.logo; mark.alt = ''; if (item.logoHeight) mark.style.height = item.logoHeight + 'px'; }
    if (pages[current].music && !pages[current].root) { mark = make('span', 'fmark'); mark.innerHTML = folderIcon; }
    heading.append(mark, make('h1', '', item.title));
    /* Pictures sit between the paragraphs: paragraph 1, picture 1, paragraph 2, picture 2, and any left over at the end. */
    article.append(heading, ...(item.role ? [make('p', 'role', item.role)] : []));
    if (pages[current].music) article.append(explorer(section, item, !!pages[current].root));
    /* Each entry: null for none, one picture, or a list of pictures shown side by side.
       A picture is a path, or { src, caption } for an italic caption underneath. */
    const groups = item.images.map((e) => (e === null ? null : Array.isArray(e) ? e : [e]));
    const total = groups.reduce((sum, g) => sum + (g ? g.length : 0), 0);
    let n = 0;
    const shots = groups.map((g) => {
      if (!g) return null;
      const row = make('div', 'shotrow');
      g.forEach((pic) => {
        const shot = picture(pic, n++, total, item), cap = typeof pic === 'string' ? '' : pic.caption;
        if (cap) shot.append(make('p', 'caption', cap));
        row.append(shot);
      });
      return row;
    });
    item.text.forEach((t, i) => { article.append(paragraph(t)); if (shots[i]) article.append(shots[i]); });
    article.append(...shots.slice(item.text.length).filter(Boolean));
    if (item.link || item.linkText) {
      const p = make('p'), a = make(item.link ? 'a' : 'span', 'link', item.linkText || item.link);
      if (item.link) { a.href = item.link; a.target = '_blank'; a.rel = 'noopener'; }
      p.append(a);
      (item.moreLinks || []).forEach(([words, url]) => {
        const more = make('a', 'link', words);
        more.href = url; more.target = '_blank'; more.rel = 'noopener';
        p.append(' \u00b7 ', more);
      });
      article.append(p);
    }
    if (item.note) article.append(make('p', 'note', item.note));
    $('article').replaceChildren(article); $('text').scrollTop = 0;
    if (started && phone.matches) {
      menuOpen(false);
      const top = document.querySelector('.w-text').getBoundingClientRect().top;
      if (top < 0 || top > innerHeight * 0.25) window.scrollTo({ top: scrollY + top - 8, behavior: calm.matches ? 'auto' : 'smooth' });
    }
    $('where').textContent = current === 0 ? SITE.home.label : (section.label + ' \u2014 ' + pages[current].path).replace(/ \u2014 $/, '');

    document.querySelectorAll('.bb[data-section]').forEach((b) => b.classList.toggle('on', b.dataset.section === section.label));
    pages.forEach((page, i) => {
      if (!page.row) return;
      page.row.classList.toggle('on', i === current);
      if (i === current) page.row.setAttribute('aria-current', 'page'); else page.row.removeAttribute('aria-current');
    });
  }

  /* The menu is a tree that starts fully open. The minus box folds a section away, the plus opens it again. */
  const signs = { open: '<svg width="7" height="7" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 3h7v1H0Z" fill="#03061A"/></svg>',
    shut: '<svg width="7" height="7" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 0h1v3h3v1H4v3H3V4H0V3h3Z" fill="#03061A"/></svg>' };
  sections.forEach((section) => {
    const li = make('li'), row = make('button', 'row head');
    row.type = 'button'; $('menu').append(li); li.append(row);
    if (!section.items) {
      row.append(icon(section.icon, 22), make('span', '', section.label));
      row.addEventListener('click', () => show(0));
      pages[0].row = row; return;
    }
    const sign = make('span', 'sign'), list = make('ul');
    sign.innerHTML = signs.open; row.setAttribute('aria-expanded', 'true');
    row.append(sign, icon(section.icon, 22), make('span', '', section.label));
    row.addEventListener('click', () => {
      list.hidden = !list.hidden;
      sign.innerHTML = list.hidden ? signs.shut : signs.open;
      row.setAttribute('aria-expanded', !list.hidden);
    });
    /* An item can be a group of items with its own fold-away heading. */
    const addItems = (items, into, path) => items.forEach((item) => {
      const it = make('li');
      if (item.group) {
        const head = make('button', 'row head sub'), mark = make('span', 'sign'), inner = make('ul');
        head.type = 'button'; mark.innerHTML = signs.open; head.setAttribute('aria-expanded', 'true');
        head.append(mark, make('span', '', item.group));
        head.addEventListener('click', () => {
          inner.hidden = !inner.hidden;
          mark.innerHTML = inner.hidden ? signs.shut : signs.open;
          head.setAttribute('aria-expanded', !inner.hidden);
        });
        it.append(head, inner); into.append(it);
        addItems(item.items, inner, path + item.group + ' \u2014 '); return;
      }
      const b = make('button', 'row', item.title + (item.year ? ' (' + item.year + ')' : '')), index = pages.length;
      b.type = 'button'; b.addEventListener('click', () => show(index));
      pages.push({ section, item, row: b, path }); it.append(b); into.append(it);
    });
    addItems(section.items, list, '');
    li.append(list);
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

  /* Sections marked inBar get a button in the top bar. A section of playlists opens as a folder of genre folders,
     outside the arrows' order; any other section's pages come after the menu's in the arrows' order. */
  SITE.menu.filter((m) => m.inBar && !m.hidden).forEach((section) => {
    const b = make('button', 'cv bb'), first = pages.length, music = section.items.every((i) => i.playlists);
    b.type = 'button'; b.dataset.section = section.label;
    b.append(icon(section.icon, 16), make('span', '', section.label));
    b.addEventListener('click', () => show(first));
    if (music) pages.push({ section, item: { title: section.label, text: [], images: [] }, path: '', music: true, root: true });
    section.items.forEach((item) => pages.push({ section, item, path: '', music }));
    $('barButtons').append(b);
  });
  function musicRoot(section) { return pages.findIndex((p) => p.root && p.section === section); }
  /* The arrows step through every page except the music folders. */
  const step = (by) => { let i = current; do { i = (i + by + pages.length) % pages.length; } while (pages[i].music); show(i); };

  /* Light and dark mode. Starts from the visitor's system setting and remembers their choice. */
  const sun = '<svg width="13" height="13" viewBox="0 0 13 13" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 0h1v2H6ZM6 11h1v2H6ZM0 6h2v1H0ZM11 6h2v1h-2ZM2 2h1v1H2ZM10 2h1v1h-1ZM2 10h1v1H2ZM10 10h1v1h-1ZM5 3h3v1h1v1h1v3H9v1H8v1H5V9H4V8H3V5h1V4h1Z" fill="#03061A"/></svg>';
  const moon = '<svg width="13" height="13" viewBox="0 0 13 13" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 0h3v1H6v1H5v2H4v4h1v1h1v1h2v1h3v1h-1v1H5v-1H3v-1H2V9H1V7H0V4h1V2h1V1h3Z" fill="#03061A"/></svg>';
  let dark;
  try { dark = localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && matchMedia('(prefers-color-scheme: dark)').matches); }
  catch (e) { dark = matchMedia('(prefers-color-scheme: dark)').matches; }
  const setTheme = () => {
    $('window').classList.toggle('dark', dark);
    $('theme').innerHTML = (dark ? sun : moon) + '<span>' + (dark ? 'Light mode' : 'Dark mode') + '</span>';
  };
  $('theme').addEventListener('click', () => { dark = !dark; setTheme(); try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {} });
  setTheme();

  $('name').textContent = SITE.name;
  if (!SITE.name.startsWith('[')) document.title = SITE.name;
  $('shade').addEventListener('click', shrink);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && enlarged) shrink(); });
  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  $('menuBtn').addEventListener('click', () => menuOpen(!$('window').classList.contains('menu-open')));
  $('menuShade').addEventListener('click', () => menuOpen(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('window').classList.contains('menu-open')) { menuOpen(false); $('menuBtn').focus(); } });
  phone.addEventListener('change', () => { if (!phone.matches) menuOpen(false); });
  show(0); started = true;
})();
