// ==========================================
// 1. Navy & Cyan Canvas Constellation Background
// ==========================================
const canvas = document.getElementById("bg-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = (canvas.width = window.innerWidth);
    height = (canvas.height = window.innerHeight);
    initParticles();
  });

  const mouse = { x: null, y: null, active: false };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  class Particle {
    constructor() {
      this.reset();
      this.x = Math.random() * width;
      this.y = Math.random() * height;
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.8 + 1.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse repulsion
      if (mouse.active && mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const maxDist = 140;
        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 2.2;
          this.y += Math.sin(angle) * force * 2.2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let particles = [];
  const maxParticles = Math.min(80, Math.floor((width * height) / 16000));

  function initParticles() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }
  initParticles();

  function animateConstellation() {
    ctx.clearRect(0, 0, width, height);

    const computedStyles = getComputedStyle(document.documentElement);
    const accentColor = computedStyles.getPropertyValue("--accent").trim() || "#00d4ff";

    ctx.fillStyle = accentColor;
    ctx.strokeStyle = accentColor;

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    ctx.lineWidth = 0.55;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        const maxDist = 120;

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.22;
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateConstellation);
  }
  animateConstellation();
}

// ==========================================
// 2. Custom Cursor Trailing Effect
// ==========================================
const cursorDot = document.getElementById("custom-cursor-dot");
const cursorGlow = document.getElementById("custom-cursor-glow");
const cursorMouse = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

