// نيوفيجن ستوديوز — small, no libraries
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mobile-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // highlight the section you are in
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = sections.indexOf(en.target);
        if (i < 0) return;
        links.forEach(function (l) { l.classList.remove('is-active'); });
        links[i].classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }

  // contact form -> opens a ready email
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var contact = document.getElementById('cf-contact').value.trim();
      var message = document.getElementById('cf-message').value.trim();
      var note = document.getElementById('form-note');
      if (!name || !contact || !message) {
        note.textContent = 'اكتب اسمك ووسيلة تواصل والرسالة.';
        note.classList.add('is-error');
        return;
      }
      note.classList.remove('is-error');
      note.textContent = 'بنفتح بريدك برسالة جاهزة…';
      var subject = 'طلب من موقع نيوفيجن ستوديوز — ' + name;
      var body = 'الاسم: ' + name + '\n' + 'التواصل: ' + contact + '\n\n' + message;
      window.location.href = 'mailto:newvision.inc.egy@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
    });
  }
})();

/* pause clients marquee while the user touches/holds it */
(function(){
  var track = document.querySelector('.clients-track');
  if(!track) return;
  var resume;
  function pause(){ track.classList.add('paused'); clearTimeout(resume); }
  function play(){ clearTimeout(resume); resume = setTimeout(function(){ track.classList.remove('paused'); }, 1200); }
  track.addEventListener('pointerdown', pause);
  track.addEventListener('touchstart', pause, {passive:true});
  track.addEventListener('pointerup', play);
  track.addEventListener('touchend', play);
  track.addEventListener('pointercancel', play);
})();
