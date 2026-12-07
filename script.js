/* ============================================================
   PRANAY.DEV — DIGITAL LAB — script.js
   Vanilla JS. No dependencies.
   ============================================================ */
(function(){
  "use strict";

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(max-width: 860px)').matches || 'ontouchstart' in window;

  /* ---------------- LOADER ---------------- */
  (function loader(){
    const loaderEl = document.getElementById('loader');
    const fill = document.getElementById('loaderFill');
    const pct = document.getElementById('loaderPct');
    const log = document.getElementById('loaderLog');
    const lines = ['Loading Projects...', 'Loading Skills...', 'Loading Certificates...', 'Compiling experience...'];

    if(reduceMotion){
      loaderEl.classList.add('hide');
      setTimeout(()=> loaderEl.remove(), 50);
      return;
    }

    let p = 0;
    let li = 0;
    const lineTimer = setInterval(()=>{
      if(li < lines.length){
        const d = document.createElement('div');
        d.className = 'loader-log-line';
        d.textContent = '> ' + lines[li];
        log.appendChild(d);
        li++;
      }
    }, 380);

    const timer = setInterval(()=>{
      p += Math.random()*14 + 6;
      if(p >= 100){ p = 100; clearInterval(timer); clearInterval(lineTimer); }
      fill.style.width = p + '%';
      pct.textContent = String(Math.floor(p)).padStart(2,'0') + '%';
      if(p >= 100){
        setTimeout(()=>{
          loaderEl.classList.add('hide');
          setTimeout(()=> loaderEl.remove(), 750);
        }, 250);
      }
    }, 140);
  })();

  /* ---------------- CUSTOM CURSOR ---------------- */
  if(!isTouch){
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');
    let mx = window.innerWidth/2, my = window.innerHeight/2, rx = mx, ry = my;

    window.addEventListener('mousemove', (e)=>{
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });

    function raf(){
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(raf);
    }
    raf();

    document.addEventListener('mouseover', (e)=>{
      const target = e.target.closest('[data-cursor], a, button, .keyword, .orbit-node .chip, .vault-card, .project-card');
      if(target){
        ring.classList.add('active');
        const txt = target.getAttribute('data-cursor');
        label.textContent = txt || '';
      }
    });
    document.addEventListener('mouseout', (e)=>{
      const target = e.target.closest('[data-cursor], a, button, .keyword, .orbit-node .chip, .vault-card, .project-card');
      if(target){ ring.classList.remove('active'); label.textContent=''; }
    });
    document.addEventListener('mousedown', ()=> ring.style.transform = ring.style.transform + '');
  }

  /* ---------------- SCROLL PROGRESS + NAV ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const nav = document.getElementById('siteNav');
  function onScroll(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 40);
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* Active nav link + section reveal via IntersectionObserver */
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = navLinks.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = '#' + entry.target.id;
        navLinks.forEach(l=> l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* Mobile nav */
  const burger = document.getElementById('navBurger');
  const navLinksEl = document.getElementById('navLinks');
  burger.addEventListener('click', ()=>{
    navLinksEl.classList.toggle('open');
  });
  navLinksEl.addEventListener('click', (e)=>{
    if(e.target.matches('a')) navLinksEl.classList.remove('open');
  });

  /* ---------------- HERO TERMINAL TYPE ---------------- */
  (function heroTerminal(){
    const el = document.getElementById('heroTerminal');
    const script = [
      '$ whoami',
      '> Pranay Tirpude — BCA student, builder',
      '$ ls skills/',
      '> python  c++  java  html  css  js  git',
      '$ ./run current_project.sh',
      '> building ideas...',
      '> learning AI...',
      '> creating projects...'
    ];
    if(reduceMotion){
      el.innerHTML = script.map(l => `<div class="tline ${l.startsWith('$')?'':'dim'}">${l}</div>`).join('');
      return;
    }
    let i = 0;
    function typeLine(){
      if(i >= script.length) return;
      const div = document.createElement('div');
      div.className = 'tline ' + (script[i].startsWith('$') ? '' : 'dim');
      el.appendChild(div);
      const text = script[i];
      let c = 0;
      const t = setInterval(()=>{
        div.textContent = text.slice(0, c+1);
        c++;
        if(c >= text.length){
          clearInterval(t);
          i++;
          setTimeout(typeLine, 260);
        }
      }, 18);
    }
    setTimeout(typeLine, 1400);
  })();

  /* ---------------- GENERIC REVEAL ON SCROLL ---------------- */
  (function revealSetup(){
    const targets = document.querySelectorAll('.reveal-line, .reveal-up, .keyword, .timeline-item');
    // hero words get their own stagger
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    targets.forEach(t => io.observe(t));

    // keyword stagger
    const kws = document.querySelectorAll('.keyword');
    const kwIo = new IntersectionObserver((entries)=>{
      entries.forEach((entry, idx)=>{
        if(entry.isIntersecting){
          Array.from(kws).forEach((k,i)=>{
            setTimeout(()=> k.classList.add('in'), i*90);
          });
          kwIo.disconnect();
        }
      });
    }, { threshold: 0.4 });
    if(kws.length) kwIo.observe(kws[0].parentElement);

    // hero reveal on load
    window.addEventListener('load', ()=>{
      setTimeout(()=>{
        document.querySelectorAll('.reveal-word').forEach((w,i)=>{
          setTimeout(()=> w.classList.add('in'), i*120);
        });
        document.querySelectorAll('.hero .reveal-line').forEach((l,i)=>{
          setTimeout(()=> l.classList.add('in'), 300 + i*140);
        });
      }, reduceMotion ? 0 : 900);
    });
  })();

  /* ---------------- CURRENTLY BUILDING BARS ---------------- */
  (function bars(){
    const rows = document.querySelectorAll('.bar-row');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const row = entry.target;
          const pctVal = row.getAttribute('data-pct');
          row.querySelector('.bar-fill').style.width = pctVal + '%';
          io.unobserve(row);
        }
      });
    }, { threshold: 0.5 });
    rows.forEach(r => io.observe(r));
  })();

  /* ---------------- TECH ORBIT ---------------- */
  (function orbit(){
    const wrap = document.getElementById('orbitWrap');
    const ring1 = document.getElementById('ring1');
    const ring2 = document.getElementById('ring2');
    const info = document.getElementById('orbitInfo');
    const infoTitle = info.querySelector('.orbit-info-title');
    const infoBody = info.querySelector('.orbit-info-body');

    const inner = ['HTML','CSS','JS','C','C++'];
    const outer = ['JAVA','GIT','GITHUB','VS CODE','AI / ML'];

    const details = {
      'HTML':'Semantic structure for every page I build.',
      'CSS':'Layout, motion and the visual language of a site.',
      'JS':'Interactive web experiences, DOM manipulation, dynamic UI.',
      'C':'Where I learned how memory and logic actually work.',
      'C++':'Data structures, algorithms, and performance-minded code.',
      'JAVA':'Back-end services and object-oriented programming.',
      'GIT':'Version control for every project, every commit.',
      'GITHUB':'Where AquaGo, CommonIntern and everything else lives.',
      'VS CODE':'My daily editor for writing and debugging code.',
      'AI / ML':'Coursework and self-study in machine learning fundamentals.'
    };

    function place(list, container, radiusPct){
      list.forEach((name, idx)=>{
        const angle = (idx / list.length) * Math.PI * 2 - Math.PI/2;
        const node = document.createElement('div');
        node.className = 'orbit-node';
        node.style.setProperty('--angle', angle);
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.type = 'button';
        chip.textContent = name;
        chip.setAttribute('data-cursor', '');
        node.appendChild(chip);
        container.appendChild(node);

        function position(){
          const r = container.offsetWidth/2;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          node.style.left = (r + x) + 'px';
          node.style.top = (r + y) + 'px';
        }
        position();
        window.addEventListener('resize', position);

        function activate(){
          wrap.classList.add('paused');
          chip.classList.add('active');
          infoTitle.textContent = name;
          infoBody.textContent = details[name] || '';
        }
        function deactivate(){
          wrap.classList.remove('paused');
          chip.classList.remove('active');
          infoTitle.textContent = 'HOVER A TECHNOLOGY';
          infoBody.textContent = 'Explore the stack I use to move from idea to shipped project.';
        }
        chip.addEventListener('mouseenter', activate);
        chip.addEventListener('mouseleave', deactivate);
        chip.addEventListener('click', activate);
      });
    }
    place(inner, ring1, 33);
    place(outer, ring2, 50);
  })();

  /* ---------------- MAGNETIC BUTTONS ---------------- */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll('.magnetic').forEach(btn=>{
      btn.addEventListener('mousemove', (e)=>{
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width/2;
        const y = e.clientY - r.top - r.height/2;
        btn.style.transform = `translate(${x*0.18}px, ${y*0.35}px)`;
      });
      btn.addEventListener('mouseleave', ()=>{
        btn.style.transform = 'translate(0,0)';
      });
    });
  }

  /* ---------------- TILT ON PROJECT CARDS ---------------- */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll('.tilt-card').forEach(card=>{
      card.addEventListener('mousemove', (e)=>{
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left)/r.width - 0.5;
        const y = (e.clientY - r.top)/r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x*4}deg) rotateX(${-y*4}deg) translateZ(0)`;
      });
      card.addEventListener('mouseleave', ()=>{
        card.style.transform = 'perspective(900px) rotateY(0) rotateX(0)';
      });
    });
  }

  /* ---------------- AQUAGO FLOW PULSE ---------------- */
  (function aquaFlow(){
    const flow = document.getElementById('aquaFlow');
    const pulse = document.getElementById('flowPulse');
    if(!flow || reduceMotion) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        pulse.classList.toggle('run', entry.isIntersecting);
      });
    }, { threshold: 0.3 });
    io.observe(flow);
  })();

  /* ---------------- STAT COUNTER ---------------- */
  (function counter(){
    const el = document.querySelector('.stat-num');
    if(!el) return;
    const target = parseInt(el.getAttribute('data-count'), 10);
    let done = false;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting && !done){
          done = true;
          if(reduceMotion){ el.textContent = target; return; }
          let cur = 0;
          const step = Math.max(1, Math.round(target/40));
          const t = setInterval(()=>{
            cur += step;
            if(cur >= target){ cur = target; clearInterval(t); }
            el.textContent = cur;
          }, 30);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
  })();

  /* ---------------- TIMELINE REVEAL ---------------- */
  (function timeline(){
    const items = document.querySelectorAll('.timeline-item');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('in'); }
      });
    }, { threshold: 0.3 });
    items.forEach(i => io.observe(i));
  })();

  /* ---------------- PROJECT MODAL ---------------- */
  (function projectModal(){
    const overlay = document.getElementById('projectModalOverlay');
    const body = document.getElementById('projectModalBody');
    const closeBtn = document.getElementById('projectModalClose');

    const data = {
      aquago: {
        eyebrow: 'PROJECT 01 — WEB APPLICATION',
        title: 'AquaGo',
        tech: ['React','TypeScript','Firebase'],
        problem: 'Ordering water from local suppliers is usually a phone call or a walk-in — slow, and easy to lose track of.',
        solution: 'AquaGo is a web-based water delivery management system that connects customers directly with suppliers, so ordering, tracking and managing deliveries happens in one place.',
        features: ['Customer ordering flow from request to delivery','Supplier-facing order management','Firebase-backed hosting and data'],
        outcome: 'Achieved a 100% success rate on completed order flows during testing.'
      },
      commonintern: {
        eyebrow: 'PROJECT 02 — AUTOMATION SCRIPT',
        title: 'CommonIntern',
        tech: ['Python','BeautifulSoup','Selenium'],
        problem: 'Applying to internships one by one on Glassdoor is repetitive and easy to fall behind on.',
        solution: 'A Python script that automates job applications on Glassdoor using BeautifulSoup for parsing and Selenium for browser automation.',
        features: ['Automated search and apply flow','HTML parsing to identify listings','Browser automation end-to-end'],
        outcome: 'Reached 500 stars on GitHub, was featured on Hackaday, and hit the front page of r/python and r/programming.'
      }
    };

    function open(key){
      const d = data[key];
      if(!d) return;
      body.innerHTML = `
        <div class="modal-eyebrow">${d.eyebrow}</div>
        <h3 class="modal-title">${d.title}</h3>
        <div class="modal-tech">${d.tech.map(t=>`<span>${t}</span>`).join('')}</div>
        <div class="modal-section"><h5>PROBLEM</h5><p>${d.problem}</p></div>
        <div class="modal-section"><h5>SOLUTION</h5><p>${d.solution}</p></div>
        <div class="modal-section"><h5>FEATURES</h5><ul>${d.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
        <div class="modal-section"><h5>OUTCOME</h5><p>${d.outcome}</p></div>
      `;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.project-card').forEach(card=>{
      card.querySelector('button')?.addEventListener('click', ()=> open(card.getAttribute('data-project')));
      card.addEventListener('click', (e)=>{
        if(e.target.closest('button')) return;
        open(card.getAttribute('data-project'));
      });
    });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) close(); });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });
  })();

  /* ---------------- CERTIFICATE MODAL ---------------- */
  (function certModal(){
    const overlay = document.getElementById('certModalOverlay');
    const img = document.getElementById('certModalImg');
    const dl = document.getElementById('certDownload');
    const closeBtn = document.getElementById('certModalClose');

    const files = {
      gsa: 'assets/certificate-gsa-clean.jpg',
      admanager: 'assets/certificate-admanager-clean.jpg'
    };

    function open(key){
      const src = files[key];
      if(!src) return;
      img.src = src;
      dl.href = src;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.vault-card').forEach(card=>{
      card.addEventListener('click', ()=> open(card.getAttribute('data-cert')));
    });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) close(); });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });
  })();

  /* ---------------- CONTACT FORM ---------------- */
  (function contactForm(){
    const form = document.getElementById('contactForm');
    const resp = document.getElementById('termResponse');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      resp.textContent = '> message prepared ✓\n\nTransmission ready. Thank you for reaching out — reply to pranaytirpude317@email.com to actually send it.';
      form.reset();
    });
  })();

  /* ---------------- COMMAND PALETTE (CTRL+K) ---------------- */
  (function commandPalette(){
    const overlay = document.getElementById('cmdOverlay');
    const input = document.getElementById('cmdInput');
    const list = document.getElementById('cmdList');
    const items = Array.from(list.querySelectorAll('li'));
    let hiIndex = 0;

    function open(){
      overlay.classList.add('open');
      input.value = '';
      filter();
      setTimeout(()=> input.focus(), 50);
    }
    function close(){
      overlay.classList.remove('open');
    }
    function filter(){
      const q = input.value.toLowerCase();
      let visibleIdx = [];
      items.forEach((li, i)=>{
        const match = li.textContent.toLowerCase().includes(q);
        li.hidden = !match;
        li.classList.remove('hi');
        if(match) visibleIdx.push(i);
      });
      hiIndex = 0;
      if(visibleIdx.length) items[visibleIdx[0]].classList.add('hi');
    }
    function run(li){
      if(!li) return;
      const target = li.getAttribute('data-target');
      const href = li.getAttribute('data-href');
      close();
      if(target) document.querySelector(target)?.scrollIntoView({ behavior: reduceMotion?'auto':'smooth' });
      if(href) window.open(href, '_blank');
    }

    document.addEventListener('keydown', (e)=>{
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault();
        overlay.classList.contains('open') ? close() : open();
      } else if(e.key === 'Escape' && overlay.classList.contains('open')){
        close();
      } else if(overlay.classList.contains('open')){
        const visible = items.filter(li => !li.hidden);
        if(e.key === 'ArrowDown'){
          e.preventDefault();
          const cur = visible.findIndex(li=>li.classList.contains('hi'));
          visible[cur]?.classList.remove('hi');
          const next = visible[(cur+1) % visible.length];
          next?.classList.add('hi');
        } else if(e.key === 'ArrowUp'){
          e.preventDefault();
          const cur = visible.findIndex(li=>li.classList.contains('hi'));
          visible[cur]?.classList.remove('hi');
          const prev = visible[(cur-1+visible.length) % visible.length];
          prev?.classList.add('hi');
        } else if(e.key === 'Enter'){
          e.preventDefault();
          run(visible.find(li=>li.classList.contains('hi')) || visible[0]);
        }
      }
    });
    input.addEventListener('input', filter);
    items.forEach(li => li.addEventListener('click', ()=> run(li)));
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) close(); });
  })();

  /* ---------------- AMBIENT BACKGROUND CANVAS ---------------- */
  (function bg(){
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    let mouseX = null, mouseY = null;

    function resize(){
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e)=>{ mouseX = e.clientX; mouseY = e.clientY; });

    const COUNT = reduceMotion ? 0 : (isTouch ? 26 : 55);
    for(let i=0;i<COUNT;i++){
      particles.push({
        x: Math.random()*w, y: Math.random()*h,
        vx: (Math.random()-0.5)*0.18, vy: (Math.random()-0.5)*0.18,
        r: Math.random()*1.6+0.6
      });
    }

    function draw(){
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle = 'rgba(92,225,230,0.55)';
      particles.forEach(p=>{
        p.x += p.vx; p.y += p.vy;
        if(p.x<0) p.x=w; if(p.x>w) p.x=0;
        if(p.y<0) p.y=h; if(p.y>h) p.y=0;
        if(mouseX !== null){
          const dx = mouseX - p.x, dy = mouseY - p.y;
          const dist = Math.sqrt(dx*dx+dy*dy);
          if(dist < 140){
            p.x -= dx*0.0025; p.y -= dy*0.0025;
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fill();
      });
      ctx.strokeStyle = 'rgba(92,225,230,0.08)';
      for(let i=0;i<particles.length;i++){
        for(let j=i+1;j<particles.length;j++){
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx+dy*dy);
          if(dist < 130){
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      if(!reduceMotion) requestAnimationFrame(draw);
    }
    if(!reduceMotion) draw();
  })();

})();
