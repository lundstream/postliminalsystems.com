/* Liminal Homelab, the website. One interaction: the mark plays once on load and again on click. */
(function () {
  'use strict';
  var hero = document.getElementById('top');
  var mark = document.getElementById('mark');
  if (!hero || !mark) return;
  function play() {
    hero.classList.remove('play');
    void hero.offsetWidth; // restart the animation
    hero.classList.add('play');
  }
  mark.addEventListener('click', play);
  play();
})();
