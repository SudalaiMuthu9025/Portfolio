/* ═══════════════════════════════════════════════════════
   CYBERNETIC OPERATIONS CONSOLE — Animation & Control Engine
   Interactive Shell Interpreter · Lenis Smooth Scroll · GSAP
   Text Decryptor Scramble · Custom Cursor · 3D Mouse Tilt
   ═══════════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ────────────── Preloader Shutdown ────────────── */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('done');
      initDashboard();
    }, 800);
  });

  /* ────────────── Lenis Smooth Scroll ────────────── */
  const lenis = new Lenis({
    duration: 1.3,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    infinite: false
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync GSAP ScrollTrigger with Lenis
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ────────────── Custom HUD Cursor ────────────── */
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, dx = 0, dy = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function updateCursor() {
    dx += (mx - dx) * 0.22;
    dy += (my - dy) * 0.22;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;

    if (dot) { dot.style.left = dx + 'px'; dot.style.top = dy + 'px'; }
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }

    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Scale cursor ring on interactive hovers
  const interactives = 'a, button, .metric-card, .arsenal-card, .link-tile, .edu-card, .scanner-frame, .terminal-input';
  function refreshCursorHovers() {
    document.querySelectorAll(interactives).forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
  }
  refreshCursorHovers();

  /* ────────────── Navigation Control ────────────── */
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  menuBtn.addEventListener('click', () => {
    const open = menuBtn.classList.toggle('open');
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', !open);
    menuBtn.setAttribute('aria-expanded', open);
    open ? lenis.stop() : lenis.start();
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      lenis.start();
    });
  });

  // Track scroll state for nav blur
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.scene');

  lenis.on('scroll', ({ progress, velocity }) => {
    // Nav bar visual status
    nav.classList.toggle('scrolled', lenis.animatedScroll > 50);

    // Progress bar glow
    const bar = document.getElementById('scroll-progress');
    if (bar) bar.style.width = (progress * 100) + '%';

    // Velocity-driven physical blur
    const speed = Math.abs(velocity);
    const blurAmount = Math.min(speed * 0.28, 2.5);
    document.body.style.filter = blurAmount > 0.25 ? `blur(${blurAmount}px)` : 'none';
  });

  // Highlight navigation links on scroll
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: () => {
      let activeId = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 280) activeId = sec.id;
      });
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
      });
    }
  });

  /* ────────────── Terminal Core Command Shell ────────────── */
  const termInput = document.querySelector('.terminal-input');
  const termOutput = document.querySelector('.terminal-output');

  if (termInput) {
    termInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const cmd = termInput.value.trim().toLowerCase();
        termInput.value = '';
        processCommand(cmd);
      }
    });

    // Refocus terminal on parent element click
    const termBody = document.querySelector('.terminal-body');
    if (termBody) {
      termBody.addEventListener('click', () => termInput.focus());
    }
  }

  function logToTerminal(userText, resultHtml) {
    const userLine = document.createElement('p');
    userLine.className = 'terminal-log';
    userLine.innerHTML = `<span class="prompt-user">guest@sec-hub:~$</span> <span class="text-white">${userText}</span>`;
    termOutput.appendChild(userLine);

    const resLine = document.createElement('div');
    resLine.innerHTML = resultHtml;
    termOutput.appendChild(resLine);

    // Scroll to bottom
    const body = document.querySelector('.terminal-body');
    if (body) body.scrollTop = body.scrollHeight;
  }

  function processCommand(rawInput) {
    if (!rawInput) return;
    const tokens = rawInput.split(' ');
    const baseCmd = tokens[0];

    let response = '';

    switch (baseCmd) {
      case 'help':
        response = `
          <p class="terminal-log text-cyan">COMMANDS INGESTION DICTIONARY:</p>
          <p class="terminal-log"> - <span class="text-accent">about</span>       Display credentials overview & summary.</p>
          <p class="terminal-log"> - <span class="text-accent">skills</span>      Output tactical operations skills.</p>
          <p class="terminal-log"> - <span class="text-accent">projects</span>    Output verified security deployments.</p>
          <p class="terminal-log"> - <span class="text-accent">contact</span>     Retrieve secure communications details.</p>
          <p class="terminal-log"> - <span class="text-accent">clear</span>       Reset shell terminal lines.</p>
        `;
        logToTerminal(rawInput, response);
        break;

      case 'about':
        response = `
          <p class="terminal-log text-white">SUDALAI MUTHU A // PENETRATION TESTER & VAPT ENGINEER</p>
          <p class="terminal-log">B.Tech IT graduate and Certified Ethical Hacker with hands-on expertise in offensive validation, OWASP Top 10 mitigation, exploit scripting, and biometric challenge modeling.</p>
          <p class="terminal-log">Seeking roles to audit, identify, and eliminate critical structural vulnerabilities across client resources.</p>
        `;
        logToTerminal(rawInput, response);
        break;

      case 'skills':
        response = `
          <p class="terminal-log text-cyan">AUDITED INVENTORY SYSTEM CAPABILITIES:</p>
          <p class="terminal-log"><span class="text-accent">OFFENSIVE SEC:</span> Penetration Testing, VAPT, OWASP Top 10, Privilege Escalation</p>
          <p class="terminal-log"><span class="text-accent">SECURITY TOOLS:</span> Kali Linux, Nmap, Burp Suite, Wireshark, Metasploit</p>
          <p class="terminal-log"><span class="text-accent">AUTOMATION:</span> Python (Exploits & Automation), JSON Parsing, SQL Injection Scans</p>
          <p class="terminal-log"><span class="text-accent">NETWORKS:</span> TCP/IP, OSI, HTTP/HTTPS, SSH, MQTT, CoAP Security</p>
        `;
        logToTerminal(rawInput, response);
        break;

      case 'projects':
        response = `
          <p class="terminal-log text-cyan">ACTIVE SECURED DEPLOYMENTS:</p>
          <p class="terminal-log"><span class="text-accent">1. FabioPay:</span> Anti-Spoofing Biometrics (MediaPipe, Simon Says EAR/MAR @ 30 FPS)</p>
          <p class="terminal-log"><span class="text-accent">2. Nox Gallery:</span> Full Stack Secured Vault (React, CSP, Sanitized Path APIs)</p>
          <p class="terminal-log"><span class="text-accent">3. Baxsys:</span> Python Soils Intelligence Data Validation Pipeline (95% Accuracy)</p>
        `;
        logToTerminal(rawInput, response);
        break;

      case 'contact':
        response = `
          <p class="terminal-log text-white">INITIALIZE CHANNEL HANDSHAKE...</p>
          <p class="terminal-log"> - Mail: <span class="text-accent">sudalaimuthu9025@gmail.com</span></p>
          <p class="terminal-log"> - Phone: <span class="text-accent">+91 9025206059</span></p>
          <p class="terminal-log"> - Linked: <span class="text-accent">sudalai-muthu-a-vpt</span></p>
          <p class="terminal-log"> - GitHub: <span class="text-accent">SudalaiMuthu9025</span></p>
        `;
        logToTerminal(rawInput, response);
        break;

      case 'clear':
        termOutput.innerHTML = '';
        break;

      default:
        response = `<p class="terminal-log text-white" style="color:#ff5f56 !important;">ERROR: Command '${baseCmd}' not recognized. Type 'help' to review directory.</p>`;
        logToTerminal(rawInput, response);
        break;
    }
  }

  /* ────────────── GSAP Reveal Animations ────────────── */
  function initDashboard() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Stagger slide-up for hero titles
    tl.to('.split-line .word', {
      y: 0,
      duration: 1.1,
      stagger: 0.15
    })
    .to('.console-tag', { opacity: 1, y: 0, duration: 0.6 }, '-=0.6')
    .to('.cyber-badge', { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08 }, '-=0.5')
    .to('.hero-lead', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
    .to('.terminal-container', { opacity: 1, scale: 1, y: 0, duration: 0.8 }, '-=0.5');

    // Run hero typing trigger
    triggerTypeTag();
  }

  function triggerTypeTag() {
    const target = document.querySelector('.typing-text');
    if (!target) return;
    const logsText = 'pentester_console.init()';
    let idx = 0;
    function printTick() {
      if (idx <= logsText.length) {
        target.textContent = logsText.slice(0, idx);
        idx++;
        setTimeout(printTick, 50);
      }
    }
    setTimeout(printTick, 350);
  }

  // Scroll Reveal for basic fade elements
  document.querySelectorAll('.fade-in').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  /* ────────────── Metric Counter Triggers ────────────── */
  document.querySelectorAll('.metric-card').forEach(card => {
    const endVal = parseInt(card.dataset.value, 10);
    const suffix = card.dataset.suffix || '';
    const displayNum = card.querySelector('.metric-num');

    ScrollTrigger.create({
      trigger: card,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: endVal,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function () {
            displayNum.textContent = Math.round(this.targets()[0].val) + suffix;
          }
        });
      }
    });
  });

  /* ────────────── Horizontal Carousel ────────────── */
  const skillsCarousel = document.querySelector('.skills-carousel');
  if (skillsCarousel) {
    const dynamicScroll = skillsCarousel.scrollWidth - window.innerWidth;

    gsap.to(skillsCarousel, {
      x: () => -dynamicScroll,
      ease: 'none',
      scrollTrigger: {
        trigger: '#skills',
        start: 'top top',
        end: () => '+=' + dynamicScroll,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });
  }

  /* ────────────── Parallax Visual Layers ────────────── */
  document.querySelectorAll('.project-visual img').forEach(image => {
    gsap.fromTo(image,
      { y: -30 },
      {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: image.closest('.project-card'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });

  /* ────────────── Stagger Timeline Items ────────────── */
  gsap.utils.toArray('.timeline-item').forEach((item, index) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  /* ────────────── 3D Perspective Card Tilt ────────────── */
  const tiltableCards = '.metric-card, .arsenal-card, .link-tile, .edu-card, .scanner-frame, .terminal-container, .timeline-body-card';
  document.querySelectorAll(tiltableCards).forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

      // Adjust rotation strength based on card size
      const maxRot = card.classList.contains('terminal-container') ? 4 : 8;

      card.style.transform = `perspective(900px) rotateY(${mouseX * maxRot}deg) rotateX(${-mouseY * maxRot}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ────────────── Velocity Blur on Scroll ────────────── */
  const blurScenes = document.querySelectorAll('.scene');
  blurScenes.forEach(scene => {
    if (scene.id === 'hero') return;
    scene.classList.add('scene-dof');

    ScrollTrigger.create({
      trigger: scene,
      start: 'top 92%',
      end: 'top 32%',
      onUpdate: self => {
        const prog = self.progress;
        const blurFactor = (1 - prog) * 3.5;
        const opacityFactor = 0.35 + prog * 0.65;
        scene.style.filter = blurFactor > 0.15 ? `blur(${blurFactor}px)` : 'none';
        scene.style.opacity = opacityFactor;
      }
    });
  });

  /* ────────────── Smooth Hash Link Scrolling ────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const element = document.querySelector(anchor.getAttribute('href'));
      if (element) lenis.scrollTo(element, { offset: -70 });
    });
  });

  /* ────────────── Velocity responsive marquee ────────────── */
  const marqueeTracks = document.querySelectorAll('.marquee-track');
  lenis.on('scroll', ({ velocity }) => {
    const rawSpeed = 38 - Math.min(Math.abs(velocity) * 2, 28);
    marqueeTracks.forEach(track => {
      track.style.animationDuration = rawSpeed + 's';
    });
  });

  /* ────────────── Cyber Matrix Binary Rain Canvas ────────────── */
  const canvas = document.getElementById('cyber-matrix');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = (canvas.width = window.innerWidth);
      height = (canvas.height = window.innerHeight);
    });

    const columns = Math.floor(width / 24);
    const yPositions = Array(columns).fill(0);
    const chars = '01'.split('');

    function drawMatrix() {
      ctx.fillStyle = 'rgba(3, 3, 7, 0.08)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00ff7f';
      ctx.font = '13px "JetBrains Mono"';

      yPositions.forEach((y, index) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = index * 24;
        ctx.fillText(char, x, y);

        if (y > height + Math.random() * 9000) {
          yPositions[index] = 0;
        } else {
          yPositions[index] = y + 18;
        }
      });
    }

    // Limit canvas frame rate to ~25 FPS to maximize GPU saving
    setInterval(drawMatrix, 40);
  }

  /* ────────────── Kinetic Text Scramble Decryptor ────────────── */
  function scrambleText(element, finalString) {
    const chars = '$%#@!&*01abcdefghijklmnopqrstuvwxyz';
    let iteration = 0;
    let interval = null;

    clearInterval(interval);

    interval = setInterval(() => {
      element.innerText = finalString
        .split('')
        .map((char, index) => {
          if (index < iteration) {
            return finalString[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      if (iteration >= finalString.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 28);
  }

  // Scramble each scene title as it enters viewport
  document.querySelectorAll('.scene-title').forEach(title => {
    const originalText = title.innerText;

    ScrollTrigger.create({
      trigger: title,
      start: 'top 85%',
      once: true,
      onEnter: () => scrambleText(title, originalText)
    });
  });

  /* ────────────── Secure Contact Form Console Submission ────────────── */
  const contactForm = document.getElementById('secure-contact-form');
  const contactConsole = document.querySelector('.contact-console');
  const contactTerminal = document.querySelector('.contact-terminal-output');
  const progressFill = document.querySelector('.uplink-progress-fill');
  const terminalLogs = document.querySelector('.uplink-terminal-logs');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const msg = document.getElementById('form-msg').value;

      // Hide input fields & reveal logging shell
      contactForm.style.display = 'none';
      contactTerminal.style.display = 'flex';

      // Live sequencing progress logs
      const logs = [
        { t: 0, txt: 'guest@sec-hub:~$ ./initiate_secure_link.sh --transmit' },
        { t: 300, txt: '>> INITIATING SECURE SOCKET HANDSHAKE...' },
        { t: 700, txt: '>> RESOLVING DNS TARGET: mail.sudalaimuthu.com' },
        { t: 1100, txt: '>> LINK ESTABLISHED via TLSv1.3 // AES-256-GCM ENCRYPTION' },
        { t: 1500, txt: `>> INGESTING PAYLOAD HEADERS - NAME: "${name}"` },
        { t: 1900, txt: `>> INGESTING SENDER IDENTITY - MAIL: "${email}"` },
        { t: 2300, txt: `>> ENCRYPTING MESSAGE BODY: [${msg.slice(0, 15)}...]` },
        { t: 2700, txt: '>> TRANSMITTING PAYLOAD DATA... (SENDING PACKETS)' },
        { t: 3100, txt: '>> TRANSMISSION COMPLETED SUCCESSFULLY.' },
        { t: 3500, txt: `>> SERVER ANSWER: SECURE LINK ACKNOWLEDGED (ID: SM_${Math.random().toString(36).slice(2, 9).toUpperCase()})`, isSuccess: true }
      ];

      logs.forEach(log => {
        setTimeout(() => {
          const line = document.createElement('p');
          if (log.isSuccess) {
            line.className = 'uplink-log success-msg';
          } else {
            line.className = 'uplink-log';
          }
          line.textContent = log.txt;
          terminalLogs.appendChild(line);
          terminalLogs.scrollTop = terminalLogs.scrollHeight;

          // Increment progress bar sequentially
          const progressPercentage = Math.round(((logs.indexOf(log) + 1) / logs.length) * 100);
          if (progressFill) progressFill.style.width = progressPercentage + '%';
        }, log.t);
      });
    });
  }

})();
