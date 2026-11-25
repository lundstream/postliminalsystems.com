/* Liminal Homelab, the website. One interaction: the headline plays once on load and again on click. */
(function () {
  'use strict';
  var h = document.getElementById('headline');
  if (!h) return;
  function play() {
    h.classList.remove('play');
    void h.offsetWidth; // restart the animation
    h.classList.add('play');
  }
  h.addEventListener('click', play);
  play();
})();
