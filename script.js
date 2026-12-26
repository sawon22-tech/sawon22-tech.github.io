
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
  
 
   if (window.THREE) {
  createGlobe();
} else {
  window.addEventListener("load", createGlobe);
}
