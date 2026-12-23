/* eslint-disable */
// @ts-nocheck
/* Converted from the original site behaviour script; runs once on mount. */
export function initPreloader() {

/* Preloader setup runs during parsing so the pixel tiles and letter
   spans exist before first paint; the failsafe timer guarantees the
   loader can never trap the visitor even if later scripts fail. */
(function(){
  var pre = document.getElementById("preloader");
  if (!pre) return;
  document.body.classList.add("pre-lock");
  setTimeout(function(){
    pre.classList.add("done");
    document.body.classList.remove("pre-lock");
    /* Mid-page reload: the browser restores the scroll position while
       the loader locks scrolling, so re-sync scroll animations to the
       restored position once the lock lifts — otherwise text stays in
       its dimmed pre-animation state. */
    if (window.ScrollTrigger) requestAnimationFrame(function(){ ScrollTrigger.refresh(); });
  }, 3200);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    pre.classList.add("pre-reduced");
    return;
  }
  var tiles = document.getElementById("preTiles");
  if (tiles && !tiles.children.length){
    var N = 10;
    for (var y = 0; y < N; y++){
      for (var x = 0; x < N; x++){
        var t = document.createElement("span");
        t.className = "pre-tile";
        t.style.backgroundPosition = (x / (N - 1) * 100) + "% " + (y / (N - 1) * 100) + "%";
        tiles.appendChild(t);
      }
    }
  }
  var words = pre.querySelectorAll(".pre-word");
  for (var w = 0; w < words.length; w++){
    if (words[w].querySelector(".pre-letter")) continue;
    var text = words[w].textContent;
    words[w].textContent = "";
    for (var i = 0; i < text.length; i++){
      var s = document.createElement("span");
      s.className = "pre-letter";
      s.textContent = text[i];
      words[w].appendChild(s);
    }
  }
})();

}
