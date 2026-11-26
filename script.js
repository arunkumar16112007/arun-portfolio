/**
 * ARUN KUMAR S - PORTFOLIO INTERACTIVITY SCRIPT
 * Handles 3D Rotating Bitmoji Avatar, Dynamic Typewriter,
 * Navigation scrollspy, Modal Screenshot Gallery, and Validated Contact Mailer.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initNavigation();
  init3DBitmoji();
  initContactForm();
  initGalleryModal();
  initCurrentYear();
});

/* ==========================================================================
   1. DYNAMIC TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const roleEl = document.getElementById('animated-role');
  if (!roleEl) return;

  const roles = [
    'Computer Science Engineering Student',
    'Aspiring Software Engineer',
    'Cloud & DevOps Enthusiast'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      roleEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      roleEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end of text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before typing new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   2. NAVIGATION, SCROLLSPY & MOBILE MENU
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll header background toggle
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  }, { passive: true });

  // Mobile navigation drawer toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile nav on link click
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // Active section scrollspy
  function updateActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

/* ==========================================================================
   3. 3D ROTATING BITMOJI CHARACTER WITH INTERACTIVE PERSPECTIVE
   ========================================================================== */
function init3DBitmoji() {
  const rotator = document.getElementById('bitmoji-rotator');
  const card = document.getElementById('bitmoji-card');
  const sheen = document.querySelector('.bitmoji-sheen');
  if (!rotator || !card) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    rotator.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    return;
  }

  // Interpolation state
  let currentRotY = 0;
  let currentRotX = 0;
  let targetRotY = 0;
  let targetRotX = 0;
  let currentFloatY = 0;

  let isHovered = false;
  let startTime = performance.now();

  // Pointer / Mouse Parallax
  const handlePointerMove = (e) => {
    const rect = card.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    // Check if pointer is over the hero visual card
    if (
      clientX >= rect.left - 40 &&
      clientX <= rect.right + 40 &&
      clientY >= rect.top - 40 &&
      clientY <= rect.bottom + 40
    ) {
      isHovered = true;
      const normX = (clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const normY = (clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

      targetRotY = normX * 26; // max 13 deg Y rotation
      targetRotX = -normY * 18; // max 9 deg X rotation
    } else {
      isHovered = false;
    }
  };

  const handlePointerLeave = () => {
    isHovered = false;
  };

  window.addEventListener('mousemove', handlePointerMove, { passive: true });
  card.addEventListener('mouseleave', handlePointerLeave, { passive: true });
  card.addEventListener('touchmove', handlePointerMove, { passive: true });
  card.addEventListener('touchend', handlePointerLeave, { passive: true });

  // Animation Loop
  function animate(now) {
    requestAnimationFrame(animate);

    const elapsed = (now - startTime) / 1000;

    // Ambient sinusoidal floating movement
    const ambientRotY = Math.sin(elapsed * 0.9) * 7;
    const ambientRotX = Math.cos(elapsed * 0.7) * 3.5;
    const ambientFloat = Math.sin(elapsed * 1.4) * 6;

    if (!isHovered) {
      // Return gracefully to ambient oscillation
      targetRotY = ambientRotY;
      targetRotX = ambientRotX;
    }

    // Smooth linear interpolation (lerp)
    currentRotY += (targetRotY - currentRotY) * 0.07;
    currentRotX += (targetRotX - currentRotX) * 0.07;
    currentFloatY += (ambientFloat - currentFloatY) * 0.08;

    // Apply 3D perspective transform
    rotator.style.transform = `perspective(1200px) translateY(${currentFloatY.toFixed(2)}px) rotateY(${currentRotY.toFixed(2)}deg) rotateX(${currentRotX.toFixed(2)}deg)`;

    // Dynamic light sheen movement
    if (sheen) {
      const sheenAngle = 110 + currentRotY * 1.5;
      const sheenOpacity = 0.5 + Math.abs(currentRotY) * 0.02;
      sheen.style.background = `linear-gradient(${sheenAngle}deg, transparent 35%, rgba(255, 255, 255, 0.18) 50%, transparent 65%)`;
      sheen.style.opacity = Math.min(sheenOpacity, 0.85);
    }
  }

  requestAnimationFrame(animate);
}

/* ==========================================================================
   4. VALIDATED CONTACT FORM (TRANSPARENT MAILTO CLIENT DISPATCH)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form) return;

  const fields = {
    name: { el: document.getElementById('contact-name'), err: document.getElementById('name-error') },
    email: { el: document.getElementById('contact-email'), err: document.getElementById('email-error') },
    subject: { el: document.getElementById('contact-subject'), err: document.getElementById('subject-error') },
    message: { el: document.getElementById('contact-message'), err: document.getElementById('message-error') }
  };

  // Clear errors on input
  Object.values(fields).forEach(item => {
    if (item.el) {
      item.el.addEventListener('input', () => {
        item.el.closest('.form-group').classList.remove('has-error');
        if (feedback) feedback.style.display = 'none';
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // 1. Name validation
    const nameVal = fields.name.el.value.trim();
    if (nameVal.length < 2) {
      fields.name.el.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    // 2. Email validation
    const emailVal = fields.email.el.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      fields.email.el.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    // 3. Subject validation
    const subjectVal = fields.subject.el.value.trim();
    if (subjectVal.length < 3) {
      fields.subject.el.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    // 4. Message validation
    const messageVal = fields.message.el.value.trim();
    if (messageVal.length < 5) {
      fields.message.el.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    if (!isValid) return;

    // Honest static implementation: Format and trigger mail client with pre-filled content
    const recipient = 'arunkumar16112007@gmail.com';
    const emailSubject = encodeURIComponent(`[Portfolio Contact] ${subjectVal}`);
    const emailBody = encodeURIComponent(
      `Hello Arun,\n\n${messageVal}\n\n---\nSender: ${nameVal}\nEmail: ${emailVal}`
    );

    const mailtoUrl = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

    if (feedback) {
      feedback.className = 'form-feedback info';
      feedback.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Launching your email application with your pre-filled message...';
      feedback.style.display = 'block';
    }

    setTimeout(() => {
      window.location.href = mailtoUrl;
      if (feedback) {
        feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Email composer launched. You can review and send your message directly to Arun.';
      }
    }, 600);
  });
}

/* ==========================================================================
   5. SCREENSHOT LIGHTBOX / MODAL
   ========================================================================== */
const galleryData = {
  safepath: [
    {
      src: 'assets/images/safepath-hero-banner.jpg',
      caption: 'SafePath AI – Platform Landing & Mission: "Travel Confidently Through Every City. Know Danger Before You Take The Turn."'
    },
    {
      src: 'assets/images/safepath-route-intelligence.jpg',
      caption: 'SafePath AI – Multi-Factor Route Intelligence (Sri Sakthi Institute to Gandhipuram: Safest, Moderate, Elevated Risk corridors)'
    },
    {
      src: 'assets/images/safepath-local-services.jpg',
      caption: 'SafePath AI – Local Verified Route Services (Hospitals, Clinics, Pharmacies) with Direct Navigation & Calling'
    },
    {
      src: 'assets/images/safepath-emergency-helpline.jpg',
      caption: 'SafePath AI – 24/7 National Emergency Helplines (112 Unified, 100 Police, 108 Ambulance, 101 Fire, 1091 Women Safety Desk)'
    },
    {
      src: 'assets/images/safepath-emergency-directory.jpg',
      caption: 'SafePath AI – Nearby Verified Emergency Facilities (PGS Hospital, Gateway Clinic, Police Stations) with 1-Tap Dialing'
    },
    {
      src: 'assets/images/safepath-emergency-map.jpg',
      caption: 'SafePath AI – Emergency Facilities Interactive Map Radius (5 km Coimbatore Sector Geo-locator)'
    },
    {
      src: 'assets/images/safepath-safety-radar.jpg',
      caption: 'SafePath AI – Live Safety & Crime Radar Scanning Connected Government Feeds (NCRB, State Police, Verified Regional Desks)'
    },
    {
      src: 'assets/images/safepath-verified-incidents.png',
      caption: 'SafePath AI – Live Incident Radar Feed (Proximity geofenced hazard alerts & verified regional news updates within 50 km)'
    },
    {
      src: 'assets/images/safepath-incident-pin.jpg',
      caption: 'SafePath AI – Community Incident Reporting with Precise Map Coordinate Pinning (Puthuvype Sector)'
    },
    {
      src: 'assets/images/safepath-incident-broadcast.jpg',
      caption: 'SafePath AI – Hazard Severity Level Assessment & Real-time SafePath Grid Incident Broadcasting'
    },
    {
      src: 'assets/images/safepath-saved-history.png',
      caption: 'SafePath AI – Travel Audit Trail & Saved Route Journey Auditing'
    },
    {
      src: 'assets/images/safepath-auth.jpg',
      caption: 'SafePath AI – Secure User Authentication & Single Sign-On Interface'
    }
  ],
  nptel: [
    {
      src: 'assets/images/nptel-cloud-computing-certificate.jpg',
      caption: 'NPTEL Online Certification (IIT Kharagpur) – Cloud Computing | Candidate: Arun Kumar | Score: 85% (Elite + Silver) | Roll: NPTEL26CS150S668401973'
    }
  ],
  paper: [
    {
      src: 'assets/images/ijarpr-acceptance-certificate.jpg',
      caption: 'Certificate of Acceptance & Publication (IJARPR) – Awarded to Arun Kumar S for "SafePath AI – AI-Powered Safety Navigation System" (Vol 3, Issue 10 • Certificate No: IJARPR 101299-1 • ISSN: 3049-0103)'
    }
  ]
};

let currentGallery = [];
let currentImageIndex = 0;

function initGalleryModal() {
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const modalCounter = document.getElementById('modal-counter');
  const modalClose = document.getElementById('modal-close');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const thumbContainer = document.getElementById('modal-thumbnails');

  if (!modal || !modalImg) return;

  window.openGallery = function(key) {
    if (!galleryData[key] || galleryData[key].length === 0) return;
    currentGallery = galleryData[key];
    currentImageIndex = 0;

    const modalTitle = document.getElementById('modal-title');
    if (modalTitle) {
      if (key === 'safepath') {
        modalTitle.textContent = 'SafePath AI – Collaborative Project Interface Gallery';
      } else if (key === 'nptel') {
        modalTitle.textContent = 'NPTEL Cloud Computing Certificate (IIT Kharagpur)';
      } else if (key === 'paper') {
        modalTitle.textContent = 'Certificate of Acceptance & Publication (IJARPR)';
      }
    }

    // Toggle navigation arrows for single-image vs gallery
    if (prevBtn && nextBtn) {
      const showNav = currentGallery.length > 1;
      prevBtn.style.display = showNav ? 'flex' : 'none';
      nextBtn.style.display = showNav ? 'flex' : 'none';
    }

    renderGalleryImage();
    buildThumbnails();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  function closeGallery() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderGalleryImage() {
    const item = currentGallery[currentImageIndex];
    if (!item) return;

    modalImg.src = item.src;
    modalCaption.textContent = item.caption;
    modalCounter.textContent = `Screen ${currentImageIndex + 1} of ${currentGallery.length}`;

    // Update active thumb
    const thumbs = thumbContainer.querySelectorAll('.modal-thumb');
    thumbs.forEach((t, idx) => {
      t.classList.toggle('active', idx === currentImageIndex);
    });
  }

  function buildThumbnails() {
    thumbContainer.innerHTML = '';
    if (currentGallery.length <= 1) {
      thumbContainer.style.display = 'none';
      return;
    }
    thumbContainer.style.display = 'flex';
    currentGallery.forEach((item, idx) => {
      const thumb = document.createElement('img');
      thumb.src = item.src;
      thumb.alt = `Thumbnail ${idx + 1}`;
      thumb.className = `modal-thumb ${idx === currentImageIndex ? 'active' : ''}`;
      thumb.addEventListener('click', () => {
        currentImageIndex = idx;
        renderGalleryImage();
      });
      thumbContainer.appendChild(thumb);
    });
  }

  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
    renderGalleryImage();
  }

  function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
    renderGalleryImage();
  }

  modalClose.addEventListener('click', closeGallery);
  nextBtn.addEventListener('click', nextImage);
  prevBtn.addEventListener('click', prevImage);

  // Close when clicking outside card
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeGallery();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });
}

/* ==========================================================================
   6. DYNAMIC CURRENT YEAR
   ========================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
