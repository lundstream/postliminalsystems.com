/* Liminal Homelab, the website. One interaction: the night in the hero, played with one button.
   Without this script the button stays hidden and the same night can be read under
   "Read the full example". With reduced motion the button steps one event at a time. */
(function () {
  'use strict';
  var scene = document.getElementById('night');
  if (!scene) return;
  var button = scene.querySelector('button');
  var clock = scene.querySelector('.event time');
  var title = scene.querySelector('.event strong');
  var info = scene.querySelector('.event span');
  if (!button || !clock || !title || !info) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var events = [
    ['ready', '02:00', 'Snapshot verified', 'The open ring marks the web server’s recovery point.'],
    ['patch', '02:01', 'Patch sent', 'Seven packages are installed, including a new nginx.'],
    ['fail', '02:02', 'Health check failed', 'Port 443 stays silent through three checks.'],
    ['undo', '02:05', 'Restoring the snapshot', 'Liminal returns the web server to its 02:00 snapshot.'],
    ['healthy', '02:05', 'Health check passed', 'The web server answers on port 443 again.'],
    ['hold', '02:06', 'Versions held', 'The versions from this run are held for review.'],
    ['morning', '07:30', 'Morning report ready', 'The report records the outage, the rollback and the successful check.']
  ];
  var index = 0, timer = null, deadline = 0, remaining = 0, playing = false;

  function refresh() {
    var e = events[index];
    scene.setAttribute('data-phase', e[0]);
    scene.setAttribute('data-paused', String(!playing && !reduced.matches));
    clock.textContent = e[1];
    title.textContent = e[2];
    info.textContent = e[3];
    button.textContent = index === events.length - 1 ? 'Replay the night'
      : reduced.matches ? 'Next event'
      : playing ? 'Pause'
      : index ? 'Resume' : 'Play the night';
  }
  function duration() { return index === 2 ? 2500 : 1850; }
  function schedule(delay) {
    deadline = performance.now() + delay;
    timer = setTimeout(function () {
      timer = null;
      index++;
      playing = index < events.length - 1;
      refresh();
      if (playing) schedule(duration());
    }, delay);
  }
  button.addEventListener('click', function () {
    if (playing) {
      clearTimeout(timer); timer = null;
      remaining = Math.max(0, deadline - performance.now());
      playing = false; refresh(); return;
    }
    if (index === events.length - 1) {
      index = 0; remaining = 0; refresh();
      if (reduced.matches) return;
    }
    if (reduced.matches) { index++; refresh(); return; }
    if (index === 0) index = 1;
    playing = true; refresh();
    schedule(remaining || duration()); remaining = 0;
  });
  function changeMode() { clearTimeout(timer); timer = null; remaining = 0; playing = false; refresh(); }
  if (reduced.addEventListener) reduced.addEventListener('change', changeMode);
  else if (reduced.addListener) reduced.addListener(changeMode);
  button.hidden = false;
  refresh();
})();
