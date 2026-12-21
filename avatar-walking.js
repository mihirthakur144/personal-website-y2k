/*
  The first pixel avatar, used when avatar is "walking" in content.js: wanders, waves, gets mad, leaves in smoke, walks back in.
  assets/avatar.png is a sheet of 64 x 80 frames, 16 facing directions across.
  Rows 0-7 walk, 8 stand, 9 blink, 10 wave then stomp, 11 jump then arms crossed.
  assets/smoke.png is 12 frames of 96 x 96.
*/
class WalkingAvatar {
  constructor() {
    for (const id of ['stage', 'me', 'shadow', 'puff', 'say', 'window']) this[id] = document.getElementById(id);
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.a = { x: 0.5, z: 0.55, dir: 0, mode: 'idle', t: 0, tx: 0.5, tz: 0.55, wait: 10, pokes: 0, calm: 0, face: 0 };
    this.me.addEventListener('click', () => this.poke());
    this.stage.addEventListener('pointermove', (e) => {
      const r = this.stage.getBoundingClientRect();
      this.a.face = Math.round(Math.max(-3, Math.min(3, ((e.clientX - r.left) / r.width - this.a.x) * 8)));
    });
    this.draw();
    setInterval(() => this.tick(), 90);
  }
  draw() {
    const s = this.stage, m = this.me, a = this.a; if (!s || !m) return;
    const w = s.clientWidth, h = s.clientHeight; if (!w || !h) return;
    const size = Math.min(h / 125, w / 120), k = Math.max(1, Math.round(size * (0.88 + a.z * 0.3) * 4) / 4);
    let c = a.dir, r = 8;
    if (a.mode === 'walk' || a.mode === 'back') r = a.t % 8;
    else if (a.mode === 'wave') { r = 10; c = a.t % 8; }
    else if (a.mode === 'mad' || a.mode === 'puff') { r = 10; c = 8 + a.t % 8; }
    else if (a.mode === 'jump') { r = 11; c = Math.min(7, a.t); }
    else if (a.mode === 'sulk') { r = 11; c = 8 + a.t % 8; }
    else if (a.t % 34 < 2) r = 9;
    const fx = a.x * w, fy = h * (0.79 + a.z * 0.16);
    m.style.backgroundPosition = -c * 64 + 'px ' + -r * 80 + 'px';
    m.style.transform = 'translate(' + Math.round(fx - 32 * k) + 'px,' + Math.round(fy - 75 * k) + 'px) scale(' + k + ')';
    const away = a.mode === 'gone' || (a.mode === 'puff' && a.t > 3), cloud = this.puff;
    m.style.visibility = away ? 'hidden' : 'visible';
    if (cloud) {
      cloud.style.visibility = a.mode === 'puff' && a.t < 12 ? 'visible' : 'hidden';
      cloud.style.backgroundPosition = -Math.min(11, a.t) * 96 + 'px 0px';
      cloud.style.transform = 'translate(' + Math.round(fx - 48 * k) + 'px,' + Math.round(fy - 90 * k) + 'px) scale(' + k + ')';
    }
    const sh = this.shadow; if (sh) sh.style.visibility = away ? 'hidden' : 'visible';
    if (sh) sh.style.transform = 'translate(' + Math.round(fx - 16 * k) + 'px,' + Math.round(fy - 4 * k) + 'px) scale(' + k + ')';
  }
  turn(to, n) {
    const a = this.a; let d = ((to - a.dir) % 16 + 16) % 16; if (d > 8) d -= 16;
    if (Math.abs(d) <= n) a.dir = ((to % 16) + 16) % 16; else a.dir = (a.dir + Math.sign(d) * n + 16) % 16;
    return a.dir === ((to % 16) + 16) % 16;
  }
  tick() {
    const a = this.a; a.t++;
    /* Clicks count up until he has been left alone for 15 seconds (ticks are 90 ms). */
    if (a.pokes && a.pokes < 8 && ++a.calm > 167) { a.pokes = 0; a.calm = 0; }
    if (a.mode === 'puff') { if (a.t > 12) { a.mode = 'gone'; a.until = Date.now() + 15000; } this.draw(); return; }
    if (a.mode === 'gone') {
      if (Date.now() < a.until) return;
      const calm = this.still.matches, side = Math.random() < 0.5 ? -0.25 : 1.25;
      a.x = calm ? 0.5 : side; a.z = 0.55; a.tx = 0.5; a.tz = 0.55; a.t = 0; a.dir = calm ? 0 : side < 0 ? 4 : 12; a.mode = calm ? 'idle' : 'back'; a.wait = 20; a.face = 0;
      this.speak('OK, I am back. Be nice.', false, 4200); this.draw(); return;
    }
    if (this.still.matches) { if (a.mode === 'back' || a.mode === 'walk') a.mode = 'idle'; if (a.mode === 'idle') { a.dir = 0; a.t = 5; } else if (a.t > (a.mode === 'mad' && a.pokes >= 8 ? 8 : 24)) { a.mode = a.mode === 'mad' && a.pokes >= 8 ? 'puff' : 'idle'; a.t = a.mode === 'puff' ? 0 : 5; if (a.mode === 'puff') a.pokes = 0; } else return; this.draw(); return; }
    if (a.mode === 'idle') {
      this.turn(a.face, 1);
      if (--a.wait < 0) { a.mode = 'walk'; a.tx = 0.2 + Math.random() * 0.6; a.tz = Math.random(); }
    } else if (a.mode === 'walk' || a.mode === 'back') {
      const dx = a.tx - a.x, dz = (a.tz - a.z) * 0.5, d = Math.hypot(dx, dz), v = 0.018;
      if (d < v) {
        a.mode = 'idle'; a.wait = 14 + Math.random() * 40; a.face = 0;
      } else { this.turn(Math.round(Math.atan2(dx, dz) / (2 * Math.PI) * 16), 2); a.x += dx / d * v; a.z += dz / d * v * 2; }
    } else if ((a.mode === 'wave' && a.t > 24) || (a.mode === 'jump' && a.t > 8) || (a.mode === 'mad' && a.t > (a.pokes >= 8 ? 8 : 26))) {
      if (a.mode === 'mad' && a.pokes >= 8) { a.mode = 'puff'; a.t = 0; a.pokes = 0; }
      else { a.mode = a.mode === 'mad' ? 'sulk' : 'idle'; a.t = 0; a.dir = 0; a.face = 0; a.wait = 16; }
    } else if (a.mode === 'sulk' && a.t > 30) { a.mode = 'idle'; a.wait = 8; }
    this.draw();
  }
  speak(text, mad, ms) {
    this.say.textContent = text; this.say.hidden = false; this.say.classList.toggle('mad', !!mad);
    clearTimeout(this.hush);
    this.hush = setTimeout(() => { this.say.hidden = true; this.window.classList.remove('shake'); }, ms || 2400);
  }
  poke() {
    /* After "That is it. I am out!" no click counts until he has walked back in. */
    const a = this.a; if (a.mode === 'puff' || a.mode === 'gone' || a.pokes >= 8) return;
    a.pokes++; a.calm = 0; a.t = 0; a.dir = 0;
    const n = a.pokes;
    if (n <= 3) { a.mode = 'wave'; this.speak(['Hi!', 'Hi again!', 'Yes, hello.'][n - 1]); }
    else if (n === 4) { a.mode = 'jump'; this.speak('Whoa, careful.'); }
    else { a.mode = 'mad'; this.speak(n === 5 ? 'Stop poking me.' : n === 6 ? 'I mean it!' : n === 7 ? 'Last warning!' : 'That is it. I am out!', true, n >= 8 ? 1800 : 2800); if (n >= 7) this.window.classList.add('shake'); }
    this.draw();
  }
}
