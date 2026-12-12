const PFEIL = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';

// Songs: eine Liste, ein Player. Die MP3 wird erst beim Abspielen geladen.
(() => {
  const bereich = document.querySelector('#songs');
  const liste = bereich.querySelector('.lieder');
  const player = bereich.querySelector('audio');
  if (!SONGS.length) { liste.hidden = true; return; }
  bereich.querySelector('.leer').remove();
  player.hidden = false;

  const knoepfe = SONGS.map((song, i) => {
    const li = document.createElement('li');
    const knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.innerHTML = PFEIL;
    knopf.append(song.titel);
    knopf.addEventListener('click', () => abspielen(i));
    li.append(knopf);
    liste.append(li);
    return knopf;
  });

  let aktuell = 0;
  function waehlen(i) {
    aktuell = i;
    player.src = SONGS[i].datei;
    player.setAttribute('aria-label', SONGS[i].titel);
    knoepfe.forEach((k, n) => k.toggleAttribute('aria-current', n === i));
  }
  function abspielen(i) { waehlen(i); player.play().catch(() => {}); }

  waehlen(0);
  player.addEventListener('ended', () => { if (aktuell + 1 < SONGS.length) abspielen(aktuell + 1); });
  player.addEventListener('play', () => document.querySelectorAll('video').forEach((v) => v.pause()));
})();

// Videos: zuerst nur das Vorschaubild, der Player kommt beim Anklicken.
(() => {
  const liste = document.querySelector('.videos');
  const player = document.querySelector('#songs audio');

  VIDEOS.forEach((video) => {
    const li = document.createElement('li');
    const flaeche = document.createElement('div');
    const titel = document.createElement('h3');
    const knopf = document.createElement('button');
    flaeche.className = 'flaeche';
    titel.textContent = video.titel;
    knopf.type = 'button';
    knopf.setAttribute('aria-label', 'Video abspielen: ' + video.titel);
    if (video.bild) {
      const bild = new Image();
      bild.loading = 'lazy';
      bild.alt = '';
      bild.src = video.bild;
      knopf.append(bild);
    }
    knopf.insertAdjacentHTML('beforeend', PFEIL);

    knopf.addEventListener('click', () => {
      player.pause();
      if (video.youtube && location.protocol === 'file:') {
        // YouTube spielt eingebettete Videos nicht ab, wenn die Seite direkt ab Festplatte geöffnet ist
        window.open('https://www.youtube.com/watch?v=' + video.youtube, '_blank', 'noopener');
        return;
      }
      let element;
      if (video.youtube) {
        element = document.createElement('iframe');
        element.src = 'https://www.youtube-nocookie.com/embed/' + video.youtube + '?autoplay=1';
        element.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        element.referrerPolicy = 'strict-origin-when-cross-origin';
        element.title = video.titel;
      } else {
        element = document.createElement('video');
        element.src = video.datei;
        element.controls = true;
        element.autoplay = true;
        element.playsInline = true;
        element.addEventListener('play', () => player.pause());
      }
      knopf.replaceWith(element);
      element.focus();
    });

    flaeche.append(knopf);
    li.append(flaeche, titel);
    liste.append(li);
  });
})();
