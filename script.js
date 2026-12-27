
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

// =====================================
// 3. REALISTIC 3D TECHNOLOGY GLOBE
// =====================================

const container = document.getElementById("techGlobe");

if (container && typeof Globe !== "undefined") {

  container.innerHTML = "";

  const earth = Globe()(container)
    .globeImageUrl(
      "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
    )
    .bumpImageUrl(
      "https://unpkg.com/three-globe/example/img/earth-topology.png"
    )
    .backgroundColor("rgba(0,0,0,0)")
    .showAtmosphere(true)
    .atmosphereColor("#36aaff")
    .atmosphereAltitude(0.18)

    // Glowing connection points
    .pointsData([
      { lat: 23.81, lng: 90.41, name: "Dhaka" },
      { lat: 40.71, lng: -74.00, name: "New York" },
      { lat: 51.50, lng: -0.12, name: "London" },
      { lat: 35.67, lng: 139.65, name: "Tokyo" },
      { lat: 1.35, lng: 103.81, name: "Singapore" },
      { lat: 28.61, lng: 77.20, name: "Delhi" },
      { lat: -33.86, lng: 151.20, name: "Sydney" },
      { lat: 37.77, lng: -122.41, name: "San Francisco" }
    ])
    .pointLat("lat")
    .pointLng("lng")
    .pointColor(() => "#42c8ff")
    .pointAltitude(0.02)
    .pointRadius(0.45)
    .pointsMerge(true)

    // Global network connections
    .arcsData([
      { startLat: 23.81, startLng: 90.41, endLat: 51.50, endLng: -0.12 },
      { startLat: 23.81, startLng: 90.41, endLat: 35.67, endLng: 139.65 },
      { startLat: 23.81, startLng: 90.41, endLat: 40.71, endLng: -74.00 },
      { startLat: 51.50, startLng: -0.12, endLat: 37.77, endLng: -122.41 },
      { startLat: 1.35, startLng: 103.81, endLat: -33.86, endLng: 151.20 },
      { startLat: 28.61, startLng: 77.20, endLat: 1.35, endLng: 103.81 }
    ])
    .arcColor(() => ["#35cfff", "#8a65ff"])
    .arcAltitude(0.25)
    .arcStroke(0.7)
    .arcDashLength(0.45)
    .arcDashGap(0.25)
    .arcDashAnimateTime(1800);

  // Globe size
  function resizeEarth() {
    const width = container.clientWidth;
    earth.width(width);
    earth.height(400);
  }

  resizeEarth();
  window.addEventListener("resize", resizeEarth);

  // Automatic realistic rotation
  earth.pointOfView({
    lat: 20,
    lng: 0,
    altitude: 2.2
  }, 0);

  const controls = earth.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  controls.enableZoom = true;
  controls.enablePan = false;

  earth.renderer().setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 2)
  );

} else if (container) {
  container.textContent = "3D Globe library could not be loaded.";
}
// =====================================

// =====================================
// BANGLADESH LIVE CLOCK - FIXED
// =====================================

function startBangladeshClock() {
    const timeElement = document.getElementById("liveTime");
    const dateElement = document.getElementById("liveDate");

    if (!timeElement || !dateElement) {
        console.error("Clock elements not found! Check HTML IDs.");
        return;
    }

    function updateClock() {
        const now = new Date();

        try {
            timeElement.innerText = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Dhaka",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            }).format(now);

            dateElement.innerText = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Dhaka",
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }).format(now);

        } catch (error) {
            console.error("Clock error:", error);
        }
    }

    updateClock();

    if (window.bdClockInterval) {
        clearInterval(window.bdClockInterval);
    }

    window.bdClockInterval = setInterval(updateClock, 1000);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startBangladeshClock);
} else {
    startBangladeshClock();
}
