// ===================================
// STN CONSULTING - INTERACTIVE FEATURES
// ===================================

// Language Switcher
const langButtons = document.querySelectorAll('.lang-btn');
let currentLang = 'vi';

function switchLanguage(lang) {
  currentLang = lang;

  // Update active button
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update all elements with data-vi and data-en attributes
  const elements = document.querySelectorAll('[data-vi][data-en]');
  elements.forEach(element => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) {
      // Check if element is input/textarea (for placeholder)
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = text;
      } else {
        element.textContent = text;
      }
    }
  });

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Save preference to localStorage
  localStorage.setItem('preferredLanguage', lang);
}

// Initialize language from localStorage or default to Vietnamese
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferredLanguage') || 'vi';
  switchLanguage(savedLang);
});

// Language button click handlers
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchLanguage(btn.dataset.lang);
  });
});

// ===================================
// Navbar Scroll Effect
// ===================================

const navbar = document.getElementById('navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===================================
// Mobile Menu Toggle
// ===================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navbarMenu = document.getElementById('navbarMenu');

mobileMenuToggle.addEventListener('click', () => {
  mobileMenuToggle.classList.toggle('active');
  navbarMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.navbar-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuToggle.classList.remove('active');
    navbarMenu.classList.remove('active');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    mobileMenuToggle.classList.remove('active');
    navbarMenu.classList.remove('active');
  }
});

// ===================================
// Smooth Scroll for Navigation Links
// ===================================

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');

    // Only handle internal links (starting with #)
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = targetSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// ===================================
// Scroll Reveal Animations
// ===================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: unobserve after animation to improve performance
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with animation classes
const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
animatedElements.forEach(element => {
  observer.observe(element);
});

// ===================================
// Contact Form Validation
// ===================================

const contactForm = document.getElementById('contactForm');
const formGroups = contactForm.querySelectorAll('.form-group');

// Validation rules
const validationRules = {
  name: {
    required: true,
    minLength: 2
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    required: true,
    pattern: /^[0-9+\-\s()]{8,}$/
  },
  message: {
    required: true,
    minLength: 10
  }
};

// Validate single field
function validateField(input) {
  const fieldName = input.name;
  const value = input.value.trim();
  const rules = validationRules[fieldName];
  const formGroup = input.closest('.form-group');

  // Remove previous error state
  formGroup.classList.remove('error');

  if (!rules) return true;

  // Required check
  if (rules.required && !value) {
    formGroup.classList.add('error');
    return false;
  }

  // Min length check
  if (rules.minLength && value.length < rules.minLength) {
    formGroup.classList.add('error');
    return false;
  }

  // Pattern check
  if (rules.pattern && !rules.pattern.test(value)) {
    formGroup.classList.add('error');
    return false;
  }

  return true;
}

// Add real-time validation on blur
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
  input.addEventListener('blur', () => {
    validateField(input);
  });

  // Remove error on input
  input.addEventListener('input', () => {
    const formGroup = input.closest('.form-group');
    if (formGroup.classList.contains('error')) {
      validateField(input);
    }
  });
});

// Form submission
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate all fields
  let isValid = true;
  formInputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  if (isValid) {
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = currentLang === 'vi' ? 'Đang gửi...' : 'Sending...';

    // Send email using EmailJS
    // Template params should match your EmailJS template variables
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone,
      message: data.message,
      to_name: 'STN Team', // Your company name
    };

    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS IDs
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
      .then((response) => {
        console.log('Email sent successfully!', response.status, response.text);

        // Track successful form submission with Google Analytics
        if (typeof gtag !== 'undefined') {
          gtag('event', 'form_submission', {
            'event_category': 'Contact',
            'event_label': 'Contact Form',
            'value': 1
          });
        }

        // Track with Facebook Pixel
        if (typeof fbq !== 'undefined') {
          fbq('track', 'Contact', {
            content_name: 'Contact Form Submission'
          });
        }

        // Show success message
        const successMessage = currentLang === 'vi'
          ? 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.'
          : 'Thank you for contacting us! We will respond as soon as possible.';

        alert(successMessage);

        // Reset form
        contactForm.reset();

        // Remove all error states
        formGroups.forEach(group => {
          group.classList.remove('error');
        });

        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

      }, (error) => {
        console.error('Failed to send email:', error);

        // Show error message
        const errorMessage = currentLang === 'vi'
          ? 'Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại hoặc liên hệ trực tiếp qua email/điện thoại.'
          : 'An error occurred while sending the message. Please try again or contact us directly via email/phone.';

        alert(errorMessage);

        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      });

  } else {
    // Scroll to first error
    const firstError = contactForm.querySelector('.form-group.error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

// ===================================
// Performance Optimization
// ===================================

// Lazy load images (if needed in future)
if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ===================================
// Utility Functions
// ===================================

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for resize events
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ===================================
// Event Tracking (Google Analytics & Facebook Pixel)
// ===================================

// Track CTA button clicks
document.addEventListener('DOMContentLoaded', () => {
  // Track primary CTA buttons
  const ctaButtons = document.querySelectorAll('.btn-primary');
  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const buttonText = button.textContent.trim();

      // Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'CTA',
          'event_label': buttonText,
          'value': 1
        });
      }

      // Facebook Pixel
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', {
          content_name: buttonText
        });
      }
    });
  });

  // Track service card clicks
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      const serviceName = card.querySelector('h3')?.textContent || 'Unknown Service';

      // Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'view_item', {
          'event_category': 'Services',
          'event_label': serviceName
        });
      }

      // Facebook Pixel
      if (typeof fbq !== 'undefined') {
        fbq('track', 'ViewContent', {
          content_name: serviceName,
          content_category: 'Service'
        });
      }
    });
  });

  // Track phone number clicks
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'Contact',
          'event_label': 'Phone Call',
          'value': 1
        });
      }

      // Facebook Pixel
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact', {
          content_name: 'Phone Call'
        });
      }
    });
  });

  // Track email clicks
  const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
  emailLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'Contact',
          'event_label': 'Email',
          'value': 1
        });
      }

      // Facebook Pixel
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact', {
          content_name: 'Email'
        });
      }
    });
  });

  // Track social media clicks
  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(link => {
    link.addEventListener('click', () => {
      const platform = link.getAttribute('aria-label') || 'Social Media';

      // Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
          'event_category': 'Social',
          'event_label': platform,
          'value': 1
        });
      }
    });
  });
});

// ===================================
// Console Welcome Message
// ===================================

console.log('%c STN Global Development & Consulting ', 'background: linear-gradient(135deg, #0066CC, #FF8C00); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Website developed with ❤️ ', 'color: #0066CC; font-size: 14px;');
