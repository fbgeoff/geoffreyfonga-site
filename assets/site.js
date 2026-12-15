(function(){
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // --- Dynamic photo: mouse-tracking tilt ---
  if(!reduced){
    var stage = document.getElementById('photoStage');
    var tiltEl = document.getElementById('tiltEl');
    if(stage && tiltEl){
      stage.addEventListener('mousemove', function(e){
        var r = stage.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 12;
        var ry = (px - 0.5) * 14;
        tiltEl.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
      stage.addEventListener('mouseleave', function(){
        tiltEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    var photo = document.getElementById('heroPhoto');
    var ticking = false;
    function updateParallax(){
      if(photo){
        var shift = Math.min(window.scrollY * 0.12, 40);
        photo.style.setProperty('--scrollShift', (-shift) + 'px');
      }
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){ window.requestAnimationFrame(updateParallax); ticking = true; }
    }, {passive:true});
    updateParallax();
  }
})();
