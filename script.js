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

// Contact form opens a prefilled email draft; the website does not send email itself.
const contactForm = document.getElementById('portfolioContactForm');
const formNotice = document.getElementById('formNotice');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('userName').value.trim();
  const email = document.getElementById('userEmail').value.trim();
  const service = document.getElementById('serviceType').value;
  const message = document.getElementById('userMessage').value.trim();
  const subject = encodeURIComponent(`Pertanyaan proyek dari ${name}`);
  const body = encodeURIComponent(
    `Nama: ${name}\nEmail: ${email}\nLayanan: ${service}\n\nCeritakan Proyek Anda:\n${message}`
  );

  formNotice.textContent = 'Draf email akan dibuka. Pesan belum terkirim sampai Anda menekan Kirim di aplikasi email.';
  window.location.href = `mailto:abdul.aziz.design@gmail.com?subject=${subject}&body=${body}`;
});

// Projects Modal Data & Open/Close
const projectsData = {
  maisonCoffee: {
    title: 'Maison Coffee',
    category: 'Web Design & Development',
    description: 'Website coffee shop dengan tampilan modern dan minimalis untuk memperkenalkan produk, informasi bisnis, serta pengalaman pelanggan.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85',
    alt: 'Suasana kafe modern dan secangkir kopi',
    technologies: ['HTML', 'CSS', 'JavaScript']
  },
  creativeStudio: {
    title: 'Creative Studio',
    category: 'Landing Page Design',
    description: 'Konsep landing page untuk agensi kreatif dengan desain visual yang menarik, struktur informasi yang jelas, dan tampilan responsif.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
    alt: 'Ruang kerja kreatif modern',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Figma']
  },
  taskFlow: {
    title: 'TaskFlow Dashboard',
    category: 'UI/UX Design',
    description: 'Konsep desain dashboard untuk membantu pengguna mengelola aktivitas, memantau progres pekerjaan, dan mengatur tugas melalui antarmuka yang sederhana.',
    image: 'assets/project-dashboard.svg',
    alt: 'Pratinjau dashboard TaskFlow untuk pengelolaan tugas',
    technologies: ['Figma']
  }
};

const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');

function openProjectModal(id) {
  const project = projectsData[id];
  if (!project) {
    console.error(`Project data not found: ${id}`);
    return;
  }

  modalContent.innerHTML = `
    <span class="inline-flex px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-xs uppercase tracking-widest text-accent font-semibold">Proyek Konsep</span>
    <h3 class="font-syne text-2xl sm:text-3xl font-bold text-sand-50 mt-4 mb-4">${project.title}</h3>
    <img src="${project.image}" alt="${project.alt}" class="w-full aspect-video object-cover rounded-2xl mb-5" />
    <p class="text-xs uppercase tracking-widest text-accent font-semibold mb-2">${project.category}</p>
    <p class="text-sand-300 text-sm leading-relaxed mb-6 font-light">${project.description}</p>

    <div class="mb-6">
      <p class="text-xs font-semibold text-sand-400 uppercase tracking-wider mb-2">Teknologi</p>
      <div class="flex flex-wrap gap-2">
        ${project.technologies.map(technology => `<span class="px-3 py-1 rounded-full bg-forest-800 text-accent text-xs font-medium border border-accent/20">${technology}</span>`).join('')}
      </div>
    </div>

    <p class="p-4 rounded-2xl bg-forest-800/60 border border-sand-200/10 text-xs text-sand-300">
      Proyek ini merupakan konsep untuk portofolio, bukan proyek klien atau komersial.
    </p>
    <div class="flex items-center gap-3 mt-6">
      <a href="#contact" onclick="closeProjectModal()" class="px-6 py-3 rounded-xl bg-accent text-forest-900 font-bold text-xs hover:bg-white transition-colors">
        Diskusikan Proyek Serupa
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

// Replace this clearly marked entry with real certificate details and image paths when available.
const certificates = [
  {
    id: 'certificate-placeholder',
    name: 'Sertifikat belum ditambahkan',
    organization: 'Informasi penyelenggara belum tersedia',
    year: '—',
    image: 'assets/certificates/placeholder.svg',
    placeholder: true
  }
];

const certificatesGrid = document.getElementById('certificatesGrid');
const certificateModal = document.getElementById('certificateModal');
const certificateModalTitle = document.getElementById('certificateModalTitle');
const certificateModalImage = document.getElementById('certificateModalImage');
const certificateOpenLink = document.getElementById('certificateOpenLink');

certificatesGrid.innerHTML = certificates.map(certificate => `
  <article class="certificate-card bg-forest-900 rounded-3xl border border-sand-200/15 overflow-hidden hover:border-accent/50 transition-colors">
    <button type="button" data-certificate-id="${certificate.id}" class="block w-full aspect-[4/3] overflow-hidden bg-forest-800" aria-label="Lihat ${certificate.name}">
      <img src="${certificate.image}" alt="${certificate.placeholder ? 'Placeholder pratinjau sertifikat; ganti dengan dokumen asli' : 'Sertifikat ' + certificate.name}" loading="lazy" class="w-full h-full object-contain bg-[#F4EFEA]" />
    </button>
    <div class="p-6">
      <h3 class="font-syne text-lg font-bold text-sand-100">${certificate.name}</h3>
      <p class="text-sm text-sand-400 mt-2">${certificate.organization}</p>
      <p class="text-xs text-sand-500 mt-1">Tahun: ${certificate.year}</p>
      <button type="button" data-certificate-id="${certificate.id}" class="mt-5 px-4 py-2.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-sm font-semibold hover:bg-accent hover:text-forest-900 transition-colors">
        Lihat Sertifikat
      </button>
    </div>
  </article>
`).join('');

function openCertificateModal(id) {
  const certificate = certificates.find(item => item.id === id);
  if (!certificate) {
    console.error(`Certificate data not found: ${id}`);
    return;
  }

  certificateModalTitle.textContent = certificate.name;
  certificateModalImage.src = certificate.image;
  certificateModalImage.alt = certificate.placeholder
    ? 'Placeholder pratinjau sertifikat; belum ada dokumen asli'
    : `Sertifikat ${certificate.name}, ${certificate.organization}, ${certificate.year}`;
  certificateOpenLink.href = certificate.image;
  certificateModal.classList.remove('hidden');
  setTimeout(() => certificateModal.classList.add('opacity-100'), 10);
  lucide.createIcons();
}

function closeCertificateModal() {
  certificateModal.classList.remove('opacity-100');
  setTimeout(() => certificateModal.classList.add('hidden'), 300);
}

certificatesGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-certificate-id]');
  if (button) openCertificateModal(button.dataset.certificateId);
});

document.getElementById('closeCertificateModal').addEventListener('click', closeCertificateModal);
certificateModal.addEventListener('click', event => {
  if (event.target === certificateModal) closeCertificateModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !certificateModal.classList.contains('hidden')) {
    closeCertificateModal();
  }
});

// Active Section Tracking for floating indicators
const sections = document.querySelectorAll('section');
const dots = document.querySelectorAll('.slide-dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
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
  'section:not(#hero) > .max-w-7xl, .project-card, #certificatesGrid > article, #services .grid > div'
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
