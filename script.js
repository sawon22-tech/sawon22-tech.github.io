
/* ==========================================
   SAWON BAIDYA — PREMIUM PORTFOLIO JS
   ========================================== */

(() => {
  "use strict";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  // ==========================================
  // 1. THEME SWITCHER
  // ==========================================

  const themeToggle = $("#themeToggle");

  const savedTheme = localStorage.getItem("sawon-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }

  function updateThemeIcon() {
    const light =
      document.documentElement.dataset.theme === "light";

    const icon = $(".theme-icon");

    if (icon) icon.textContent = light ? "☾" : "☼";

    themeToggle?.setAttribute(
      "aria-label",
      light ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "light"
        ? "dark"
        : "light";

    document.documentElement.dataset.theme = next;

    localStorage.setItem("sawon-theme", next);

    updateThemeIcon();
  });


  // ==========================================
  // 2. MOBILE NAVIGATION
  // ==========================================

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  });

  $$("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");

      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });


  // ==========================================
  // 3. HERO TYPING ANIMATION
  // ==========================================

  const roles = [
    "Artificial Intelligence",
    "Modern Technology",
    "Digital Innovation",
    "Computer Systems"
  ];

  const roleElement = $("#roleText");

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    if (!roleElement) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const word = roles[roleIndex];

    charIndex += deleting ? -1 : 1;

    roleElement.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 85;

    if (charIndex <= 0) {
      deleting = false;

      roleIndex = (roleIndex + 1) % roles.length;

      delay = 350;
    }

    else if (charIndex >= roles[roleIndex].length) {
      deleting = true;

      delay = 1500;
    }

    setTimeout(typeRole, delay);
  }

  if (roleElement) {
    setTimeout(typeRole, 1800);
  }


  // ==========================================
  // 4. LIVE BANGLADESH CLOCK
  // ==========================================

  const timeNode = $("#clockTime");
  const dateNode = $("#clockDate");

  function updateClock() {

    const now = new Date();

    const timeParts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).formatToParts(now);

    const get = type =>
      timeParts.find(part => part.type === type)?.value || "00";

    if (timeNode) {
      timeNode.innerHTML =
        `${get("hour")}:${get("minute")}<span>:${get("second")}</span>`;
    }

    if (dateNode) {
      dateNode.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
    }
  }

  updateClock();

  setInterval(updateClock, 1000);


  // ==========================================
  // 5. LIVE CALENDAR
  // ==========================================

  const calendarDays = $("#calendarDays");
  const calendarTitle = $("#calendarTitle");

  const todayParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(new Date());

  const getDatePart = type =>
    Number(todayParts.find(item => item.type === type)?.value);

  const today = {
    year: getDatePart("year"),
    month: getDatePart("month") - 1,
    day: getDatePart("day")
  };

  let viewYear = today.year;
  let viewMonth = today.month;

  let selectedDate = { ...today };

  function renderCalendar() {

    if (!calendarDays || !calendarTitle) return;

    const firstDay =
      new Date(viewYear, viewMonth, 1).getDay();

    const daysInMonth =
      new Date(viewYear, viewMonth + 1, 0).getDate();

    const previousMonthDays =
      new Date(viewYear, viewMonth, 0).getDate();

    calendarTitle.textContent =
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric"
      }).format(new Date(viewYear, viewMonth, 1));

    const cells = [];

    for (let i = 0; i < 42; i++) {

      let day;
      let month = viewMonth;
      let year = viewYear;

      let other = false;

      if (i < firstDay) {

        day = previousMonthDays - firstDay + i + 1;

        month--;

        other = true;

      } else if (i >= firstDay + daysInMonth) {

        day = i - firstDay - daysInMonth + 1;

        month++;

        other = true;

      } else {

        day = i - firstDay + 1;

      }

      if (month < 0) {
        month = 11;
        year--;
      }

      if (month > 11) {
        month = 0;
        year++;
      }

      const isToday =
        year === today.year &&
        month === today.month &&
        day === today.day;

      const isSelected =
        year === selectedDate.year &&
        month === selectedDate.month &&
        day === selectedDate.day;

      cells.push(`
        <button
          class="calendar-day
          ${other ? "other-month" : ""}
          ${isToday ? "today" : ""}
          ${isSelected ? "selected" : ""}"
          data-year="${year}"
          data-month="${month}"
          data-day="${day}"
          ${other ? 'data-other="true"' : ""}
        >
          ${day}
        </button>
      `);
    }

    calendarDays.innerHTML = cells.join("");
  }

  $("#prevMonth")?.addEventListener("click", () => {

    viewMonth--;

    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear--;
    }

    renderCalendar();
  });

  $("#nextMonth")?.addEventListener("click", () => {

    viewMonth++;

    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear++;
    }

    renderCalendar();
  });

  $("#todayButton")?.addEventListener("click", () => {

    viewYear = today.year;
    viewMonth = today.month;

    selectedDate = { ...today };

    renderCalendar();
  });

  calendarDays?.addEventListener("click", event => {

    const button = event.target.closest(".calendar-day");

    if (!button) return;

    selectedDate = {
      year: Number(button.dataset.year),
      month: Number(button.dataset.month),
      day: Number(button.dataset.day)
    };

    if (button.dataset.other) {

      viewYear = selectedDate.year;
      viewMonth = selectedDate.month;

    }

    renderCalendar();
  });

  renderCalendar();


  // ==========================================
  // 6. GITHUB LIVE PROFILE
  // ==========================================

  async function loadGitHub() {

    const status = $("#githubStatus");

    try {

      const response = await fetch(
        "https://api.github.com/users/sawon22-tech",
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      );

      if (!response.ok) {
        throw new Error("GitHub API unavailable");
      }

      const user = await response.json();

      $("#repoCount").textContent =
        user.public_repos ?? "—";

      $("#followerCount").textContent =
        user.followers ?? "—";

      $("#followingCount").textContent =
        user.following ?? "—";

      const reposResponse = await fetch(
        "https://api.github.com/users/sawon22-tech/repos?per_page=100&sort=updated",
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      );

      if (reposResponse.ok) {

        const repos = await reposResponse.json();

        const totalStars = repos.reduce(
          (total, repo) =>
            total + (repo.stargazers_count || 0),
          0
        );

        $("#starCount").textContent = totalStars;

      } else {

        $("#starCount").textContent = "—";

      }

      if (status) {
        status.textContent =
          "Live public data · github.com/sawon22-tech";
      }

    } catch (error) {

      if (status) {
        status.textContent =
          "GitHub stats temporarily unavailable. Visit the profile directly.";
      }

    }
  }

  loadGitHub();


  // ==========================================
  // 7. PROJECT FILTER
  // ==========================================

  $$(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      $$(".filter-btn").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      const filter = button.dataset.filter;

      $$(".project-card").forEach(card => {

        card.hidden =
          filter !== "all" &&
          card.dataset.category !== filter;

      });

    });

  });


  // ==========================================
  // 8. CONTACT FORM
  // ==========================================

  $("#contactForm")?.addEventListener("submit", event => {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = String(data.get("name")).trim();

    const email = String(data.get("email")).trim();

    const subject = String(data.get("subject")).trim();

    const message = String(data.get("message")).trim();

    const body =
      `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto =
      `mailto:sawonbaidya87@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    $("#formFeedback").textContent =
      "Opening your email application…";

    window.location.href = mailto;

  });


  // ==========================================
  // 9. SCROLL PROGRESS
  // ==========================================

  const progress = $("#scrollProgress");

  const backTop = $("#backTop");

  const navLinks = $$("#mainNav a");

  const sections = navLinks
    .map(link => $(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {

    const max =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const amount =
      max > 0
        ? (window.scrollY / max) * 100
        : 0;

    if (progress) {
      progress.style.width = `${amount}%`;
    }

    backTop?.classList.toggle(
      "visible",
      window.scrollY > 500
    );

    let current = "";

    sections.forEach(section => {

      if (window.scrollY >= section.offsetTop - 160) {
        current = section.id;
      }

    });

    navLinks.forEach(link => {

      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );

    });

  }

  window.addEventListener(
    "scroll",
    onScroll,
    { passive: true }
  );

  onScroll();


  // ==========================================
  // 10. BACK TO TOP
  // ==========================================

  backTop?.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  // ==========================================
  // 11. SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealItems = $$(".reveal");

  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("is-visible");
    });

  }


  // ==========================================
  // 12. AUTOMATIC FOOTER YEAR
  // ==========================================

  const yearNode = $("#yearNow");

  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  console.log(
    "%c SAWON BAIDYA | PORTFOLIO LOADED ",
    "background:#101c32;color:#75e4ff;padding:10px;font-weight:bold;"
  );

})();
