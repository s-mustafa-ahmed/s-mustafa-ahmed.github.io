/* ============================================================
   NAVBAR — scroll state
   ============================================================ */
const navbar = document.getElementById('navbar');

const handleScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();


/* ============================================================
   MOBILE BURGER MENU
   ============================================================ */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  burger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});


/* ============================================================
   TYPED TEXT EFFECT
   ============================================================ */
const roles = [
  'Software Engineer',
  'Full-Stack Developer',
  'Backend Developer',
  'Python Developer',
  'AI Tools Builder',
];

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const typedEl  = document.getElementById('typed');

function typeLoop() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = currentRole.slice(0, charIndex);

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();


/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings inside the same parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      siblings.forEach((sibling, idx) => {
        if (sibling === entry.target) {
          sibling.style.transitionDelay = `${idx * 80}ms`;
        }
      });
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
});

revealEls.forEach(el => revealObserver.observe(el));


/* ============================================================
   SMOOTH ACTIVE NAV HIGHLIGHT
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links li a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--text)';
        }
      });
    }
  });
}, {
  threshold: 0.4,
});

sections.forEach(s => sectionObserver.observe(s));


/* ============================================================
   SKILL CARD HOVER — accent border sweep
   ============================================================ */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 0 1px var(--accent), 0 8px 32px rgba(0, 212, 255, 0.1)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});


/* ============================================================
   HERO CODE BLOCK — subtle float animation
   ============================================================ */
const codeBlock = document.querySelector('.code-block');
if (codeBlock) {
  let frame = 0;
  function floatBlock() {
    frame += 0.012;
    const y = Math.sin(frame) * 8;
    codeBlock.style.transform = `translateY(${y}px)`;
    requestAnimationFrame(floatBlock);
  }

  // Respect reduced motion preference
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    floatBlock();
  }
}
