// SCROLL ANIMATION
document.addEventListener('DOMContentLoaded', function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // CERTIFICATE SHOW MORE FUNCTIONALITY
  const certToggle = document.getElementById('cert-toggle');
  if (certToggle) {
    let showingAll = false;
    
    certToggle.addEventListener('click', function() {
      const hiddenCerts = document.querySelectorAll('.cert-hidden');
      showingAll = !showingAll;
      
      hiddenCerts.forEach(cert => {
        if (showingAll) {
          cert.classList.add('visible');
        } else {
          cert.classList.remove('visible');
        }
      });
      
      // Update button text
      certToggle.textContent = showingAll ? 'Show Less' : 'Show More';
    });
  }
});

// SMOOTH SCROLL FOR NAVIGATION
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// LAZY LOAD IMAGES
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img').forEach(img => imageObserver.observe(img));
}

// MOUSE MOVE EFFECT ON PROJECT CARDS
document.querySelectorAll('.project-row').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rotateX = (y / rect.height - 0.5) * 5;
    const rotateY = (x / rect.width - 0.5) * -5;
    
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// SMOOTH FADE-IN FOR NAVIGATION
const nav = document.querySelector('nav');
window.addEventListener('scroll', function() {
  if (window.scrollY > 100) {
    nav.style.borderBottomColor = 'rgba(10,10,15,0.2)';
  } else {
    nav.style.borderBottomColor = 'rgba(10,10,15,0.1)';
  }
});

// STYLE PROJECT GITHUB LINKS
function styleProjectLinks() {
  const projectLinks = document.querySelectorAll('a.project-github');
  projectLinks.forEach(link => {
    link.style.display = 'inline-block';
    link.style.fontFamily = 'JetBrains Mono, monospace';
    link.style.fontSize = '0.82rem';
    link.style.fontWeight = '500';
    link.style.color = '#0a0a0f';
    link.style.backgroundColor = 'transparent';
    link.style.textDecoration = 'none';
    link.style.padding = '0.6rem 1.2rem';
    link.style.border = '1.5px solid #0a0a0f';
    link.style.borderRadius = '4px';
    link.style.transition = 'all 0.2s ease';
    link.style.letterSpacing = '0.02em';
    link.style.cursor = 'pointer';
    
    // Add hover effect
    link.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#0a0a0f';
      this.style.color = 'white';
    });
    
    link.addEventListener('mouseleave', function() {
      this.style.backgroundColor = 'transparent';
      this.style.color = '#0a0a0f';
    });
  });
}

// Run styling function when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', styleProjectLinks);
} else {
  // DOM is already loaded
  styleProjectLinks();
}

// Also run after a short delay to catch any dynamically loaded links
setTimeout(styleProjectLinks, 100);

// CONTACT FORM HANDLER
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };
    
    // Create mailto link
    const mailtoLink = `mailto:poojithadoppa8@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    contactForm.reset();
    
    // Show success message
    alert('Thank you for your message! Opening your email client...');
  });
}
