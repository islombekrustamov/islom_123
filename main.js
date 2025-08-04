// 🎯 EduLife JavaScript - Tuzatilgan va to'liq versiya

$(document).ready(function () {
  // 🔹 1. Navbar active link management
  $('nav a').on('click', function () {
    $('nav a').removeClass('active');
    $(this).addClass('active');
  });

  // 🔹 2. Smooth scroll for anchor links
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    let target = $(this.getAttribute('href'));
    if (target.length) {
      $('html, body').stop().animate({
        scrollTop: target.offset().top - 80
      }, 800, 'easeInOutQuad');
    }
  });

  // 🔹 3. Navbar background change on scroll
  $(window).on('scroll', function() {
    const navbar = $('.navbar-custom');
    if ($(window).scrollTop() > 50) {
      navbar.css('background', 'rgba(26, 23, 19, 0.98)');
    } else {
      navbar.css('background', 'rgba(26, 23, 19, 0.95)');
    }
  });

  // 🔹 4. Advanced Form Validation and AJAX Submission
  $('#registerForm, #contactForm').on('submit', function (e) {
    e.preventDefault();
    
    const form = $(this);
    const submitBtn = form.find('button[type="submit"]');
    const spinner = submitBtn.find('.spinner-border');
    const formData = new FormData(this);
    
    // Validation
    let isValid = true;
    let errorMessage = '';
    
    // Check required fields
    form.find('[required]').each(function() {
      const field = $(this);
      const value = field.val().trim();
      
      if (value === '') {
        isValid = false;
        field.addClass('is-invalid');
        errorMessage += `${field.attr('placeholder') || field.attr('name')} maydoni bo'sh bo'lmasligi kerak.\n`;
      } else {
        field.removeClass('is-invalid').addClass('is-valid');
      }
    });
    
    // Email validation
    const emailField = form.find('input[type="email"]');
    if (emailField.length && emailField.val()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailField.val())) {
        isValid = false;
        emailField.addClass('is-invalid');
        errorMessage += 'Email manzili noto\'g\'ri formatda.\n';
      }
    }
    
    // Phone validation (if exists)
    const phoneField = form.find('input[type="tel"]');
    if (phoneField.length && phoneField.val()) {
      const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(phoneField.val())) {
        isValid = false;
        phoneField.addClass('is-invalid');
        errorMessage += 'Telefon raqami noto\'g\'ri formatda.\n';
      }
    }
    
    if (!isValid) {
      showNotification('error', 'Xatolik!', errorMessage);
      return;
    }
    
    // Show loading state
    submitBtn.prop('disabled', true);
    spinner.removeClass('d-none');
    
    // Simulate AJAX request (replace with real endpoint)
    setTimeout(() => {
      // Mock successful response
      const mockResponse = {
        success: true,
        message: 'Xabaringiz muvaffaqiyatli yuborildi!',
        id: Math.random().toString(36).substr(2, 9)
      };
      
      if (mockResponse.success) {
        // Show success modal
        if ($('#successModal').length) {
          $('#successModal').modal('show');
        } else {
          showNotification('success', 'Muvaffaqiyat!', mockResponse.message);
        }
        
        // Reset form
        form.trigger('reset');
        form.find('.is-valid').removeClass('is-valid');
        
        // Track form submission (analytics)
        if (typeof gtag !== 'undefined') {
          gtag('event', 'form_submit', {
            event_category: 'engagement',
            event_label: form.attr('id') || 'unknown_form'
          });
        }
      } else {
        showNotification('error', 'Xatolik!', 'Serverda xatolik yuz berdi. Qayta urinib ko\'ring.');
      }
      
      // Hide loading state
      submitBtn.prop('disabled', false);
      spinner.addClass('d-none');
      
    }, 2000); // 2 second delay to simulate network request
  });

  // 🔹 5. Advanced Carousel with touch support
  $('#testimonialCarousel').carousel({
    interval: 6000,
    ride: 'carousel',
    pause: 'hover',
    wrap: true
  });

  // Add touch/swipe support for carousel
  let startX = 0;
  let endX = 0;
  
  $('#testimonialCarousel').on('touchstart', function(e) {
    startX = e.touches[0].clientX;
  });
  
  $('#testimonialCarousel').on('touchend', function(e) {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const threshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        $('#testimonialCarousel').carousel('next');
      } else {
        $('#testimonialCarousel').carousel('prev');
      }
    }
  }

  // 🔹 6. Advanced notification system
  function showNotification(type, title, message) {
    // Remove existing notifications
    $('.custom-notification').remove();
    
    const notificationClass = type === 'success' ? 'alert-success' : 'alert-danger';
    const icon = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-triangle';
    
    const notification = $(`
      <div class="custom-notification alert ${notificationClass} alert-dismissible fade show position-fixed" 
           style="top: 20px; right: 20px; z-index: 9999; max-width: 400px;">
        <div class="d-flex align-items-center">
          <i class="${icon} me-2"></i>
          <div>
            <strong>${title}</strong>
            <div style="font-size: 0.9em; margin-top: 4px;">${message.replace(/\n/g, '<br>')}</div>
          </div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `);
    
    $('body').append(notification);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
      notification.alert('close');
    }, 5000);
  }

  // 🔹 7. Interactive course cards with loading states
  $('.course-card').on('mouseenter', function() {
    $(this).find('.card-img-top').css('transform', 'scale(1.05)');
  }).on('mouseleave', function() {
    $(this).find('.card-img-top').css('transform', 'scale(1)');
  });

  // 🔹 8. Search functionality (if search field exists)
  $('#courseSearch').on('input', function() {
    const searchTerm = $(this).val().toLowerCase();
    
    $('.course-card').each(function() {
      const courseTitle = $(this).find('.card-title').text().toLowerCase();
      const courseText = $(this).find('.card-text').text().toLowerCase();
      
      if (courseTitle.includes(searchTerm) || courseText.includes(searchTerm)) {
        $(this).closest('.col-md-4').fadeIn(300);
      } else {
        $(this).closest('.col-md-4').fadeOut(300);
      }
    });
  });

  // 🔹 9. Modal functionality for course details
  $('.btn[data-bs-toggle="modal"]').on('click', function() {
    const courseTitle = $(this).closest('.course-card').find('.card-title').text();
    const courseImage = $(this).closest('.course-card').find('.card-img-top').attr('src');
    
    $('#courseModal .modal-title').text(courseTitle);
    $('#courseModal .modal-body img').attr('src', courseImage);
  });

  // 🔹 10. Lazy loading for images
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px 50px 0px'
  };

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  }, observerOptions);

  // Apply lazy loading to all images with data-src
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });

  // 🔹 11. Statistics counter animation
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      element.textContent = Math.floor(start);
      
      if (start >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, 16);
  }

  // Trigger counter animation when in viewport
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
  });

  // 🔹 12. Dynamic year update in footer
  const currentYear = new Date().getFullYear();
  $('footer p').html($('footer p').html().replace('2025', currentYear));

  // 🔹 13. Back to top button
  const backToTopButton = $('<button>', {
    id: 'backToTop',
    class: 'btn btn-primary position-fixed d-none',
    style: 'bottom: 30px; right: 30px; z-index: 1000; border-radius: 50%; width: 50px; height: 50px;',
    html: '<i class="fas fa-arrow-up"></i>',
    title: 'Yuqoriga qaytish'
  });

  $('body').append(backToTopButton);

  $(window).on('scroll', function() {
    if ($(window).scrollTop() > 300) {
      backToTopButton.removeClass('d-none').addClass('fadeIn');
    } else {
      backToTopButton.addClass('d-none').removeClass('fadeIn');
    }
  });

  backToTopButton.on('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 800);
  });

  // 🔹 14. Course filtering functionality
  $('.filter-btn').on('click', function() {
    const filter = $(this).data('filter');
    
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    
    if (filter === 'all') {
      $('.course-card').closest('.col-md-4').fadeIn(300);
    } else {
      $('.course-card').closest('.col-md-4').each(function() {
        const courseCategory = $(this).find('.course-card').data('category');
        if (courseCategory === filter) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(300);
        }
      });
    }
  });

  // 🔹 15. Newsletter subscription
  $('#newsletterForm').on('submit', function(e) {
    e.preventDefault();
    
    const email = $(this).find('input[type="email"]').val();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      showNotification('error', 'Xatolik!', 'Email manzili noto\'g\'ri formatda.');
      return;
    }
    
    // Simulate subscription
    showNotification('success', 'Muvaffaqiyat!', 'Siz muvaffaqiyatli obuna bo\'ldingiz!');
    $(this).trigger('reset');
  });

  // 🔹 16. Initialize tooltips and popovers
  $('[data-bs-toggle="tooltip"]').tooltip();
  $('[data-bs-toggle="popover"]').popover();

  // 🔹 17. Theme toggle (if implemented)
  $('#themeToggle').on('click', function() {
    $('body').toggleClass('dark-theme');
    const isDark = $('body').hasClass('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    $(this).find('i').toggleClass('fa-moon fa-sun');
  });

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    $('body').addClass('dark-theme');
    $('#themeToggle i').removeClass('fa-moon').addClass('fa-sun');
  }

  // 🔹 18. Course price calculator
  function calculateCoursePrice(courseId, months = 1, discount = 0) {
    const prices = {
      'web': 1200000,
      'design': 1200000,
      'python': 1500000,
      'data-science': 1800000,
      'computer': 600000,
      'mobile': 1600000
    };
    
    const basePrice = prices[courseId] || 0;
    const totalPrice = basePrice * months;
    const discountAmount = totalPrice * (discount / 100);
    const finalPrice = totalPrice - discountAmount;
    
    return {
      basePrice,
      totalPrice,
      discountAmount,
      finalPrice,
      monthlyPrice: basePrice
    };
  }

  // 🔹 19. Dynamic testimonials loading
  function loadTestimonials() {
    const testimonials = [
      {
        name: "Aliyev Azizbek",
        course: "Web Dasturlash",
        text: "EduLife orqali IT sohasini o'rganib, ish topdim! Darslar juda sifatli va amaliy.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
      },
      {
        name: "Shaxnoza Karimova",
        course: "Grafik Dizayn",
        text: "Darslar juda tushunarli va interaktiv tarzda o'tadi. Ustozlar har doim yordam berishga tayyor.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108755-2616b332179d?w=100&h=100&fit=crop&crop=face"
      },
      {
        name: "Karimov Javohir",
        course: "Python",
        text: "Python kursini tugatgandan keyin data science sohasida ish topdim. Juda ham foydali kurs edi!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
      }
    ];
    
    return testimonials;
  }

  // Initialize testimonials if carousel exists
  if ($('#testimonialCarousel').length) {
    const testimonials = loadTestimonials();
    // Implementation for dynamic testimonial loading would go here
  }

  // 🔹 20. Analytics and tracking
  function trackEvent(eventName, eventData = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, eventData);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
      fbq('track', eventName, eventData);
    }
    
    // Console log for development
    console.log('Event tracked:', eventName, eventData);
  }

  // Track page view
  trackEvent('page_view', {
    page_title: document.title,
    page_location: window.location.href
  });

  // Track link clicks
  $('a').on('click', function() {
    const linkText = $(this).text().trim();
    const linkHref = $(this).attr('href');
    
    trackEvent('link_click', {
      link_text: linkText,
      link_url: linkHref
    });
  });

  console.log('🎉 EduLife JavaScript initialized successfully!');
});