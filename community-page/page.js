/* The Startup Moms Community page */
/* Example posts were written for this page, not copied from members.
   Lessons hold only the public part of each one. Nothing from behind the login goes in this file. */
var CS = { channels: [
  { icon: 'megaphone', name: 'Announcements from Meg' },
  { icon: 'circle-question-mark', name: 'AMA (Ask Me Anything)', posts: [
    ['plant', 'What should I set up first if I only have twenty minutes?'],
    ['bread', 'I started with the link in my bio. It took me one lunch break.'] ] },
  { icon: 'hand-heart', name: 'Welcome New Members', posts: [
    ['candle', 'Hi everyone! No kids here, just a full time job and a photography side thing I want to grow.'],
    ['plant', 'So glad you’re here! I work on mine before my shift starts.'] ] },
  { icon: 'trophy', name: 'Wins! Let’s celebrate', posts: [
    ['mug', 'I sent my very first email to my list today. It’s a small list and I was shaking when I hit send, but it’s out there.'],
    ['candle', 'The first one is the hardest and you did it!! So proud of you.'] ] },
  { icon: 'messages-square', name: 'General Stuff' },
  { icon: 'baby', name: 'Mom Life' },
  { icon: 'gift', name: 'The Free Stuff' },
  { icon: 'chart-line', name: 'Social Media Strategy', posts: [
    ['bread', 'My last few posts did nothing. What would you change first?'],
    ['mug', 'I’d change only the first line and leave the rest. That’s how I finally saw what was off.'] ] },
  { icon: 'sparkles', name: 'All the Claude Things', posts: [
    ['plant', 'It finally sounds like me! I gave it a few of my old emails first.'],
    ['candle', 'Trying this tonight, thank you!!'] ] },
  { icon: 'laptop', name: 'Building with Kajabi' },
  { icon: 'puzzle', name: 'GHL Connect' }
] };
CS.cats = [
  { id: 'claude', name: 'All Things Claude' },
  { id: 'skills', name: 'My Favorite Claude Skills' },
  { id: 'behind', name: 'Behind the Scenes' },
  { id: 'ig', name: 'Instagram and Social' }
];

