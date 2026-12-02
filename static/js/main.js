/* Commit2Drive project page: the clips of the comparison.
   Each row shows two models over the same seconds. The two videos with the same data-pair move as one: they start,
   pause and jump together. A pair plays, muted and in a loop, while it is in view, and is neither fetched nor played
   before; a pair that the visitor pauses stays paused. With reduced motion or the data saver on, nothing starts by
   itself. No dependencies. Without this file every video still plays on its own, with its controls. */
(function () {
  'use strict';

  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
             !!(navigator.connection && navigator.connection.saveData);

  var pairs = {};
  Array.prototype.forEach.call(document.querySelectorAll('video[data-pair]'), function (v) {
    var key = v.getAttribute('data-pair');
    (pairs[key] = pairs[key] || []).push(v);
  });

  /* What the script does to a video raises the same events as what the visitor does. A video that the script starts,
     pauses or moves is marked, so that its event is not taken for an order of the visitor: otherwise a partner that
     starts a moment later could pull the first video back from where the visitor has just moved it. */
  function start(v) {
    if (!v.paused) { return; }
    v.startedByScript = true;
    var p = v.play();
    if (p && p.catch) { p.catch(function () { v.startedByScript = false; /* refused: its own controls remain */ }); }
  }
  function stop(v) {
    if (v.paused) { return; }
    v.pausedByScript = true;
    v.pause();
  }
  function bring(v, t) {
    if (Math.abs(v.currentTime - t) <= 0.15) { return; }
    v.movedByScript = v.readyState > 0;         /* without data there is no jump and no event, only a new starting point */
    v.currentTime = t;
  }

  Object.keys(pairs).forEach(function (key) {
    var vids = pairs[key];
    if (vids.length !== 2) { return; }
    var seen = [false, false];                  /* which of the two panels is in view */
    var held = false;                           /* the visitor has paused this pair */

    function link(lead, other) {
      lead.addEventListener('play', function () {
        if (lead.startedByScript) { lead.startedByScript = false; return; }
        held = false;
        bring(other, lead.currentTime);
        start(other);
      });
      lead.addEventListener('pause', function () {
        if (lead.pausedByScript) { lead.pausedByScript = false; return; }
        if (lead.ended) { return; }
        held = true;
        stop(other);
      });
      lead.addEventListener('seeked', function () {
        if (lead.movedByScript) { lead.movedByScript = false; return; }
        bring(other, lead.currentTime);
      });
    }
    link(vids[0], vids[1]);
    link(vids[1], vids[0]);
    vids[0].addEventListener('timeupdate', function () {          /* a slow drift while both play */
      var a = vids[0], b = vids[1];
      if (!a.paused && !b.paused && !a.seeking && !b.seeking) { bring(b, a.currentTime); }
    });

    if (calm || !('IntersectionObserver' in window)) { return; }
    function refresh() {
      var inView = seen[0] || seen[1];
      if (inView && !held && !document.hidden) { vids.forEach(start); }
      if (!inView) { vids.forEach(stop); }
    }
    vids.forEach(function (v, i) {
      new IntersectionObserver(function (entries) {
        seen[i] = entries[entries.length - 1].isIntersecting;
        refresh();
      }, { threshold: 0.2 }).observe(v);
    });
    document.addEventListener('visibilitychange', refresh);
  });
})();
