(function(){
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.querySelector('.nav');

  // nav: solid after scrolling past the top, mobile menu toggle
  if(nav && !nav.classList.contains('light')){
    var onScroll = function(){ nav.classList.toggle('solid', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }
  var mb = document.querySelector('.menu-btn');
  if(mb) mb.addEventListener('click', function(){
    var open = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', open); mb.textContent = open ? 'Close' : 'Menu';
  });

  // reveal on scroll
  var rvs = document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && !reduced){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    rvs.forEach(function(el){ io.observe(el); });
  } else { rvs.forEach(function(el){ el.classList.add('in'); }); }

  // rotating phrase in the hero
  var rw = document.querySelector('.rot-word');
  if(rw && !reduced){
    var words = JSON.parse(rw.getAttribute('data-words')); var i = 0;
    setInterval(function(){
      rw.classList.add('out');
      setTimeout(function(){ i = (i + 1) % words.length; rw.textContent = words[i]; rw.classList.remove('out'); }, 450);
    }, 2800);
  }

  // count-up numbers
  var nums = document.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window && !reduced){
    var co = new IntersectionObserver(function(es){ es.forEach(function(e){
      if(!e.isIntersecting) return; co.unobserve(e.target);
      var el = e.target, end = parseFloat(el.getAttribute('data-count')), pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '', t0 = null;
      var step = function(t){ if(!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = pre + v + suf; if(p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }); }, {threshold:.6});
    nums.forEach(function(n){ co.observe(n); });
  }

  // quote: words light up as it scrolls into view
  var q = document.querySelector('.quote');
  if(q && !reduced){
    var ws = q.querySelectorAll('.w');
    var lightQuote = function(){
      var r = q.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      var n = Math.round(p * ws.length);
      ws.forEach(function(w, k){ w.classList.toggle('on', k < n); });
    };
    window.addEventListener('scroll', lightQuote, {passive:true}); lightQuote();
  }

  // timeline fill on the About page
  var tl = document.querySelector('.timeline');
  if(tl){
    var fill = tl.querySelector('.fill'), jobs = tl.querySelectorAll('.job');
    var paint = function(){
      var r = tl.getBoundingClientRect(), mid = window.innerHeight * 0.6;
      var h = Math.min(Math.max(mid - r.top, 0), r.height - 16);
      if(fill) fill.style.height = (reduced ? r.height - 16 : h) + 'px';
      jobs.forEach(function(j){ j.classList.toggle('lit', reduced || j.getBoundingClientRect().top < mid); });
    };
    window.addEventListener('scroll', paint, {passive:true}); window.addEventListener('resize', paint); paint();
  }

  // hero photo parallax (inner pages with a photo hero)
  var bg = document.querySelector('.phero.photo .bg img');
  if(bg && !reduced){
    window.addEventListener('scroll', function(){ bg.style.transform = 'scale(1.06) translateY(' + Math.min(window.scrollY * 0.18, 120) + 'px)'; }, {passive:true});
  }

  // photo strip arrows
  document.querySelectorAll('[data-strip]').forEach(function(b){
    b.addEventListener('click', function(){
      var s = document.getElementById(b.getAttribute('data-strip'));
      s.scrollBy({left: (b.getAttribute('data-dir') === 'prev' ? -1 : 1) * s.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth'});
    });
  });

  // click-to-play video (loads YouTube only when asked)
  document.querySelectorAll('.video[data-yt]').forEach(function(v){
    v.addEventListener('click', function(){
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.title = v.getAttribute('aria-label') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      v.innerHTML = ''; v.appendChild(f); v.style.cursor = 'default';
    }, {once:true});
  });

  // copy bio buttons
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click', function(){
      var t = document.getElementById(b.getAttribute('data-copy')).textContent.trim();
      var done = function(){ b.classList.add('done'); b.textContent = 'Copied'; setTimeout(function(){ b.classList.remove('done'); b.textContent = 'Copy'; }, 1800); };
      if(navigator.clipboard) navigator.clipboard.writeText(t).then(done, function(){ b.textContent = 'Select the text to copy'; });
    });
  });

  var y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
})();