if (cursorDot && cursorGlow) {
  window.addEventListener("mousemove", (e) => {
    cursorMouse.targetX = e.clientX;
    cursorMouse.targetY = e.clientY;

    if (!cursorMouse.active) {
      cursorMouse.active = true;
      cursorDot.style.opacity = "1";
      cursorGlow.style.opacity = "1";
      cursorMouse.x = cursorMouse.targetX;
      cursorMouse.y = cursorMouse.targetY;
    }
  });

  document.addEventListener("mouseleave", () => {
    cursorMouse.active = false;
    cursorDot.style.opacity = "0";
    cursorGlow.style.opacity = "0";
  });

  function setupCursorListeners() {
    const interactives = document.querySelectorAll(
      "a, button, select, input, textarea, .btn, .social-icon, .bento-card, .project-item, .filter-btn, #theme-toggle"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorDot.classList.add("hovering");
        cursorGlow.classList.add("hovering");
      });
      el.addEventListener("mouseleave", () => {
        cursorDot.classList.remove("hovering");
        cursorGlow.classList.remove("hovering");
      });
    });
  }
  setupCursorListeners();

  function updateCursor() {
    if (cursorMouse.active) {
      cursorMouse.x += (cursorMouse.targetX - cursorMouse.x) * 0.15;
      cursorMouse.y += (cursorMouse.targetY - cursorMouse.y) * 0.15;

      cursorDot.style.transform = `translate3d(${cursorMouse.targetX}px, ${cursorMouse.targetY}px, 0) translate(-50%, -50%)`;
      cursorGlow.style.transform = `translate3d(${cursorMouse.x}px, ${cursorMouse.y}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(updateCursor);
  }
  updateCursor();
}

// ==========================================
// 3. Bento & Project Cards 3D Tilt Effect
// ==========================================
const tiltElements = document.querySelectorAll(".bento-card, .project-item, .skill-category-card");
tiltElements.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;

    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

// ==========================================
// 4. Magnetic Button Effects
// ==========================================
const magneticBtns = document.querySelectorAll(".magnetic-btn");
magneticBtns.forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate3d(0px, 0px, 0px)";
  });
});

// ==========================================
// 5. Scroll Progress, Nav Active State & Header Shrink
// ==========================================
const scrollProgress = document.getElementById("scroll-progress");
const navLinksList = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("header, section");
const navbar = document.querySelector(".navbar");
const scrollDownWrapper = document.querySelector(".scroll-down-wrapper");

window.addEventListener("scroll", () => {
  const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = height > 0 ? (windowScroll / height) * 100 : 0;

  if (scrollProgress) {
    scrollProgress.style.width = scrolled + "%";
  }

  if (navbar) {
    if (windowScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  if (scrollDownWrapper) {
    if (windowScroll > 80) {
      scrollDownWrapper.classList.add("fade-out");
    } else {
      scrollDownWrapper.classList.remove("fade-out");
    }
  }

  let currentSectionId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (windowScroll >= sectionTop - 220 && windowScroll < sectionTop + sectionHeight - 220) {
      currentSectionId = section.getAttribute("id");
    }
  });

  if (currentSectionId) {
    navLinksList.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  }
});

// ==========================================
// 6. Scroll Reveal Observer
// ==========================================
const revealElements = document.querySelectorAll("[data-reveal]");
if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.getAttribute("data-delay")) || 0;
          setTimeout(() => {
            entry.target.classList.add("revealed");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -50px 0px"
    }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
}

// ==========================================
// 7. Live Clock for Sri Lanka
// ==========================================
const clockElement = document.getElementById("local-clock");
if (clockElement) {
  function updateClock() {
    const options = {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    };
    const formatter = new Intl.DateTimeFormat([], options);
    clockElement.textContent = formatter.format(new Date());
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// ==========================================
// 8. Theme Toggle & Storage
// ==========================================
const toggleBtn = document.getElementById("theme-toggle");
const html = document.documentElement;

if (toggleBtn) {
  const storedTheme = localStorage.getItem("theme") || "dark";
  html.setAttribute("data-theme", storedTheme);
  updateToggleIcon(storedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateToggleIcon(newTheme);
  });
}

function updateToggleIcon(theme) {
  if (theme === "light") {
    toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

// ==========================================
// 9. Cyber Scrambler Text Effect
// ==========================================
class TextScrambler {
  constructor(el) {
    this.el = el;
    this.chars = "!<>-_\\/[]{}—=+*^?#________";
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.textContent;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => (this.resolve = resolve));
    this.queue = [];

    for (let i = 0; i < length; i++) {
      const from = oldText[i] || "";
      const to = newText[i] || "";
      const start = Math.floor(Math.random() * 25);
      const end = start + Math.floor(Math.random() * 25);
      this.queue.push({ from, to, start, end, char: "" });
    }

    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = "";
    let complete = 0;

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span style="color: var(--accent); font-weight: 700;">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

const roles = [
  "Full-Stack Web Developer",
  "BSc (Hons) in IT Undergraduate",
  "Spring Boot & React Specialist",
  "Problem Solver & Software Engineer"
];

const roleElement = document.getElementById("roleText");
if (roleElement) {
  const scrambler = new TextScrambler(roleElement);
  let roleIndex = 0;

  function cycle() {
    scrambler.setText(roles[roleIndex]).then(() => {
      setTimeout(cycle, 3500);
    });
    roleIndex = (roleIndex + 1) % roles.length;
  }

  cycle();
}

// ==========================================
// 10. Profile Emoji Rotation
// ==========================================
const emojiElement = document.getElementById("profile-emoji");
if (emojiElement) {
  const emojis = ['🚀', '💻', '💡', '🔥', '✨', '🎓', '⚡', '🧠'];
  let emojiIndex = 0;
  setInterval(() => {
    emojiIndex = (emojiIndex + 1) % emojis.length;
    emojiElement.style.opacity = '0';
    emojiElement.style.transition = 'opacity 0.3s ease';
    setTimeout(() => {
      emojiElement.textContent = emojis[emojiIndex];
      emojiElement.style.opacity = '1';
    }, 300);
  }, 4500);
}

// ==========================================
// 11. Project Category Filtering
// ==========================================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    projectItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category.includes(filterValue)) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

// ==========================================
// 12. Project Detail Modal Data & Handling
// ==========================================
const projectData = {
  nanasa: {
    title: "Nanasa Learning Management System",
    category: "Academic Project • Full-Stack",
    image: "nanasa.png",
    badges: ["Java", "Spring Boot", "React.js", "MySQL"],
    description: "Nanasa is a comprehensive Learning Management System designed to facilitate online education, interactive course management, automated grading, and student-teacher interactions. Built using Java Spring Boot on the backend for high reliability and data persistency, with a responsive React frontend.",
    features: [
      "Role-based authentication & access control (Students, Lecturers, Admins)",
      "Interactive course materials, file uploads, and assignment submissions",
      "Real-time announcements and grading engine",
      "Relational database design using MySQL with Spring Data JPA"
    ],
    github: "https://github.com/Dasun-Gunasekara"
  },
  skillgap: {
    title: "Skill Gap Analyzer",
    category: "Full-Stack Web Platform",
    image: "SkillGap Analysis Report Page.png",
    badges: ["React.js", "Node.js", "Express.js", "MongoDB"],
    description: "An end-to-end web platform engineered to analyze user technical skills, identify competency gaps against industry standards, and generate customized learning pathway recommendations.",
    features: [
      "Interactive skill assessment questionnaire & dynamic scoring algorithm",
      "Visual report generation highlighting competency gaps",
      "Tailored learning path and resource recommendations",
      "MongoDB database for flexible schema and skill tracking"
    ],
    github: "https://github.com/Dasun-Gunasekara"
  },
  goldenpalm: {
    title: "Golden Palm Hotel Reservation System",
    category: "Reservation Engine • Enterprise Java",
    image: "goldenpalm.jpg",
    badges: ["Java", "Spring Boot", "MySQL"],
    description: "A comprehensive web-based hotel reservation and booking engine for Golden Palm Resort. Handles room availability checks, reservation logging, customer details management, and event bookings.",
    features: [
      "Real-time room availability & price calculation engine",
      "Seamless reservation workflow & confirmation tracking",
      "Admin dashboard for managing room inventories and guest logs",
      "Robust transactional backend powered by Spring Boot & MySQL"
    ],
    github: "https://github.com/Dasun-Gunasekara"
  },
  financetracker: {
    title: "Personal Finance Tracker",
    category: "Finance Web Application",
    image: "financetracker.jpg",
    badges: ["Python", "Flask", "MongoDB"],
    description: "A lightweight personal finance management application enabling users to log real-time daily transactions, set monthly budgets, categorize expenses, and monitor financial health.",
    features: [
      "Real-time expense and income logging",
      "Budget setting with visual threshold alerts",
      "Category breakdown and monthly financial summaries",
      "Python Flask microservices connected to MongoDB"
    ],
    github: "https://github.com/Dasun-Gunasekara"
  }
};

const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");

function openProjectModal(key) {
  const data = projectData[key];
  if (!data || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <img src="${data.image}" alt="${data.title}" class="modal-project-img" />
    <span class="project-category-tag">${data.category}</span>
    <h2 class="modal-project-title">${data.title}</h2>
    <div class="tech-badges" style="margin-bottom: 1.2rem;">
      ${data.badges.map((b) => `<span class="badge">${b}</span>`).join("")}
    </div>
    <p class="modal-project-desc">${data.description}</p>
    <h4 style="color: var(--text); margin-bottom: 0.6rem;">Key Features:</h4>
    <ul style="color: var(--text-muted); margin-bottom: 1.5rem; padding-left: 1.2rem;">
      ${data.features.map((f) => `<li style="margin-bottom: 0.4rem;">${f}</li>`).join("")}
    </ul>
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn primary magnetic-btn">
        <i class="fab fa-github"></i> View GitHub Repository
      </a>
      <button onclick="closeProjectModal()" class="btn outline magnetic-btn">Close</button>
    </div>
  `;

  modal.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeProjectModal(e) {
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }
}

// ==========================================
// 13. Copy to Clipboard & Toast Helper
// ==========================================
function copyToClipboard(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message || "Copied to clipboard!");
  }).catch((err) => {
    showToast("Failed to copy");
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ==========================================
// 14. Contact Form Handling
// ==========================================
function handleFormSubmit(e) {
  e.preventDefault();
  const statusEl = document.getElementById("form-status");
  if (statusEl) {
    statusEl.style.color = "var(--accent)";
    statusEl.textContent = "Thank you! Your message has been sent successfully.";
    document.getElementById("contact-form").reset();
    showToast("Message Sent Successfully!");
  }
}

// ==========================================
// 15. Mobile Menu Toggling
// ==========================================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const bodyElement = document.body;

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    bodyElement.classList.toggle("no-scroll", isOpen);
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      bodyElement.classList.remove("no-scroll");
    });
  });
}