// Bildwechsel auf der Startseite: Das nächste Bild fliegt immer von rechts nach links ein.
// Ein Foto bleibt eine feste Zeit stehen, ein <video> läuft bis zum Ende.
(() => {
  const buehne = document.querySelector('.buehne');
  const bilder = [...buehne.querySelectorAll('.bild')];
  const knopf = buehne.querySelector('.pause');
  const halten = Number(buehne.dataset.takt) || 2000; // Haltezeit eines Fotos
  const flug = 900; // Dauer des Einfliegens, wie --wechsel in stil.css
  let aktiv = 0;
  let uhr = null;
  let laeuft = false;

  const videoIn = (i) => bilder[i].querySelector('video');

  function bereit(i) {
    // Das iPhone lädt Videodaten erst beim Abspielen: auf ein Video wird deshalb nicht gewartet
    if (videoIn(i)) return true;
    const foto = bilder[i].querySelector('img');
    return foto.complete && foto.naturalWidth > 0;
  }

  function planen(ms) {
    clearTimeout(uhr);
    uhr = setTimeout(wechseln, ms);
  }

  function abspielen(video) {
    // Darf der Browser nicht abspielen, geht es nach der Haltezeit weiter
    video.play().catch(() => { if (laeuft) planen(halten); });
  }

  function wechseln() {
    if (!laeuft) return;
    const vorher = aktiv;
    const naechstes = (aktiv + 1) % bilder.length;
    if (!bereit(naechstes)) { planen(500); return; } // erst wechseln, wenn alles geladen ist

    // Ausgangslage ohne Übergang setzen: neues Bild wartet rechts
    buehne.classList.remove('laeuft');
    bilder.forEach((b, i) => { if (i !== aktiv) b.classList.remove('hinaus', 'aktiv'); });
    const video = videoIn(naechstes);
    if (video) video.currentTime = 0;
    void buehne.offsetWidth;

    buehne.classList.add('laeuft');
    bilder[vorher].classList.replace('aktiv', 'hinaus');
    bilder[naechstes].classList.add('aktiv');
    buehne.classList.toggle('zeigt-video', Boolean(video));
    aktiv = naechstes;

    if (video) abspielen(video); else planen(flug + halten);
  }

  bilder.forEach((b, i) => {
    const video = videoIn(i);
    video?.addEventListener('ended', () => { if (i === aktiv) wechseln(); });
  });

  const angehalten = () => knopf.getAttribute('aria-pressed') === 'true';
  function starten() {
    laeuft = true;
    const video = videoIn(aktiv);
    if (!video) planen(halten);
    else if (video.ended) wechseln();
    else abspielen(video);
  }
  function stoppen() { // Wechsel anhalten und Video einfrieren
    laeuft = false;
    clearTimeout(uhr);
    bilder.forEach((b, i) => videoIn(i)?.pause());
  }
  function setzen(halt) {
    knopf.setAttribute('aria-pressed', String(halt));
    knopf.setAttribute('aria-label', halt ? 'Animation starten' : 'Animation anhalten');
    if (halt) stoppen(); else starten();
  }

  knopf.hidden = false;
  knopf.addEventListener('click', () => setzen(!angehalten()));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stoppen(); else if (!angehalten()) starten();
  });
  // Wer im Betriebssystem Animationen abgeschaltet hat, startet mit stehendem Bild
  setzen(matchMedia('(prefers-reduced-motion: reduce)').matches);
})();
