// Initialize Lucide Icons
lucide.createIcons();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Skills Interactive Filter
const filterButtons = document.querySelectorAll('.skill-filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Toggle Active button class
    filterButtons.forEach(b => {
      b.classList.remove('active', 'bg-accent', 'text-forest-900');
      b.classList.add('text-sand-300');
    });
    btn.classList.add('active', 'bg-accent', 'text-forest-900');
    btn.classList.remove('text-sand-300');

    const filter = btn.getAttribute('data-filter');

    skillCards.forEach(card => {
      if (filter === 'all') {
        card.style.display = 'block';
      } else if (card.classList.contains(filter)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Contact Form Submission Simulation
const contactForm = document.getElementById('portfolioContactForm');
const successToast = document.getElementById('formSuccessToast');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.innerHTML = `<span>Sending...</span>`;
  
  setTimeout(() => {
    successToast.classList.remove('hidden');
    contactForm.reset();
    submitBtn.innerHTML = `<span>Send Message</span> <i data-lucide="send" class="w-4 h-4"></i>`;
    lucide.createIcons();
  }, 700);
});

function resetContactForm() {
  successToast.classList.add('hidden');
}

// Projects Modal Data & Open/Close
const projectsData = {
  kuta: {
    title: "Kuta Roastery & Culinary Platform",
    category: "UI/UX & Web Development",
    desc: "Designed and built an immersive online presence for Kuta Roastery cafe & dining spot. Solved customer wait-time issues by implementing a digital real-time table queue, animated menu selector, and mobile ordering flow.",
    tech: ["HTML5 / Vanilla JS", "Tailwind CSS", "Figma Design System", "Python Fast API"],
    metrics: "40% increase in online reservations, sub-second 0.8s mobile page loads."
  },
  novapay: {
    title: "NovaPay — Analytics Dashboard",
    category: "FinTech Web Application",
    desc: "Created high-converting desktop and tablet web interfaces for asset managers to monitor real-time treasury balances, currency swaps, and multi-signature security workflows.",
    tech: ["React / Next.js", "Tailwind CSS", "Chart.js", "Figma Component Library"],
    metrics: "Streamlined operational checkout time by 32% across test cohorts."
  },
  aether: {
    title: "Aether Design Tokens & UI Kit",
    category: "Design System & Framework",
    desc: "An enterprise-ready design system token architecture standardizing typography, fluid spacing, micro-interactions, and accessible high-contrast themes for web applications.",
    tech: ["Figma Variables", "CSS Custom Properties", "HTML5", "Storybook"],
    metrics: "Adopted by 5 multidisciplinary product teams reducing sprint design debt by 50%."
  }
};

const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');

function openProjectModal(id) {
  const p = projectsData[id];
  if (!p) return;

  modalContent.innerHTML = `
    <span class="text-xs uppercase tracking-widest text-accent font-semibold">${p.category}</span>
    <h3 class="font-syne text-2xl sm:text-3xl font-bold text-sand-50 mt-1 mb-4">${p.title}</h3>
    <p class="text-sand-300 text-sm leading-relaxed mb-6 font-light">${p.desc}</p>
    
    <div class="mb-6">
      <p class="text-xs font-semibold text-sand-400 uppercase tracking-wider mb-2">Technologies Used</p>
      <div class="flex flex-wrap gap-2">
        ${p.tech.map(t => `<span class="px-3 py-1 rounded-full bg-forest-800 text-accent text-xs font-medium border border-accent/20">${t}</span>`).join('')}
      </div>
    </div>

    <div class="p-4 rounded-2xl bg-forest-800/60 border border-sand-200/10 mb-6">
      <p class="text-xs font-bold text-sand-100 uppercase tracking-wider">Key Impact &amp; Results</p>
      <p class="text-xs text-sand-300 mt-1">${p.metrics}</p>
    </div>

    <div class="flex items-center gap-3">
      <a href="#contact" onclick="closeProjectModal()" class="px-6 py-3 rounded-xl bg-accent text-forest-900 font-bold text-xs hover:bg-white transition-colors">
        Inquire for Similar Project
      </a>
    </div>
  `;

  projectModal.classList.remove('hidden');
  setTimeout(() => {
    projectModal.classList.add('opacity-100');
  }, 10);
  lucide.createIcons();
}

function closeProjectModal() {
  projectModal.classList.remove('opacity-100');
  setTimeout(() => {
    projectModal.classList.add('hidden');
  }, 300);
}

// Close modal if clicked backdrop
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) {
    closeProjectModal();
  }
});

// Active Section Tracking for floating indicators
const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.slide-dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 250) {
      current = section.getAttribute('id');
    }
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
    if (dot.getAttribute('data-target') === current) {
      dot.classList.add('active');
    }
  });
});

// Reveal sections and cards as they enter the viewport
const revealTargets = document.querySelectorAll(
  'section:not(#hero) > .max-w-7xl, .skill-card, #projects .grid > div, #services .grid > div'
);

revealTargets.forEach((element, index) => {
  element.classList.add('scroll-reveal');
  element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}
