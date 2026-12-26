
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
  // 3. INTERACTIVE 3D TECHNOLOGY GLOBE
  // =====================================
  function createGlobe() {
    const container = $("#techGlobe");

    if (!container || !window.THREE) {
      if (container) {
        container.textContent = "3D Globe could not be loaded.";
      }
      return;
    }

    if (container.dataset.initialized === "true") return;
    container.dataset.initialized = "true";

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      1000
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const geometry = new THREE.SphereGeometry(1.65, 48, 48);

    const material = new THREE.MeshPhongMaterial({
      color: 0x102b50,
      emissive: 0x07172d,
      shininess: 30,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });

    const globe = new THREE.Mesh(geometry, material);
    globeGroup.add(globe);

    const points = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < 700; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      const x = 1.67 * Math.sin(phi) * Math.cos(theta);
      const y = 1.67 * Math.sin(phi) * Math.sin(theta);
      const z = 1.67 * Math.cos(phi);

      positions.push(x, y, z);
    }

    points.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const pointMaterial = new THREE.PointsMaterial({
      color: 0x36d9ff,
      size: 0.018
    });

    const stars = new THREE.Points(points, pointMaterial);
    globeGroup.add(stars);

    scene.add(new THREE.AmbientLight(0xffffff, 1));

    const light = new THREE.PointLight(0x36d9ff, 3);
    light.position.set(3, 3, 4);
    scene.add(light);

    function resize() {
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 350;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    }

    resize();

    window.addEventListener("resize", resize);

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let rotationX = 0;
    let rotationY = 0;
    let zoom = 5;

    renderer.domElement.addEventListener("pointerdown", (event) => {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    });

    renderer.domElement.addEventListener("pointermove", (event) => {
      if (!dragging) return;

      const dx = event.clientX - previousX;
      const dy = event.clientY - previousY;

      rotationY += dx * 0.006;
      rotationX += dy * 0.006;

      previousX = event.clientX;
      previousY = event.clientY;
    });

    renderer.domElement.addEventListener("pointerup", () => {
      dragging = false;
    });

    renderer.domElement.addEventListener("pointercancel", () => {
      dragging = false;
    });

    renderer.domElement.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        zoom += event.deltaY * 0.003;
        zoom = Math.max(3, Math.min(8, zoom));
      },
      { passive: false }
    );

    function animate() {
      requestAnimationFrame(animate);

      if (!dragging) rotationY += 0.0015;

      globeGroup.rotation.y = rotationY;
      globeGroup.rotation.x = rotationX;

      camera.position.z += (zoom - camera.position.z) * 0.08;

      renderer.render(scene, camera);
    }

    animate();
  }

  if (window.THREE) {
    createGlobe();
  } else {
    window.addEventListener("load", createGlobe);
  }

  // =====================================
  // 4. INTERACTIVE TERMINAL
  // =====================================
  const terminalForm = $("#terminalForm");
  const terminalInput = $("#terminalInput");
  const terminalOutput = $("#terminalOutput");

  const commands = {
    help: `
      <p>Available commands:</p>
      <p class="terminal-success">about · skills · projects · education · contact · github · clear · date</p>
    `,

    about: `
      <p class="terminal-success">About Sawon Baidya</p>
      <p>Electrical and Electronic Engineering graduate from AKMU, Dhaka.</p>
      <p>Interested in Artificial Intelligence and modern technology.</p>
    `,

    skills: `
      <p class="terminal-success">Skills & Interests</p>
      <p>• Electrical Engineering</p>
      <p>• Electronics & Circuits</p>
      <p>• Artificial Intelligence</p>
      <p>• HTML, CSS & JavaScript</p>
      <p>• Microsoft Office</p>
    `,

    projects: `
      <p class="terminal-success">Projects</p>
      <p>• Personal Portfolio Website</p>
      <p>• AI Exploration</p>
      <p>More projects coming soon.</p>
    `,

    education: `
      <p class="terminal-success">Education</p>
      <p>BSc in Electrical & Electronic Engineering.</p>
      <p>AKMU, Dhaka, Bangladesh.</p>
    `,

    contact: `
      <p class="terminal-success">Contact Information</p>
      <p>Email: sawonbaidya87@gmail.com</p>
      <p>GitHub: github.com/sawon22-tech</p>
    `,

    github: `
      <p class="terminal-success">GitHub Profile</p>
      <p>github.com/sawon22-tech</p>
    `,

    date: `
      <p>${new Date().toLocaleString()}</p>
    `
  };

  function runCommand(command) {
    if (!terminalOutput) return;

    const value = command.trim().toLowerCase();

    if (!value) return;

    const inputLine = document.createElement("p");
    inputLine.className = "terminal-command";
    inputLine.textContent = "sawon@portfolio:~$ " + value;

    terminalOutput.appendChild(inputLine);

    if (value === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }

    const result = document.createElement("div");

    result.innerHTML = commands[value] ||
      `<p class="terminal-error">Command not found: ${escapeHTML(value)}. Type help to see commands.</p>`;

    terminalOutput.appendChild(result);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  if (terminalForm) {
    terminalForm.addEventListener("submit", (event) => {
      event.preventDefault();

      runCommand(terminalInput.value);
      terminalInput.value = "";
    });
  }

  $("#terminalClear")?.addEventListener("click", () => {
    if (terminalOutput) terminalOutput.innerHTML = "";
  });

  document.querySelectorAll("[data-command]").forEach(button => {
    button.addEventListener("click", () => {
      runCommand(button.dataset.command);
    });
  });

  // =====================================
  // 5. PERSONAL AI-STYLE ASSISTANT
  // =====================================
  const launcher = $("#assistantLauncher");
  const assistantPanel = $("#assistantPanel");
  const assistantClose = $("#assistantClose");
  const assistantForm = $("#assistantForm");
  const assistantInput = $("#assistantInput");
  const assistantMessages = $("#assistantMessages");

  function toggleAssistant(open) {
    if (!assistantPanel || !launcher) return;

    assistantPanel.classList.toggle("open", open);
    assistantPanel.setAttribute("aria-hidden", String(!open));
    launcher.setAttribute("aria-expanded", String(open));

    if (open) assistantInput?.focus();
  }

  launcher?.addEventListener("click", () => {
    const isOpen = assistantPanel.classList.contains("open");
    toggleAssistant(!isOpen);
  });

  assistantClose?.addEventListener("click", () => {
    toggleAssistant(false);
  });

  function addMessage(message, type) {
    if (!assistantMessages) return;

    const div = document.createElement("div");
    div.className = "assistant-message " + type;
    div.textContent = message;

    assistantMessages.appendChild(div);
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
  }

  function getAnswer(question) {
    const q = question.toLowerCase();

    if (/hello|hi|hey|salam/.test(q)) {
      return "Hello! Welcome to Sawon Baidya's portfolio. How can I help you?";
    }

    if (/about|who|sawon|introduce/.test(q)) {
      return "Sawon Baidya is an Electrical and Electronic Engineering graduate from AKMU, Dhaka. He is interested in AI, modern technology and digital innovation.";
    }

    if (/skill|know|technology/.test(q)) {
      return "Sawon's skills and interests include Electrical Engineering, Electronics, Artificial Intelligence, Computer Skills, HTML, CSS, JavaScript and Microsoft Office.";
    }

    if (/project|work|portfolio/.test(q)) {
      return "Sawon's portfolio showcases his personal website and ongoing AI and technology exploration.";
    }

    if (/education|degree|university|study/.test(q)) {
      return "Sawon completed a BSc in Electrical and Electronic Engineering from AKMU, Dhaka, Bangladesh.";
    }

    if (/github|repository|repo/.test(q)) {
      return "Visit Sawon's GitHub profile: https://github.com/sawon22-tech";
    }

    if (/email|contact|message|phone/.test(q)) {
      return "You can contact Sawon at sawonbaidya87@gmail.com. You can also use the contact form on this website.";
    }

    if (/cv|resume/.test(q)) {
      return "You can preview or download Sawon's CV from the Digital Resume section, if cv.pdf is available.";
    }

    if (/location|country|where/.test(q)) {
      return "Sawon is based in Bangladesh.";
    }

    return "I'm Sawon's portfolio assistant. You can ask me about his education, skills, projects, GitHub or contact details.";
  }

  if (assistantForm) {
    assistantForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const question = assistantInput.value.trim();

      if (!question) return;

      addMessage(question, "user");
      assistantInput.value = "";

      setTimeout(() => {
        addMessage(getAnswer(question), "bot");
      }, 450);
    });
  }

  document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => {
      const question = button.dataset.question;

      addMessage(question, "user");

      setTimeout(() => {
        addMessage(getAnswer(question), "bot");
      }, 350);
    });
  });

  // =====================================
  // 6. CUSTOM CURSOR
  // =====================================
  const cursor = $("#customCursor");

  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (event) => {
      cursor.style.left = event.clientX + "px";
      cursor.style.top = event.clientY + "px";
    });

    document.querySelectorAll("a, button, input, textarea").forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("cursor-hover");
      });

      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("cursor-hover");
      });
    });
  }

  // =====================================
  // 7. KEYBOARD SHORTCUT
  // =====================================
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleAssistant(false);
    }
  });

  console.log(
    "%c SAWON BAIDYA PORTFOLIO ",
    "background:#0b9cff;color:white;padding:8px;font-weight:bold;"
  );

  console.log("Portfolio JavaScript loaded successfully.");

  // ===== RANDOM TECHNOLOGY FACTS =====

  const techFacts = [
    "AI systems can recognize patterns in large amounts of data.",
    "Robots can use sensors to understand their surroundings.",
    "The internet connects billions of devices around the world.",
    "Machine Learning is an important branch of Artificial Intelligence.",
    "Quantum computing uses principles of quantum mechanics.",
    "Computer vision helps machines interpret images and videos.",
    "Renewable energy technology is transforming electricity generation.",
    "Cloud computing allows people to access computing resources online.",
    "Modern microprocessors contain billions of transistors.",
    "Cybersecurity helps protect digital information and systems."
  ];

  const factElement = document.getElementById("techFact");
  const factButton = document.getElementById("newTechFact");

  if (factElement && factButton) {
    let previousFact = -1;

    factButton.addEventListener("click", () => {
      let nextFact;

      do {
        nextFact = Math.floor(Math.random() * techFacts.length);
      } while (nextFact === previousFact);

      previousFact = nextFact;
      factElement.style.opacity = "0";

      setTimeout(() => {
        factElement.textContent = techFacts[nextFact];
        factElement.style.opacity = "1";
      }, 180);
    });
  }

})();
