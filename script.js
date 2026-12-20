
    // 1. Scroll-triggered flying entrance for each heroine
    const sections = document.querySelectorAll('.story-section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.25 });

    function startScrollReveal() {
      sections.forEach((section) => observer.observe(section));
    }

    // 2. Interactive speech bubbles on click & hover
    const dialogue = {
      blossom: [
        "Hi! I'm here to show Saniya's strong foundation.",
        "C, C++, HTML, CSS, JS & MySQL — all covered!",
        "Class of 2027 at SSPU. Watch her shine!"
      ],
      bubbles: [
        "Look how cute and functional these projects are!",
        "Netflix Clone, Refund Checker & Attendance Checker!",
        "She turns everyday ideas into neat web apps!"
      ],
      buttercup: [
        "Strong logic, sharp politics, zero bugs!",
        "Click me—let's build something awesome!",
        "Geopolitics + code? Unstoppable combo."
      ],
      mojo: [
        "I, Mojo Jojo, demand you reach out for an internship!",
        "Curse those Powerpuff coders—her links are right there!",
        "Email her now! That is, click the link!"
      ]
    };

    const indices = { blossom: 0, bubbles: 0, buttercup: 0, mojo: 0 };

    document.querySelectorAll('.heroine-actor, .villain-actor').forEach((btn) => {
      const char = btn.dataset.char;
      const bubble = document.getElementById(`bubble-${char}`);

      const cycleMessage = () => {
        indices[char] = (indices[char] + 1) % dialogue[char].length;
        bubble.style.opacity = '0';
        bubble.style.transform = 'scale(0.92)';
        setTimeout(() => {
          bubble.textContent = dialogue[char][indices[char]];
          bubble.style.opacity = '1';
          bubble.style.transform = 'scale(1)';
        }, 160);
      };

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        cycleMessage();
        spawnBurst(e.clientX, e.clientY);
      });

      btn.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          cycleMessage();
        }
      });
    });

    // 3. Twinkling glitter & sparkles background canvas + click bursts
    const canvas = document.getElementById('ambient-canvas');
    const ctx = canvas.getContext('2d');
    const toggleBtn = document.getElementById('motion-toggle');
    const motionIcon = document.getElementById('motion-icon');
    const motionLabel = document.getElementById('motion-label');

    let isPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ['#f9b4c9', '#ffd966', '#9edbff', '#a8ebba', '#ff85b3'];
    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 3 + Math.random() * 5.2,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: 0.2 + Math.random() * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.03 + Math.random() * 0.04,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.38 + Math.random() * 0.45,
      kind: Math.random() > 0.35 ? 'sparkle' : 'dot',
      life: Infinity
    }));

    function drawSparkle(s) {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.28, Math.sin(a + Math.PI / 4) * s * 0.28);
      }
      ctx.closePath();
      ctx.fill();
    }

    function drawDot(s) {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }

    function spawnBurst(x, y) {
      if (isPaused) return;
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const speed = 1.4 + Math.random() * 2.4;
        particles.push({
          x,
          y,
          size: 3.5 + Math.random() * 4.5,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.08,
          twinkle: 0,
          twinkleSpeed: 0.1,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          kind: Math.random() > 0.3 ? 'sparkle' : 'dot',
          life: 48
        });
      }
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a') || e.target.isContentEditable) return;
      spawnBurst(e.clientX, e.clientY);
    });

    function syncMotionUI() {
      document.body.classList.toggle('reduce-motion', isPaused);
      toggleBtn.setAttribute('aria-pressed', String(isPaused));
      motionIcon.textContent = isPaused ? '🌸' : '✨';
      motionLabel.textContent = isPaused ? 'Glitter: Off' : 'Glitter: On';
      if (isPaused) {
        ctx.clearRect(0, 0, width, height);
      }
    }

    toggleBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      syncMotionUI();
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      if (!isPaused) {
        ctx.clearRect(0, 0, width, height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.speedX + Math.sin(p.angle) * 0.16;
          p.y += p.speedY;
          p.angle += p.spin;
          p.twinkle += p.twinkleSpeed;

          if (p.life !== Infinity) {
            p.life--;
            p.alpha = Math.max(0, p.life / 48);
            if (p.life <= 0) {
              particles.splice(i, 1);
              continue;
            }
          } else {
            if (p.y > height + 14) {
              p.y = -14;
              p.x = Math.random() * width;
            }
            if (p.x > width + 14) p.x = -14;
            if (p.x < -14) p.x = width + 14;
          }

          const twinkleScale = p.life === Infinity ? 0.55 + 0.45 * Math.sin(p.twinkle) : 1;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.alpha * twinkleScale;
          ctx.fillStyle = p.color;
          if (p.kind === 'sparkle') drawSparkle(p.size);
          else drawDot(p.size);
          ctx.restore();
        }
      }
      requestAnimationFrame(animate);
    }

    syncMotionUI();
    animate();

    // 4. Running Mojo loading screen
    const loader = document.getElementById('loader');
    document.body.classList.add('loader-active');

    function revealPage() {
      if (!loader) return;
      loader.classList.add('is-hidden');
      document.body.classList.remove('loader-active');
      startScrollReveal();
      window.setTimeout(() => {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 420);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(revealPage, prefersReducedMotion ? 300 : 2500);
