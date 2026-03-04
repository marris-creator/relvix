// ===== Scroll Reveal =====
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => observer.observe(el));

  // ===== Hero Particles =====
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (8 + Math.random() * 12) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
      const colors = ['var(--accent-blue)', 'var(--accent-purple)', 'var(--accent-cyan)'];
      p.style.background = colors[Math.floor(Math.random() * 3)];
      particlesContainer.appendChild(p);
    }
  }

  // ===== Smooth Scroll =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        const navLinks = document.querySelector('.nav-links');
        if (window.innerWidth <= 768 && navLinks) {
          navLinks.style.display = 'none';
        }
      }
    });
  });

  // ===== Service Card Tilt Effect =====
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(600px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== Mobile Menu Toggle =====
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'rgba(7,8,12,0.95)';
        navLinks.style.backdropFilter = 'blur(20px)';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid rgba(99,140,255,0.1)';
        navLinks.style.gap = '20px';
      }
    });
  }

  // ===== Contact Form Handler =====
  const submitBtn = document.querySelector('.submit-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = document.querySelector('input[placeholder="John Doe"]');
      const email = document.querySelector('input[placeholder="john@company.com"]');
      
      if (!name?.value || !email?.value) {
        alert('Please fill in at least your name and email.');
        return;
      }

      // Build mailto link as fallback
      const subject = encodeURIComponent('New Project Inquiry from ' + name.value);
      const company = document.querySelector('input[placeholder="Your Company"]')?.value || '';
      const service = document.querySelector('select')?.value || '';
      const details = document.querySelector('textarea')?.value || '';
      
      const body = encodeURIComponent(
        `Name: ${name.value}\nEmail: ${email.value}\nCompany: ${company}\nService Interest: ${service}\n\nProject Details:\n${details}`
      );
      
      window.location.href = `mailto:maris@relvix.org?subject=${subject}&body=${body}`;
    });
  }

  // ===== Navbar Background on Scroll =====
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.style.background = 'rgba(7,8,12,0.9)';
      } else {
        nav.style.background = 'rgba(7,8,12,0.6)';
      }
    });
  }
});
