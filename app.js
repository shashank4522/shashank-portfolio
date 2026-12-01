(() => {
  "use strict";

  const CASE_STUDIES = {
    mybus: {
      eyebrow: "CASE STUDY 01 · INTERNSHIP @ MY COMPUTER, UDUPI",
      title: "MyBus — Bus Ticketing User Flow & Booking UI",
      repoUrl: "https://github.com/shashank4522/MyBus",
      problem:
        "Passengers booking intercity tickets need a fast, low-friction path from route discovery to seat selection and booking confirmation without losing track of trip details across desktop and mobile screens.",
      solution:
        "Designed and built responsive booking interfaces in HTML, CSS, and JavaScript integrated with PHP and MySQL CRUD services, organizing the workflow into clear sequential steps with immediate visual validation.",
      decisions: [
        "Split route search, seat selection, and passenger confirmation into focused, scannable blocks.",
        "Ensured touch-friendly controls and responsive form layouts for mobile commuters.",
        "Tested and debugged form edge cases and database-backed CRUD flows end to end."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Responsive UI"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">MyBus · Quick Booking Flow</strong>
            <span class="tag">Step 2 of 3 · Select Seat</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.6rem;">
            <div style="padding:0.7rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.82rem;">
              <div style="color:var(--ink-faint); font-size:0.72rem;">1. ROUTE</div>
              <strong>Udupi → Bengaluru</strong>
            </div>
            <div style="padding:0.7rem; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent); font-size:0.82rem; color:var(--accent);">
              <div style="font-size:0.72rem;">2. SEAT MAP</div>
              <strong>Window · A2, A3</strong>
            </div>
            <div style="padding:0.7rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.82rem;">
              <div style="color:var(--ink-faint); font-size:0.72rem;">3. CHECKOUT</div>
              <strong>Confirm Ticket</strong>
            </div>
          </div>
        </div>
      `
    },
    employeehub: {
      eyebrow: "CASE STUDY 02 · FULL-STACK PRODUCT UX",
      title: "EmployeeHub — Workforce & Payroll Dashboard UX",
      repoUrl: "https://github.com/shashank4522/employee-management-system",
      problem:
        "HR teams managing employees, departments, payroll, and activity logs often struggle with cluttered tables and fragmented screens across separate admin tools.",
      solution:
        "Structured EmployeeHub around a clear information hierarchy using Bootstrap 5.3 responsive grids—pairing quick search/filtering, employee status badges, department tracking, payroll/payslip views, and interactive dashboard analytics.",
      decisions: [
        "Grouped high-frequency actions (employee CRUD, search, department filters) above the fold.",
        "Surfaced workforce metrics and interactive charts on the overview screen to reduce drill-down.",
        "Aligned UI forms and auth states (JWT & Django session auth) directly with REST API responses."
      ],
      stack: ["Bootstrap 5.3", "HTML5", "CSS3", "Python", "Django REST Framework", "MySQL"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">EmployeeHub · Admin Information Architecture</strong>
            <span class="tag">JWT + Session Auth</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:0.55rem;">
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">DIRECTORY</div>
              <strong>Search &amp; Filter</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">DEPARTMENTS</div>
              <strong>Status Tracking</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent); font-size:0.8rem; color:var(--accent);">
              <div style="font-size:0.7rem;">PAYROLL</div>
              <strong>Payslip Gen</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">ANALYTICS</div>
              <strong>Activity Logs</strong>
            </div>
          </div>
        </div>
      `
    },
    supportportal: {
      eyebrow: "CASE STUDY 03 · ENTERPRISE OPERATIONS UX",
      title: "IT Tech Support Portal — Incident Management Suite",
      repoUrl: "https://github.com/shashank4522/it-tech-support-portal",
      problem:
        "IT support engineers handling live incidents need clear priority hierarchy, rapid ticket triage, and fast UI feedback without noisy multi-page reloads.",
      solution:
        "Built an Enterprise Technical Support & Incident Management Operations Suite with React and Vite, focusing on responsive operational views, clear status indicators, and fast client-side interactions.",
      decisions: [
        "Structured incident views around triage urgency and current resolution state.",
        "Used modular React components with Vite bundling for instant navigation and clean state updates.",
        "Maintained readable typography and uncluttered card/table density for high-volume support queues."
      ],
      stack: ["React", "Vite", "JavaScript", "HTML5", "CSS3"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">IT Support · Incident Triage Workspace</strong>
            <span class="tag">React + Vite</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.55rem;">
            <div style="padding:0.65rem; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent); font-size:0.8rem; color:var(--accent);">
              <div style="font-size:0.7rem;">OPEN</div>
              <strong>Priority Triage</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">IN PROGRESS</div>
              <strong>Owner Assigned</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">RESOLVED</div>
              <strong>Audit History</strong>
            </div>
          </div>
        </div>
      `
    },
    fieldtrack: {
      eyebrow: "CASE STUDY 04 · MOBILE & OFFLINE-FIRST UX",
      title: "FieldTrack — Smart Crop Survey & Field Inspection",
      repoUrl: "https://github.com/shashank4522/-fieldtrack-smart-crop-survey",
      problem:
        "Agricultural field officers and agronomists conduct crop surveys in rural areas with unstable or zero mobile connectivity, where standard online-only forms lose inspection data.",
      solution:
        "Engineered FieldTrack as an offline-first native Android application (Java, MVVM architecture) paired with a backend server system so field teams can capture, save, and sync surveys reliably.",
      decisions: [
        "Designed an offline-first survey capture flow that treats connectivity loss as a normal state.",
        "Separated UI state cleanly with MVVM so inspection forms remain responsive during sync.",
        "Focused on readable outdoor contrast and step-by-step field entry."
      ],
      stack: ["Android SDK", "Java", "MVVM", "Offline-First UX", "Backend Sync"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">FieldTrack · Offline Survey State Flow</strong>
            <span class="tag">Android MVVM</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.55rem;">
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">CAPTURE</div>
              <strong>Crop Form Entry</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent); font-size:0.8rem; color:var(--accent);">
              <div style="font-size:0.7rem;">LOCAL QUEUE</div>
              <strong>Saved Offline</strong>
            </div>
            <div style="padding:0.65rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.8rem;">
              <div style="color:var(--ink-faint); font-size:0.7rem;">ONLINE</div>
              <strong>Server Synced</strong>
            </div>
          </div>
        </div>
      `
    },
    foodsaver: {
      eyebrow: "CASE STUDY 05 · COMMUNITY & GEOLOCATION UX",
      title: "FoodSaver — Offline Food Donation & Geo Web App",
      repoUrl: "https://github.com/shashank4522/FoodSaver",
      problem:
        "Donors sharing surplus food need a quick, low-effort posting experience that captures pickup location accurately even when mobile connectivity drops.",
      solution:
        "Built FoodSaver with Next.js and TypeScript, combining browser Geolocation API integration inside ShareFoodForm with offline post queuing that synchronizes automatically once connectivity returns.",
      decisions: [
        "Automated location capture via the Geolocation API to minimize manual address typing.",
        "Designed resilient offline submission feedback so users know their listing is queued safely.",
        "Typed component props and form state in TypeScript for predictable UI validation."
      ],
      stack: ["Next.js", "TypeScript", "Geolocation API", "Offline Sync", "Web UX"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">FoodSaver · ShareFoodForm UX</strong>
            <span class="tag">Geolocation + Offline Queue</span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem;">
            <div style="padding:0.7rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.82rem;">
              <div style="color:var(--ink-faint); font-size:0.72rem;">AUTO-LOCATION</div>
              <strong>Geolocation API Pin</strong>
            </div>
            <div style="padding:0.7rem; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent); font-size:0.82rem; color:var(--accent);">
              <div style="font-size:0.72rem;">RESILIENCE</div>
              <strong>Syncs When Online</strong>
            </div>
          </div>
        </div>
      `
    },
    portfolio: {
      eyebrow: "CASE STUDY 06 · DESIGN SYSTEM & PERFORMANCE",
      title: "Responsive Portfolio System & UI Architecture",
      repoUrl: "https://github.com/shashank4522/-Portfolio",
      problem:
        "Technical portfolios often feel dense on mobile or ship heavy unoptimized assets that slow down first-impression review by recruiters and design leads.",
      solution:
        "Built a modular, component-driven portfolio experience using React.js, Tailwind CSS, HTML, CSS, and JavaScript—pairing clean navigation and modern UI/UX practices with lazy loading and code-splitting.",
      decisions: [
        "Designed reusable card and section primitives that adapt smoothly across mobile and desktop breakpoints.",
        "Prioritized clear visual hierarchy, smooth anchor navigation, and scannable project summaries.",
        "Applied lazy loading and code-splitting so media and secondary views don't block initial paint."
      ],
      stack: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript", "Performance"],
      mockupHtml: `
        <div style="display:grid; gap:0.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <strong style="font-size:0.95rem;">Component &amp; Breakpoint Architecture</strong>
            <span class="tag">Mobile-First + Lazy Loaded</span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem;">
            <div style="padding:0.7rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.82rem;">
              <div style="color:var(--ink-faint); font-size:0.72rem;">PATTERN</div>
              <strong>Reusable UI Components</strong>
            </div>
            <div style="padding:0.7rem; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.82rem;">
              <div style="color:var(--ink-faint); font-size:0.72rem;">OPTIMIZATION</div>
              <strong>Code-Splitting &amp; Lazy Load</strong>
            </div>
          </div>
        </div>
      `
    }
  };

  // All 12 public repositories verified from github.com/shashank4522
  const GITHUB_REPOS = [
    {
      name: "employee-management-system",
      title: "EmployeeHub – Employee Management System",
      category: "ui-web",
      language: "Python / Django / Bootstrap",
      updated: "Oct 2026",
      description: "Full-stack HR, department tracking, JWT/session auth, payroll/payslips, activity logs, and interactive workforce charts.",
      url: "https://github.com/shashank4522/employee-management-system",
      caseKey: "employeehub"
    },
    {
      name: "it-tech-support-portal",
      title: "IT Tech Support Portal",
      category: "ui-web",
      language: "React / Vite / JavaScript",
      updated: "Oct 2026",
      description: "Enterprise Technical Support & Incident Management Operations Suite built with React and Vite.",
      url: "https://github.com/shashank4522/it-tech-support-portal",
      caseKey: "supportportal"
    },
    {
      name: "-fieldtrack-smart-crop-survey",
      title: "FieldTrack – Smart Crop Survey",
      category: "apps",
      language: "Java / Android MVVM",
      updated: "Aug 2026",
      description: "Offline-first enterprise Android app and backend server engineered for agricultural field officers and crop survey teams.",
      url: "https://github.com/shashank4522/-fieldtrack-smart-crop-survey",
      caseKey: "fieldtrack"
    },
    {
      name: "docker-cicd-pipeline",
      title: "Dockerized CI/CD Pipeline",
      category: "backend",
      language: "Node.js / Docker / Actions",
      updated: "Jul 2026",
      description: "Task REST API (Node.js, Express, PostgreSQL) with multi-stage Dockerfile, Docker Compose, health checks, and GitHub Actions.",
      url: "https://github.com/shashank4522/docker-cicd-pipeline"
    },
    {
      name: "-Portfolio",
      title: "Personal Portfolio Website",
      category: "ui-web",
      language: "React / Tailwind / JS",
      updated: "Jan 2026",
      description: "Responsive personal portfolio website featuring reusable components, smooth navigation, lazy loading, and code-splitting.",
      url: "https://github.com/shashank4522/-Portfolio",
      caseKey: "portfolio"
    },
    {
      name: "java-fullstack-certificate",
      title: "Java Full Stack Certificate",
      category: "backend",
      language: "Documentation",
      updated: "Nov 2025",
      description: "Repository archiving Java Full Stack training completion credentials.",
      url: "https://github.com/shashank4522/java-fullstack-certificate"
    },
    {
      name: "NewHR",
      title: "NewHR Management Project",
      category: "backend",
      language: "Java",
      updated: "Jul 2025",
      description: "Java-based HR management system application repository.",
      url: "https://github.com/shashank4522/NewHR"
    },
    {
      name: "FoodSaver",
      title: "FoodSaver Web Application",
      category: "ui-web",
      language: "Next.js / TypeScript",
      updated: "Jul 2025",
      description: "Food sharing & donation web app using the browser Geolocation API and offline post synchronization.",
      url: "https://github.com/shashank4522/FoodSaver",
      caseKey: "foodsaver"
    },
    {
      name: "Git-Project",
      title: "Git Workflow Practice",
      category: "backend",
      language: "Git / GitHub",
      updated: "May 2025",
      description: "Version control workflow and branching practice repository.",
      url: "https://github.com/shashank4522/Git-Project"
    },
    {
      name: "PawPatrol-1",
      title: "PawPatrol – Browser AI Object Detection",
      category: "ui-web",
      language: "JavaScript / Web Camera",
      updated: "Aug 2024",
      description: "Web-based real-time camera AI object detection UI featuring an interactive AI toggle switch and frame-rate slider control.",
      url: "https://github.com/shashank4522/PawPatrol-1"
    },
    {
      name: "TimeCraft-Timetables",
      title: "TimeCraft – Timetable Generator UI",
      category: "apps",
      language: "Python Desktop UI",
      updated: "Aug 2024",
      description: "Multi-window Python desktop timetable application with custom light styling, elective windows, and Word document export.",
      url: "https://github.com/shashank4522/TimeCraft-Timetables"
    },
    {
      name: "MyBus",
      title: "MyBus – Bus Ticketing System",
      category: "ui-web",
      language: "PHP / HTML / CSS / JS / MySQL",
      updated: "Aug 2024",
      description: "Web-based bus ticket booking platform built with responsive booking interfaces and database-backed CRUD operations.",
      url: "https://github.com/shashank4522/MyBus",
      caseKey: "mybus"
    }
  ];

  // DOM references
  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const scrollProgress = document.getElementById("scrollProgress");
  const roleCycleText = document.getElementById("roleCycleText");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const gridToggle = document.getElementById("gridToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const heroPreviewStage = document.getElementById("heroPreviewStage");
  const protoTabs = document.querySelectorAll("[data-proto]");
  const heroModeButtons = document.querySelectorAll("[data-hero-mode]");
  const compareViewport = document.getElementById("compareViewport");
  const compareSlider = document.getElementById("compareSlider");
  const filterButtons = document.querySelectorAll(".filter-pill[data-filter]");
  const caseCards = document.querySelectorAll(".case-card");
  const repoGrid = document.getElementById("repoGrid");
  const repoFilterButtons = document.querySelectorAll("[data-repo-filter]");
  const repoSearchInput = document.getElementById("repoSearch");
  const accentPickButtons = document.querySelectorAll("[data-accent-pick]");
  const caseModal = document.getElementById("caseModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModal");
  const cmdModal = document.getElementById("cmdModal");
  const cmdOpenBtn = document.getElementById("cmdOpenBtn");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const toastEl = document.getElementById("toast");
  const yearNowEl = document.getElementById("yearNow");

  let lastFocusedTrigger = null;
  let toastTimer = null;
  let activeRepoFilter = "all";
  let activeRepoQuery = "";
  let activeProto = "mybus";
  let selectedSeats = new Set(["A2", "A3"]);
  let activeDept = "all";

  if (yearNowEl) {
    yearNowEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2200);
  }

  // Copy helper
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(`Copied ${label || text}`);
    } catch {
      showToast(`Copy failed — ${text}`);
    }
  }

  // Scroll progress bar
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    scrollProgress.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Role rotator pill
  const ROLES = [
    "UI/UX Designer · Responsive Interfaces",
    "Frontend Developer · React & Vanilla JS",
    "Design Systems · Wireframes to Code",
    "Product Thinker · Offline & Dashboard UX"
  ];
  let roleIdx = 0;
  if (roleCycleText) {
    window.setInterval(() => {
      roleIdx = (roleIdx + 1) % ROLES.length;
      roleCycleText.textContent = ROLES[roleIdx];
    }, 3200);
  }

  // Theme & Accent initialization
  function applyTheme(theme) {
    const isDark = theme === "dark";
    htmlEl.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(isDark));
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "◐";
    try {
      localStorage.setItem("sp_portfolio_theme", isDark ? "dark" : "light");
    } catch {
      // ignore
    }
  }

  function applyAccent(accent) {
    const valid = ["cobalt", "violet", "emerald", "coral"].includes(accent) ? accent : "cobalt";
    htmlEl.setAttribute("data-accent", valid);
    accentPickButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-accent-pick") === valid);
    });
    try {
      localStorage.setItem("sp_portfolio_accent", valid);
    } catch {
      // ignore
    }
  }

  try {
    const savedTheme = localStorage.getItem("sp_portfolio_theme");
    if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
    const savedAccent = localStorage.getItem("sp_portfolio_accent");
    if (savedAccent) applyAccent(savedAccent);
  } catch {
    // defaults
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  accentPickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pick = btn.getAttribute("data-accent-pick");
      applyAccent(pick);
      showToast(`Accent theme switched to ${pick}`);
    });
  });

  // 12-column layout grid toggle
  if (gridToggle) {
    gridToggle.addEventListener("click", () => {
      const active = bodyEl.classList.toggle("show-grid");
      gridToggle.setAttribute("aria-pressed", String(active));
      showToast(active ? "12-column layout grid enabled" : "12-column layout grid hidden");
    });
  }

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll-spy active nav & scroll reveal animations
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    if (sections.length && navAnchors.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navAnchors.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Cursor spotlight hover effect on cards
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Interactive Hero Prototype Renderer
  const DEPT_DATA = {
    all: { staff: 142, depts: "08", ready: "98%", clarity: 92, speed: 88 },
    eng: { staff: 64, depts: "03", ready: "100%", clarity: 95, speed: 94 },
    design: { staff: 24, depts: "02", ready: "96%", clarity: 97, speed: 90 },
    ops: { staff: 54, depts: "03", ready: "94%", clarity: 89, speed: 85 }
  };

  function renderHeroPrototype() {
    if (!heroPreviewStage) return;

    if (activeProto === "mybus") {
      const seats = [
        { id: "A1", booked: true },
        { id: "A2", booked: false },
        { id: "A3", booked: false },
        { id: "A4", booked: false },
        { id: "B1", booked: false },
        { id: "B2", booked: true },
        { id: "B3", booked: false },
        { id: "B4", booked: false }
      ];

      const count = selectedSeats.size;
      const seatList = count ? Array.from(selectedSeats).sort().join(", ") : "None";
      const totalFare = count * 450;

      heroPreviewStage.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div>
            <strong style="font-size:0.92rem; display:block;">MyBus Seat Picker (Click Seats)</strong>
            <span style="font-size:0.74rem; color:var(--ink-faint);">Udupi → Bengaluru · ₹450 / seat</span>
          </div>
          <span class="tag" style="background:var(--accent-soft); color:var(--accent);">Interactive Demo</span>
        </div>

        <div class="seat-grid" role="group" aria-label="Interactive bus seat map">
          ${seats
            .map((s) => {
              const isSel = selectedSeats.has(s.id);
              return `<button type="button" class="seat-btn ${isSel ? "selected" : ""}" data-seat="${s.id}" ${s.booked ? "disabled" : ""} aria-pressed="${isSel}">${s.id}</button>`;
            })
            .join("")}
        </div>

        <div class="proto-footer-bar">
          <div>
            <span style="color:var(--ink-faint); font-size:0.74rem; display:block;">Selected: ${seatList}</span>
            <strong>Total: ₹${totalFare}</strong>
          </div>
          <button type="button" id="protoBookBtn" class="dept-pill active" style="padding:0.42rem 0.9rem; font-size:0.78rem;">
            ${count ? `Confirm (${count}) →` : "Pick a seat"}
          </button>
        </div>
      `;

      heroPreviewStage.querySelectorAll("[data-seat]").forEach((seatBtn) => {
        seatBtn.addEventListener("click", () => {
          const seatId = seatBtn.getAttribute("data-seat");
          if (selectedSeats.has(seatId)) {
            selectedSeats.delete(seatId);
          } else {
            selectedSeats.add(seatId);
          }
          renderHeroPrototype();
        });
      });

      const bookBtn = document.getElementById("protoBookBtn");
      if (bookBtn) {
        bookBtn.addEventListener("click", () => {
          if (!selectedSeats.size) {
            showToast("Select at least one seat in the prototype");
            return;
          }
          showToast(`Prototype: Reserved ${Array.from(selectedSeats).sort().join(", ")} (₹${selectedSeats.size * 450})`);
        });
      }
      return;
    }

    // EmployeeHub Interactive Dashboard Prototype
    const d = DEPT_DATA[activeDept] || DEPT_DATA.all;
    heroPreviewStage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <strong style="font-size:0.92rem;">Workforce Overview (Filter Dept)</strong>
        <div class="dept-pills" role="group" aria-label="Filter department metrics">
          <button type="button" class="dept-pill ${activeDept === "all" ? "active" : ""}" data-dept="all">All</button>
          <button type="button" class="dept-pill ${activeDept === "eng" ? "active" : ""}" data-dept="eng">Eng</button>
          <button type="button" class="dept-pill ${activeDept === "design" ? "active" : ""}" data-dept="design">UI/UX</button>
          <button type="button" class="dept-pill ${activeDept === "ops" ? "active" : ""}" data-dept="ops">Ops</button>
        </div>
      </div>

      <div class="mini-stats">
        <div class="mini-stat-box">
          <small>Active Staff</small>
          <strong>${d.staff}</strong>
        </div>
        <div class="mini-stat-box">
          <small>Teams</small>
          <strong>${d.depts}</strong>
        </div>
        <div class="mini-stat-box">
          <small>Payroll Ready</small>
          <strong>${d.ready}</strong>
        </div>
      </div>

      <div class="mini-bar-group">
        <div class="mini-bar-row">
          <span>Clarity</span>
          <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${d.clarity}%;"></div></div>
        </div>
        <div class="mini-bar-row">
          <span>Speed</span>
          <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${d.speed}%; background:var(--accent-warm);"></div></div>
        </div>
      </div>
    `;

    heroPreviewStage.querySelectorAll("[data-dept]").forEach((deptBtn) => {
      deptBtn.addEventListener("click", () => {
        activeDept = deptBtn.getAttribute("data-dept") || "all";
        renderHeroPrototype();
      });
    });
  }

  protoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeProto = tab.getAttribute("data-proto") || "mybus";
      protoTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });
      renderHeroPrototype();
    });
  });

  heroModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-hero-mode");
      heroModeButtons.forEach((b) => b.classList.toggle("active", b === btn));
      if (heroPreviewStage) {
        heroPreviewStage.classList.toggle("wireframe", mode === "wireframe");
      }
    });
  });

  renderHeroPrototype();

  // Before / After UX Comparison Slider
  if (compareViewport && compareSlider) {
    compareSlider.addEventListener("input", () => {
      compareViewport.style.setProperty("--split", `${compareSlider.value}%`);
    });
  }

  // Featured case study filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      caseCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.style.display = visible ? "flex" : "none";
      });
    });
  });

  // Render GitHub Repositories Archive
  function renderRepos() {
    if (!repoGrid) return;
    const query = activeRepoQuery.trim().toLowerCase();

    const filtered = GITHUB_REPOS.filter((repo) => {
      const matchCat = activeRepoFilter === "all" || repo.category === activeRepoFilter;
      const haystack = `${repo.name} ${repo.title} ${repo.language} ${repo.description}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchQuery;
    });

    if (!filtered.length) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "modal-box";
      emptyBox.style.gridColumn = "1 / -1";
      const emptyMsg = document.createElement("p");
      emptyMsg.textContent = `No repositories match "${activeRepoQuery.trim()}". Try clearing the search filter.`;
      emptyBox.appendChild(emptyMsg);
      repoGrid.replaceChildren(emptyBox);
      return;
    }

    repoGrid.innerHTML = filtered
      .map(
        (repo) => `
        <article class="repo-card spotlight-card">
          <div>
            <div class="repo-top">
              <h3 class="repo-name">${repo.title}</h3>
              <span class="repo-lang">${repo.language}</span>
            </div>
            <p class="repo-desc">${repo.description}</p>
          </div>
          <div class="repo-bottom">
            <span>Updated ${repo.updated}</span>
            <div style="display:flex; gap:0.5rem; align-items:center;">
              ${repo.caseKey ? `<button type="button" class="text-link open-case-dynamic" data-case="${repo.caseKey}" style="font-size:0.78rem;">Case Study</button>` : ""}
              <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="repo-ext-link">View Repo ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    repoGrid.querySelectorAll(".open-case-dynamic").forEach((btn) => {
      btn.addEventListener("click", () => {
        openCaseModal(btn.getAttribute("data-case"), btn);
      });
    });

    repoGrid.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  repoFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRepoFilter = btn.getAttribute("data-repo-filter") || "all";
      repoFilterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderRepos();
    });
  });

  if (repoSearchInput) {
    repoSearchInput.addEventListener("input", (event) => {
      activeRepoQuery = event.target.value || "";
      renderRepos();
    });
  }

  renderRepos();

  // Case study modal open/close
  function openCaseModal(key, triggerEl) {
    const data = CASE_STUDIES[key];
    if (!data || !caseModal) return;

    lastFocusedTrigger = triggerEl || null;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;

    const decisionsHtml = data.decisions.map((item) => `<li>${item}</li>`).join("");
    const stackHtml = data.stack.map((tech) => `<span class="tag">${tech}</span>`).join("");

    modalBody.innerHTML = `
      <div class="modal-mockup">
        <div class="mockup-toolbar">
          <span class="canvas-label">INTERACTIVE SPEC PREVIEW</span>
          <div class="mode-switch" role="group" aria-label="Case mockup fidelity">
            <button type="button" class="active" data-modal-mode="hifi">UI</button>
            <button type="button" data-modal-mode="wireframe">Wireframe</button>
          </div>
        </div>
        <div class="mockup-canvas" id="modalMockupCanvas">
          ${data.mockupHtml}
        </div>
      </div>

      <div class="modal-columns">
        <div class="modal-box">
          <h4>User Problem</h4>
          <p>${data.problem}</p>
        </div>
        <div class="modal-box">
          <h4>UX &amp; Implementation</h4>
          <p>${data.solution}</p>
        </div>
      </div>

      <div class="modal-box">
        <h4>Key Design &amp; Engineering Decisions</h4>
        <ul>${decisionsHtml}</ul>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <div class="tag-row">${stackHtml}</div>
        ${data.repoUrl ? `<a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:0.55rem 1rem; font-size:0.84rem;">Open GitHub Repo ↗</a>` : ""}
      </div>
    `;

    const mockupCanvas = document.getElementById("modalMockupCanvas");
    modalBody.querySelectorAll("[data-modal-mode]").forEach((modeBtn) => {
      modeBtn.addEventListener("click", () => {
        const mode = modeBtn.getAttribute("data-modal-mode");
        modalBody.querySelectorAll("[data-modal-mode]").forEach((b) => b.classList.toggle("active", b === modeBtn));
        if (mockupCanvas) {
          mockupCanvas.classList.toggle("wireframe", mode === "wireframe");
        }
      });
    });

    caseModal.classList.add("open");
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeCaseModal() {
    if (!caseModal) return;
    caseModal.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll(".open-case").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCaseModal(btn.getAttribute("data-case"), btn);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeCaseModal);
  }

  if (caseModal) {
    caseModal.addEventListener("click", (event) => {
      if (event.target === caseModal) closeCaseModal();
    });
  }

  // Command Palette (Ctrl+K)
  const COMMANDS = [
    { label: "Jump to Case Studies", hint: "#work", run: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to UX Before/After Redesign", hint: "#ux-compare", run: () => document.getElementById("ux-compare")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to All 12 GitHub Repos", hint: "#github-repos", run: () => document.getElementById("github-repos")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Theme Lab & Tokens", hint: "#design-system", run: () => document.getElementById("design-system")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Open Case Study: MyBus", hint: "Modal", run: () => openCaseModal("mybus") },
    { label: "Open Case Study: EmployeeHub", hint: "Modal", run: () => openCaseModal("employeehub") },
    { label: "Open Case Study: IT Tech Support Portal", hint: "Modal", run: () => openCaseModal("supportportal") },
    { label: "Open Case Study: FieldTrack", hint: "Modal", run: () => openCaseModal("fieldtrack") },
    { label: "Toggle Dark / Light Theme", hint: "Theme", run: () => themeToggle?.click() },
    { label: "Toggle 12-Column Layout Grid", hint: "Grid", run: () => gridToggle?.click() },
    { label: "Copy Contact Email", hint: "Clipboard", run: () => copyText("shashankapoojary22@gmail.com", "email") }
  ];

  function renderCmdList(filterText = "") {
    if (!cmdList) return;
    const q = filterText.trim().toLowerCase();
    const items = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdList.replaceChildren();

    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item";
      const labelSpan = document.createElement("span");
      labelSpan.textContent = item.label;
      const hintEl = document.createElement("small");
      hintEl.textContent = item.hint;
      btn.append(labelSpan, hintEl);
      btn.addEventListener("click", () => {
        closeCmdModal();
        item.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (cmdInput) {
      cmdInput.value = "";
      renderCmdList("");
      cmdInput.focus();
    }
  }

  function closeCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (cmdOpenBtn) {
    cmdOpenBtn.addEventListener("click", openCmdModal);
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => renderCmdList(e.target.value));
  }
  if (cmdModal) {
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeCmdModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdModal && cmdModal.classList.contains("open")) {
        closeCmdModal();
      } else {
        openCmdModal();
      }
      return;
    }
    if (event.key === "Escape") {
      if (caseModal && caseModal.classList.contains("open")) closeCaseModal();
      if (cmdModal && cmdModal.classList.contains("open")) closeCmdModal();
    }
  });

  // Copy buttons (email + color swatches)
  const copyEmailHero = document.getElementById("copyEmailHero");
  const copyEmailFooter = document.getElementById("copyEmailFooter");
  if (copyEmailHero) {
    copyEmailHero.addEventListener("click", () => copyText("shashankapoojary22@gmail.com", "email"));
  }
  if (copyEmailFooter) {
    copyEmailFooter.addEventListener("click", () => copyText("shashankapoojary22@gmail.com", "email"));
  }

  document.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", () => {
      const value = el.getAttribute("data-copy");
      if (value) copyText(value, value);
    });
  });
})();
