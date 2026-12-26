
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);

  // =====================================
  // 1. TOAST NOTIFICATION
  // =====================================
  function showToast(message) {
    const toast = $("#siteToast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  // =====================================
  // 2. GITHUB LIVE STATISTICS
  // =====================================
  async function loadGitHub() {
    const username = "sawon22-tech";
    const status = $("#githubStatus");

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) throw new Error("GitHub API unavailable");

      const user = await response.json();

      $("#githubName").textContent = user.name || username;
      $("#githubBio").textContent =
        user.bio || "Technology enthusiast and developer.";

      $("#githubAvatar").src = user.avatar_url;
      $("#repoCount").textContent = user.public_repos;
      $("#followerCount").textContent = user.followers;
      $("#followingCount").textContent = user.following;

      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100`
      );

      if (!repoResponse.ok) throw new Error("Repository data unavailable");

      const repos = await repoResponse.json();

      const stars = repos.reduce(
        (total, repo) => total + repo.stargazers_count,
        0
      );

      $("#starCount").textContent = stars;

      if (status) {
        status.textContent = "GitHub profile successfully connected.";
      }

    } catch (error) {
      console.error("GitHub error:", error);

      if (status) {
        status.textContent =
          "Unable to load GitHub statistics. Please try again later.";
      }
    }
  }

  loadGitHub();

  // =====================================
  
 
// =====================================
// 3. TECHNOLOGY GLOBE
// =====================================
(() => {
  const container = document.getElementById("techGlobe");
  if (!container) return;

  container.innerHTML = "";

  const canvas = document.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "400px";
  canvas.style.display = "block";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    container.textContent = "Globe could not be loaded.";
    return;
  }

  let angle = 0;
  let zoom = 1;
  let dragging = false;
  let lastX = 0;

  function resize() {
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = 400 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const w = canvas.clientWidth;
    const h = 400;

    ctx.clearRect(0, 0, w, h);

    const radius = Math.min(w * 0.35, 170) * zoom;
    const cx = w / 2;
    const cy = h / 2;

    ctx.strokeStyle = "rgba(40,160,255,0.35)";
    ctx.lineWidth = 1;

    for (let lat = -60; lat <= 60; lat += 30) {
      const y = Math.sin(lat * Math.PI / 180) * radius;
      const rx = Math.cos(lat * Math.PI / 180) * radius;

      ctx.beginPath();
      ctx.ellipse(cx, cy - y, rx, radius * 0.18, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let lon = 0; lon < 180; lon += 30) {
      ctx.beginPath();
      ctx.ellipse(
        cx, cy, radius * Math.abs(Math.cos(lon * Math.PI / 180)),
        radius, 0, 0, Math.PI * 2
      );
      ctx.stroke();
    }

    for (let i = 0; i < 180; i++) {
      const lat = Math.acos(2 * Math.random() - 1);
      const lon = Math.random() * Math.PI * 2 + angle;

      const x = cx + radius * Math.sin(lat) * Math.cos(lon);
      const y = cy + radius * Math.cos(lat);

      if (Math.cos(lon - angle) < -0.15) continue;

      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "#39aaff";
      ctx.fill();
    }

    angle += dragging ? 0 : 0.004;
    requestAnimationFrame(draw);
  }

  canvas.addEventListener("pointerdown", e => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    angle += (e.clientX - lastX) * 0.01;
    lastX = e.clientX;
  });

  canvas.addEventListener("pointerup", () => dragging = false);
  canvas.addEventListener("pointercancel", () => dragging = false);

  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    zoom = Math.max(0.7, Math.min(1.5, zoom - e.deltaY * 0.001));
  }, { passive: false });

  resize();
  window.addEventListener("resize", resize);
  draw();
})(); // Globe বন্ধ

})(); // Main script বন্ধ