/* shape: which blank shapes stand in for the locked part */
CS.lessons = [
  { id: 'basics', cat: 'claude', type: 'Guide', icon: 'sparkles', short: 'Claude Basics', title: 'Claude Basics: Your First 10 Minutes',
    line: 'Get one useful thing done in your first ten minutes.',
    start: 'Not getting good results with Claude? Let’s fix that. We’ll take it nice and easy, the way I’d do it at my kitchen table.',
    covers: ['What Claude is and which version to open first', 'Teaching it about you and the way you talk', 'Getting one useful thing done today'], shape: 'steps' },
  { id: 'code', cat: 'claude', type: 'Video', len: '13 min', icon: 'terminal', short: 'Getting Started in Claude Code', title: 'Getting Started in Claude Code',
    line: 'Set it up once, with the settings I change first.',
    start: 'This one came straight off a coaching call. How do I actually get started in Claude Code? So I’m assuming you’ve never opened it.',
    covers: ['A calm tour for a first timer', 'The settings I change before anything else', 'How I keep my projects in order'], shape: 'video' },

  { id: 'skill', cat: 'skills', type: 'Read', icon: 'book-open', short: 'What’s a Skill? Start Here', title: 'What’s a Skill? Start Here',
    line: 'Learn how to add one to Claude in two minutes.',
    start: 'You voted for this one! These are the skills doing the heavy lifting in my business and my home.',
    covers: ['What a skill is, in plain words', 'How to add your first one', 'Which one to pick first'], shape: 'steps' },
  { id: 'caption', cat: 'skills', type: 'Skill', icon: 'captions', short: 'Caption', title: 'Caption',
    line: 'Never stare at an empty caption box again.',
    start: 'Tell it about your post, and it hands you one caption in your voice, ready to paste.',
    covers: ['A caption skill you can add and keep', 'Making it sound like you', 'An example from start to finish'], shape: 'download' },
  { id: 'tutor', cat: 'skills', type: 'Skill', icon: 'trending-up', short: 'Tutor Me', title: 'Tutor Me',
    line: 'Find out why a post took off, so you can use it.',
    start: 'Paste the link to a post that did really well, yours or anyone’s. It walks you through why it worked.',
    covers: ['Reading a post the way I would', 'Finding the pattern across a few of them', 'Turning it into your own idea'], shape: 'download' },
  { id: 'apify', cat: 'skills', type: 'Skill', icon: 'search', short: 'Apify', title: 'Apify',
    line: 'Pull real numbers from real posts.',
    start: 'Here’s something most people don’t know: Claude can’t open an Instagram link or see anyone’s numbers. Apify can.',
    covers: ['What Apify does and what it costs', 'Connecting it one time', 'Ideas for what to look up'], shape: 'steps' },
  { id: 'impeccable', cat: 'skills', type: 'Skill', icon: 'brush', short: 'Impeccable', title: 'Impeccable',
    line: 'Make your pages look like a designer made them.',
    start: 'Impeccable is a free skill that turns Claude into a real designer.',
    covers: ['What it looks at and what it fixes', 'Adding it to your setup', 'How I use it on my own pages'], shape: 'prompt' },
  { id: 'creator', cat: 'skills', type: 'Skill', icon: 'puzzle', short: 'Skill Creator', title: 'Skill Creator',
    line: 'Teach Claude a job once, then ask for it by name.',
    start: 'Here’s the secret: anything you do more than twice can become a skill.',
    covers: ['Spotting a job worth handing off', 'Talking your way to a first version', 'Saving it so you can use it again'], shape: 'prompt' },
  { id: 'parent', cat: 'skills', type: 'Skill', icon: 'utensils', short: 'Parent Helper', title: 'Parent Helper',
    line: 'Get dinner planned and the grocery list made.',
    start: 'It plans your dinners around your real week, then makes your grocery list.',
    covers: ['Dinners that fit your busy nights', 'A grocery list you can shop from', 'Setting it up for your family'], shape: 'download' },
  { id: 'truth', cat: 'skills', type: 'Skill', icon: 'refresh-cw', short: 'Sync Truth', title: 'Sync Truth',
    line: 'Change a price once and find everywhere it shows up.',
    start: 'It keeps one list of the facts about your business: what you sell, your prices, your links, and your bio.',
    covers: ['Making your one list', 'Updating the places it can reach', 'Knowing what to change by hand'], shape: 'download' },
  { id: 'ship', cat: 'skills', type: 'Skill', icon: 'shield-check', short: 'Ship Safe', title: 'Ship Safe',
    line: 'Catch what’s easy to miss before you launch.',
    start: 'Made a site, an app, or a tool? Ship Safe looks for what’s easy to miss, like a leaked password or missing fine print.',
    covers: ['Why a quick check is worth it', 'Running it on your own project', 'Reading what it tells you'], shape: 'download' },

  { id: 'notion', cat: 'behind', type: 'Video', len: '8 min', icon: 'layout-grid', short: 'Inside My Notion', title: 'Inside My Notion',
    line: 'See the setup I run everything from.',
    start: 'A few of you asked to see my Notion. So here it is.',
    covers: ['A walk through my real workspace', 'Where content and partnerships live', 'What to borrow for your own'], shape: 'video' },
  { id: 'launchreel', cat: 'behind', type: 'Walkthrough', icon: 'clapperboard', short: 'What I Typed for My Launch Reel', title: 'Behind the Reel: What I Typed for My Launch Reel',
    line: 'See what I asked for, from clips to finished reel.',
    start: 'After the rough cut, my Reels Editing Engine hands me the reel line by line.',
    covers: ['How that reel came together', 'What I asked for and why', 'What I would try on your next one'], shape: 'prompt' },
  { id: 'drawit', cat: 'behind', type: 'Walkthrough', icon: 'pencil', short: 'Draw It When Words Don’t Work', title: 'Behind the Reel: Draw It When Words Don’t Work',
    line: 'Show Claude what you mean when you can’t say it.',
    start: 'I knew exactly where I wanted a graphic to sit in my reel. I just couldn’t find the words to tell Claude.',
    covers: ['The moment I got stuck', 'What I tried in place of explaining it', 'How to do the same thing'], shape: 'prompt' },

  { id: 'audit', cat: 'ig', type: 'Guide', icon: 'chart-line', short: 'Mini Instagram Audit', title: 'Mini Instagram Audit',
    line: 'Find out what’s working and what to post next.',
    start: 'Your account, read like I’d read it, then a plan you can start this week.',
    covers: ['What’s working on your account', 'What to change first', 'What to post next'], shape: 'prompt' },
  { id: 'bio', cat: 'ig', type: 'Guide', icon: 'link', short: 'Link in Bio', title: 'Link in Bio: Build a Custom One with Claude',
    line: 'Make a link page that looks like yours, not everybody’s.',
    start: 'The link in your Instagram bio, made in your own brand.',
    covers: ['Seeing a few designs before you choose', 'Building the one you like', 'Putting it online'], shape: 'download' }
];

