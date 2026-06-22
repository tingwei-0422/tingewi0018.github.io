/* ==========================================================================
   Frontend Logic - 周廷瑋個人網頁
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Bilingual Auto-Switching (Name and Department)
  const nameEl = document.getElementById('switching-name');
  const deptEl = document.getElementById('switching-dept');

  const nameData = {
    zh: '周廷瑋',
    en: 'Ting-Wei Chou'
  };

  const deptData = {
    zh: '南台科技大學 資訊工程系',
    en: 'STUST Department of CSIE'
  };

  let currentLang = 'zh';

  function switchBilingualText() {
    // 1. Add fade-out class to trigger CSS transition
    nameEl.classList.add('fade-out');
    deptEl.classList.add('fade-out');

    // 2. Wait for fade-out transition (400ms), then swap text and fade in
    setTimeout(() => {
      // Toggle language
      currentLang = currentLang === 'zh' ? 'en' : 'zh';

      // Update text content
      nameEl.textContent = nameData[currentLang];
      deptEl.textContent = deptData[currentLang];

      // Remove fade-out and trigger fade-in
      nameEl.classList.remove('fade-out');
      deptEl.classList.remove('fade-out');
      nameEl.classList.add('fade-in');
      deptEl.classList.add('fade-in');

      // Clear fade-in class after animation finishes
      setTimeout(() => {
        nameEl.classList.remove('fade-in');
        deptEl.classList.remove('fade-in');
      }, 400);
    }, 400);
  }

  // Interval of 2 seconds (2000ms) for switching
  setInterval(switchBilingualText, 2000);


  // 2. Theme Toggle (Dark / Light Mode)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('i');

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Set theme and save to localStorage
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }


  // 3. Mobile Navigation Menu Toggle
  const mobileToggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const mobileIcon = mobileToggleBtn.querySelector('i');

  mobileToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Toggle menu icon
    if (navMenu.classList.contains('active')) {
      mobileIcon.className = 'fa-solid fa-xmark';
    } else {
      mobileIcon.className = 'fa-solid fa-bars';
    }
  });

  // Close menu when clicking nav links on mobile
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileIcon.className = 'fa-solid fa-bars';
    });
  });


  // 4. Smooth Scrolling Active Link Updates
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    // Add border to navbar on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll active link highlight
    let currentActive = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  });


  // 5. Scroll Entrance Animation (Intersection Observer API)
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15 // Trigger when 15% of the element is visible
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // 6. Typwriter Typing Animation
  const typedTextSpan = document.getElementById('typed-text');
  const textArray = [
    '學期成果展示與前端技術探索',
    '專研 React 組件化與 Hooks 應用',
    '資工專業與實用 Web 專題實作'
  ];
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000; // Delay between current and next text
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingSpeed + 1100);
    }
  }

  // Start the typing animation
  if (textArray.length) setTimeout(type, newTextDelay);

});
