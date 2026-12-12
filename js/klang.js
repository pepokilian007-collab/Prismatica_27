// Song auf der Startseite: läuft einmal und stoppt dann.
// Browser erlauben Ton oft erst nach einer Berührung oder einem Klick; dann startet er dabei.
(() => {
  const song = document.querySelector('.klang-song');
  const knopf = document.querySelector('.ton');
  const gesten = ['click', 'touchend', 'keydown'];

  function zeigen() {
    const an = !song.paused;
    knopf.setAttribute('aria-pressed', String(an));
    knopf.setAttribute('aria-label', an ? 'Musik stoppen' : 'Musik abspielen');
  }
  function warten(an) {
    gesten.forEach((g) => document[an ? 'addEventListener' : 'removeEventListener'](g, erstmals));
  }
  function erstmals(e) {
    if (knopf.contains(e.target)) return; // der Knopf regelt das selbst
    song.play().then(() => warten(false), () => {});
  }

  ['play', 'pause', 'ended'].forEach((n) => song.addEventListener(n, zeigen));
  knopf.addEventListener('click', () => {
    warten(false);
    if (song.paused) song.play().catch(() => {}); else song.pause();
  });
  knopf.hidden = false;
  zeigen();
  song.play().catch(() => warten(true));
})();