/* A normal long scroll. Nothing holds the page. Demos play as they pass. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); }, seg = function (p, a, b) { return clamp((p - a) / (b - a)); };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); }, soft = function (t) { return t * t * (3 - 2 * t); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var icon = function (n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var root = document.documentElement, main = $('.p-main'), copy = $('.o-copy');
  var live = false, W = 0, H = 0, raf = 0, cur = -1, picked = -1, pickY = 0, timer = 0;

  /* ---- the community window ---- */
  var chan = $('#chan'), posts = $('#posts'), tour = [3, 1, 2];
  CS.channels.forEach(function (c, i) {
    var l = document.createElement('li'); l.innerHTML = '<button type="button">' + icon(c.icon) + '<span></span></button>'; l.querySelector('span').textContent = c.name;
    l.firstChild.onclick = function () { picked = i; pickY = scrollY; open(i); if (W <= 820) $('.chat').scrollIntoView({ block: 'nearest', behavior: live ? 'smooth' : 'auto' }); }; chan.appendChild(l);
  });
  function open(i) {
    if (i === cur) return; cur = i; clearTimeout(timer); var c = CS.channels[i];
    $$('#chan button').forEach(function (b, k) { b.setAttribute('aria-current', k === i); });
    $('#ch-h').innerHTML = icon(c.icon) + '<span></span>'; $('#ch-h span').textContent = c.name;
    var old = [].slice.call(posts.children); old.forEach(function (e) { e.classList.add('out'); });
    timer = setTimeout(function () {
      posts.textContent = '';
      (c.posts || [0, 0]).forEach(function (p, k) {
        var d = document.createElement('div'); d.className = 'post' + (p ? '' : ' blank') + (live ? ' out' : '');
        d.innerHTML = p ? '<img alt="" src="' + BASE + 'photos/av-' + p[0] + '-96.webp"><p><b>Member</b><span></span></p>' : '<u></u><div><i></i><i></i></div>'; if (p) d.querySelector('span').textContent = p[1];
        posts.appendChild(d); if (live) { d.style.transitionDelay = k * .16 + 's'; d.offsetWidth; d.classList.remove('out'); }
      });
      if (!c.posts) { var n = document.createElement('p'); n.className = 'shut'; n.innerHTML = icon('lock') + 'This one opens when you join.'; posts.appendChild(n); }
    }, live && old.length ? 200 : 0);
  }

  /* ---- a real day: each clip plays while it is on screen ---- */
  var clips = $$('.job video');
  function watchDay() {
    if (watchDay.on) return; watchDay.on = 1;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && live) { var r = e.target.play(); if (r) r.catch(function () {}); } else e.target.pause(); }); }, { threshold: .1 });
    clips.forEach(function (e) { io.observe(e); });
  }

  /* ---- the busywork board ---- */
  var board = $('#board'), jobs = $$('#jobs li'), left = $('#left'), A = [], B = [];
  $$('.slots').forEach(function (s) { jobs.forEach(function () { s.appendChild(document.createElement('i')); }); });
  function lanes() {
    var o = board.getBoundingClientRect(), at = function (e) { var r = e.getBoundingClientRect(); return [r.left - o.left - 1, r.top - o.top - 1, r.width]; };
    A = $$('.you .slots i').map(at); B = $$('.ai .slots i').map(at); jobs.forEach(function (j, i) { j.style.width = A[i][2] + 'px'; });
  }
  function move(p) {
    var m = W <= 820, f = m ? .12 : .04, g = m ? .065 : .045, d = m ? .2 : .15;
    jobs.forEach(function (j, i) { var t = soft(seg(p, f + i * g, f + d + i * g)), up = Math.sin(t * Math.PI); j.style.transform = 'translate3d(' + mix(A[i][0], B[i][0], t) + 'px,' + (mix(A[i][1], B[i][1], t) - up * 26) + 'px,0) rotate(' + up * (i % 2 ? 5 : -4) + 'deg)'; });
    var l = ease(m ? seg(p, .68, .84) : seg(p, .44, .56)); left.style.opacity = l; left.style.transform = 'scale(' + mix(.9, 1, l) + ')';
  }

  /* ---- demos that play as they pass ---- */
  var through = function (e) { var r = e.getBoundingClientRect(); return clamp((innerHeight * .8 - r.top) / (r.height + innerHeight * .35)); };
  var app = $('#app'), phone = $('#phone'), bio = $('#phone img'), grid = $('#igrid'), plan = $('#plan'), talk = $('#talk'), callw = $('#callw'), asks = $$('#asks li'), build = $('#build'), shot = $('#shot'), say = $('.say-it');
  talk.classList.add('seq'); plan.classList.add('seq');
  var steps = function (e, p, from, gap) { [].forEach.call(e.children, function (c, k) { c.classList.toggle('m-on', p > from + k * gap); }); };
  function scrub() {
    move(through(board));
    if (picked < 0 || Math.abs(scrollY - pickY) > innerHeight * 1.1) { picked = -1; var p = through(app); open(tour[p < .55 ? 0 : p < .78 ? 1 : 2]); }
    bio.style.transform = 'translate3d(0,' + -seg(through(phone), .1, 1) * Math.max(0, bio.offsetHeight - phone.clientHeight) + 'px,0)';
    p = through(grid.parentNode); grid.classList.toggle('go', p > .24); steps(plan, p, .2, .06); steps(talk, through(talk.parentNode), .04, .1);
    p = through(callw); asks.forEach(function (e, k) { e.classList.toggle('now', k === (p < .56 ? 0 : p < .76 ? 1 : 2)); });
    p = through(build); shot.style.clipPath = 'inset(0 0 ' + (1 - soft(seg(p, .22, .66))) * 100 + '% 0)';
  }

  /* ---- Naptime Academy ---- */
  var list = $('#list'), peek = $('#peek'), back = null;
  ['skills', 'claude', 'ig', 'behind'].forEach(function (id) {
    var c = CS.cats.find(function (x) { return x.id === id; }), s = document.createElement('div'); s.innerHTML = '<h4></h4><div class="m-row"></div>'; s.firstChild.textContent = c.name;
    CS.lessons.filter(function (l) { return l.cat === c.id; }).forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.dataset.les = l.id; b.innerHTML = '<span class="t">' + icon(l.icon) + '</span><b></b><span></span><small></small>'; b.children[1].textContent = l.short; b.children[2].textContent = l.line; b.children[3].textContent = l.type + (l.len ? ', ' + l.len : ''); s.lastChild.appendChild(b); });
    list.appendChild(s);
  });
  $$('[data-les]').forEach(function (b) { b.onclick = function () { look(b.dataset.les, b); }; });
  function look(id, from) {
    var l = CS.lessons.find(function (x) { return x.id === id; }); back = from;
    $('#pk-c').textContent = CS.cats.find(function (c) { return c.id === l.cat; }).name + ' · ' + l.type + (l.len ? ', ' + l.len : ''); $('#pk-t').textContent = l.title; $('#pk-s').textContent = l.start;
    var u = $('#pk-l'); u.textContent = ''; l.covers.forEach(function (t) { var e = document.createElement('li'); e.textContent = t; u.appendChild(e); }); $('#pk-k').classList.toggle('m-video', l.type === 'Video');
    peek.showModal(); peek.scrollTop = 0; $('#pk-t').focus();
  }
  $('#x').onclick = function () { peek.close(); }; peek.onclick = function (e) { if (e.target === peek) peek.close(); }; peek.onclose = function () { if (back) back.focus({ preventScroll: true }); };

  /* ---- fly in once ---- */
  var far = innerWidth <= 820 ? .4 : 1;
  var from = function (sel, x, y) { $$(sel).forEach(function (e) { e.classList.add('fly'); e.style.setProperty('--fx', x * far + 'px'); e.style.setProperty('--fy', y + 'px'); e.fixed = 1; }); };
  from('.day-h,.head,.who-h,#said h2,.sub,.subl,.r-copy>h2,.r-copy>.lead,.r-copy>.eyebrow,.faq-l>h2,#relief h2,.offer,.build', 0, 60);
  from('.feat .f-pic,.app,.cam', -110, 0); from('.feat .f-copy,.sc-pic', 110, 0); from('.rev .f-pic', 110, 0); from('.rev .f-copy', -110, 0); from('#asks li', 90, 0);
  $$('.job,.list button,.steps li,.faq details').forEach(function (e) { e.classList.add('fly'); });
  $$('.fly').forEach(function (e) {
    var k = [].indexOf.call(e.parentNode.children, e), row = e.matches('.job,.card,.folks li,.three li,.steps li,.shelf li'); if (e.fixed && !e.matches('#asks li')) return;
    e.style.setProperty('--d', Math.min(e.matches('.shelf li,#asks li,.pains li') ? k : k % 3, 5));
    if (row) { e.style.setProperty('--fx', [-46, 0, 46][k % 3] * far + 'px'); e.style.setProperty('--fr', [-2.5, 0, 2.5][k % 3] + 'deg'); }
  });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var t = e.target; io.unobserve(t); t.classList.add('in-view'); setTimeout(function () { t.classList.remove('fly', 'in-view'); }, 2100); }); }, { rootMargin: '0px 0px -12% 0px' }); $$('.fly').forEach(function (e) { io.observe(e); });

  /* the hero photos drift apart a little as she scrolls away */
  var pa = $('.p-a'), pb = $('.p-b');
  function drift() { var y = Math.min(scrollY, H * 1.1), m = W <= 820 ? .5 : 1; main.style.transform = 'translate3d(0,' + y * .07 * m + 'px,0)'; pa.style.transform = 'translate3d(' + -y * .05 * m + 'px,' + -y * .1 * m + 'px,0)'; pb.style.transform = 'translate3d(' + y * .02 * m + 'px,' + -y * .2 * m + 'px,0)'; }

  function tick() {
    raf = 0; document.body.classList.toggle('past', scrollY > H * .8 && scrollY + innerHeight < root.scrollHeight - 420); drift(); scrub();
  }
  function wake() { if (live && !raf) raf = requestAnimationFrame(tick); }
  function measure() {
    var was = live; live = !matchMedia('(prefers-reduced-motion:reduce)').matches && innerHeight >= 540; root.classList.toggle('live', live); lanes(); W = innerWidth;
    if (!live) { if (was) [main, pa, pb, bio, shot].forEach(function (e) { e.removeAttribute('style'); }); clips.forEach(function (e) { e.pause(); }); document.body.classList.add('past'); grid.classList.add('go'); move(1); open(cur < 0 ? 3 : cur); asks[0].classList.add('now'); return; }
    var st = $('#open .stage'); W = st.clientWidth; H = st.clientHeight; var s = $('.o-spot'), b = { x: s.offsetLeft, y: s.offsetTop, w: s.offsetWidth, h: s.offsetHeight };
    if (W <= 820) { var free = H - copy.offsetTop - copy.offsetHeight; b.h = Math.max(90, Math.min(free - 34, W * .52)); b.y = Math.max(H - b.h - 20, copy.offsetTop + copy.offsetHeight + 18); }
    main.style.left = b.x + 'px'; main.style.top = b.y + 'px'; main.style.width = b.w + 'px'; main.style.height = b.h + 'px';
    watchDay(); wake();
  }
  addEventListener('scroll', wake, { passive: true });
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(measure, 120); });
   document.fonts.ready.then(measure); measure(); window.smcOn = 1;
})();

/* a join button, shown once she scrolls past the hero. It sits outside the menu's layout */
(function () { var b = document.querySelector('.tsmn-burger'), a = document.createElement('a'); a.className = 'smc-join smc-float'; a.href = 'https://www.thestartupmom.com/offers/GeFPUsgV/checkout'; a.innerHTML = 'Join the community'; document.body.appendChild(a); if (b) { var c = a.cloneNode(true); c.className = 'smc-join'; c.textContent = 'Join'; b.before(c); } })();
