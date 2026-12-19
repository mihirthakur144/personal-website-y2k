/*
  The pixel avatar at his table: reads, sips tea, listens to music.
  Click him and he waves "Hi!", says sorry, and goes back to his book.
  On the third click he packs up and walks out, then comes back 15 seconds later.
  assets/avatar-tea.png is a sheet of 96 x 80 frames, 16 across:
  row 0 reading, 1 sipping tea, 2 waving, 3 talking,
  4 closing the book and standing up, 5 walking left then right, 6 the empty table.

  The earlier avatar that walks around is kept in avatar-walking.js.
  To bring him back, set avatar to "walking" in content.js.
*/
class TeaAvatar {
  constructor() {
    for (const id of ['stage', 'me', 'shadow', 'say', 'walker']) this[id] = document.getElementById(id);
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.mode = 'read'; this.t = 0; this.clicks = 0; this.lastClick = 0; this.step = 0; this.startX = 0; this.scale = 1;
    this.me.classList.add('tea');
    this.me.addEventListener('click', () => this.greet());
    this.draw();
    setInterval(() => this.tick(), 110);
  }
  draw() {
    const w = this.stage.clientWidth, h = this.stage.clientHeight; if (!w || !h) return;
    const k = Math.max(1, Math.floor(Math.min(h / 92, w / 100) * 4) / 4), x = Math.round(w / 2 - 48 * k), y = Math.round(h * 0.95 - 78 * k);
    const still = this.still.matches, walking = this.mode === 'out' || this.mode === 'in';
    const [row, col] = {
      read: [0, still ? 0 : this.t % 16],
      sip: [1, still ? 8 : this.t % 16],
      wave: [2, still ? 4 : this.t % 16],
      sorry: [3, still ? 5 : this.t % 16],
      pack: [4, still ? 0 : Math.max(0, Math.min(15, this.t - 6))],
      unpack: [4, still ? 0 : Math.max(0, 15 - this.t)]
    }[this.mode] || [6, 0];
    this.scale = k; this.startX = x;
    this.me.style.backgroundPosition = -col * 96 + 'px ' + -row * 80 + 'px';
    this.me.style.transform = `translate(${x}px,${y}px) scale(${k})`;
    this.shadow.style.transform = `translate(${x + Math.round(18 * k)}px,${y + Math.round(67 * k)}px) scale(${k * 1.8})`;
    this.walker.style.visibility = walking ? 'visible' : 'hidden';
    this.walker.style.backgroundPosition = -(this.t % 8 + (this.mode === 'in' ? 8 : 0)) * 96 + 'px -400px';
    this.walker.style.transform = `translate(${x + Math.round((this.step - 14) * k)}px,${y + Math.round(3 * k)}px) scale(${k})`;
  }
  go(mode) { this.mode = mode; this.t = 0; }
  tick() {
    this.t++;
    if (this.clicks && Date.now() - this.lastClick > 20000) this.clicks = 0;
    const still = this.still.matches, edge = -(this.startX / this.scale + 70);
    if (this.mode === 'read' && this.t >= 48) this.go('sip');
    else if (this.mode === 'sip' && this.t >= 16) this.go('read');
    else if (this.mode === 'wave' && this.t >= 22) { this.go('sorry'); this.speak("Sorry, I'm reading.", false, 3000); }
    else if (this.mode === 'sorry' && this.t >= 29) this.go('read');
    else if (this.mode === 'pack' && this.t >= 24) { this.step = 0; this.go(still ? 'away' : 'out'); this.backAt = Date.now() + 15000; }
    else if (this.mode === 'out') { this.step -= 2; if (this.step < edge) { this.go('away'); this.backAt = Date.now() + 15000; } }
    else if (this.mode === 'away' && Date.now() >= this.backAt) { this.clicks = 0; this.step = edge; this.go(still ? 'read' : 'in'); }
    else if (this.mode === 'in') { this.step = Math.min(0, this.step + 2); if (this.step === 0) this.go('unpack'); }
    else if (this.mode === 'unpack' && this.t >= 18) this.go('read');
    this.draw();
  }
  greet() {
    if (!['read', 'sip', 'wave', 'sorry'].includes(this.mode)) return;
    this.clicks++; this.lastClick = Date.now();
    if (this.clicks >= 3) { this.go('pack'); this.speak("All right, I'ma head out.", false, 4000); }
    else if (this.mode === 'read' || this.mode === 'sip') { this.go('wave'); this.speak('Hi!', false, 2300); }
    this.draw();
  }
  speak(text, mad, ms) {
    this.say.textContent = text; this.say.hidden = false;
    clearTimeout(this.hush);
    this.hush = setTimeout(() => { this.say.hidden = true; }, ms || 2400);
  }
}

const avatar = SITE.avatar === 'walking' ? new WalkingAvatar() : new TeaAvatar();

document.getElementById('cv').addEventListener('click', () => {
  if (!SITE.cv) { avatar.speak('My CV goes here soon.'); return; }
  const a = document.createElement('a');
  a.href = SITE.cv; a.download = ''; a.click();
});
