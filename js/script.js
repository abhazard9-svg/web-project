const gpus = [
  {
    id: "rtx3070",
    vendor: "NVIDIA",
    name: "GeForce RTX 3070",
    vram: "8GB GDDR6",
    bus: "256-bit",
    tdp: 220,
    psu: "600W+",
    fps1080: 124,
    fps1440: 91,
    price: 98000,
    img: "images/rtx3070.jpg"
  },
  {
    id: "rtx3060",
    vendor: "NVIDIA",
    name: "GeForce RTX 3060 12GB",
    vram: "12GB GDDR6",
    bus: "192-bit",
    tdp: 170,
    psu: "550W+",
    fps1080: 102,
    fps1440: 72,
    price: 82000,
    img: "images/rtx3060.jpg"
  },
  {
    id: "rx6600",
    vendor: "AMD",
    name: "Radeon RX 6600",
    vram: "8GB GDDR6",
    bus: "128-bit",
    tdp: 132,
    psu: "500W+",
    fps1080: 94,
    fps1440: 64,
    price: 62000,
    img: "images/rx6600.jpg"
  },
  {
    id: "rx590",
    vendor: "AMD",
    name: "Radeon RX 590",
    vram: "8GB GDDR5",
    bus: "256-bit",
    tdp: 175,
    psu: "550W+",
    fps1080: 61,
    fps1440: 41,
    price: 32000,
    img: "images/rx590.jpg"
  }
];

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
}

const pickA = document.getElementById("pickA");
const pickB = document.getElementById("pickB");
const headToHead = document.getElementById("headToHead");

function renderHeadToHead() {
  if (!pickA || !pickB || !headToHead) return;
  const a = gpus.find((g) => g.id === pickA.value) || gpus[2];
  const b = gpus.find((g) => g.id === pickB.value) || gpus[3];
  const topFps = 135;

  headToHead.innerHTML = [a, b]
    .map((g) => {
      const pct = Math.min(100, Math.round((g.fps1080 / topFps) * 100));
      const pkrPerFps = Math.round(g.price / g.fps1080);
      const cls = g.vendor === "AMD" ? "amd" : "nvidia";
      return `
        <div class="h2h-box">
          <div class="h2h-top">
            <div>
              <span class="badge">${g.vendor}</span>
              <h3>${g.name}</h3>
            </div>
            <div class="big-fps">${g.fps1080} FPS</div>
          </div>
          <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
          <div class="kv-line"><span>1440p High Avg</span><strong>${g.fps1440} FPS</strong></div>
          <div class="kv-line"><span>Memory</span><strong>${g.vram} (${g.bus})</strong></div>
          <div class="kv-line"><span>Board Power</span><strong>${g.tdp} W</strong></div>
          <div class="kv-line"><span>Value</span><strong>PKR ${pkrPerFps} / FPS</strong></div>
        </div>`;
    })
    .join("");
}

if (pickA && pickB) {
  const opts = gpus.map((g) => `<option value="${g.id}">${g.name}</option>`).join("");
  pickA.innerHTML = opts;
  pickB.innerHTML = opts;
  pickA.value = "rx6600";
  pickB.value = "rx590";
  pickA.addEventListener("change", renderHeadToHead);
  pickB.addEventListener("change", renderHeadToHead);
  renderHeadToHead();
}

const hierarchyBody = document.getElementById("hierarchyBody");
if (hierarchyBody) {
  hierarchyBody.innerHTML = gpus
    .map((g) => {
      const perFps = Math.round(g.price / g.fps1080);
      return `
        <tr>
          <td><strong>${g.name}</strong></td>
          <td>${g.vram}</td>
          <td>${g.fps1080} FPS</td>
          <td>${g.fps1440} FPS</td>
          <td>${g.tdp} W</td>
          <td>PKR ${g.price.toLocaleString()}</td>
          <td>PKR ${perFps}</td>
        </tr>`;
    })
    .join("");
}

const specGrid = document.getElementById("specGrid");
const gpuSearch = document.getElementById("gpuSearch");
const vendorChips = document.querySelectorAll("[data-vendor]");

function renderSpecs() {
  if (!specGrid) return;
  const active = document.querySelector("[data-vendor].active");
  const vendor = active ? active.dataset.vendor : "all";
  const q = gpuSearch ? gpuSearch.value.trim().toLowerCase() : "";

  const list = gpus.filter(
    (g) => (vendor === "all" || g.vendor === vendor) && g.name.toLowerCase().includes(q)
  );

  specGrid.innerHTML = list
    .map(
      (g) => `
      <article class="spec-card">
        <img src="${g.img}" alt="${g.name}" class="photo-slot" onerror="this.style.display='none'">
        <span class="badge">${g.vendor}</span>
        <h3>${g.name}</h3>
        <div class="kv-line"><span>VRAM &amp; Bus</span><strong>${g.vram} / ${g.bus}</strong></div>
        <div class="kv-line"><span>Board Power (TDP)</span><strong>${g.tdp} W</strong></div>
        <div class="kv-line"><span>Recommended PSU</span><strong>${g.psu}</strong></div>
        <div class="kv-line"><span>Est. Price</span><strong>PKR ${g.price.toLocaleString()}</strong></div>
      </article>`
    )
    .join("");
}

if (specGrid) {
  vendorChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      vendorChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderSpecs();
    });
  });
  if (gpuSearch) gpuSearch.addEventListener("input", renderSpecs);
  renderSpecs();
}

const gameTitles = [
  { title: "Competitive Tactical Shooter", scale: 1.35 },
  { title: "Open-World Action RPG", scale: 0.85 },
  { title: "Circuit Racing Simulator", scale: 1.05 }
];
const gameCharts = document.getElementById("gameCharts");
const resChips = document.querySelectorAll("[data-res]");

function renderGames(res) {
  if (!gameCharts) return;
  const maxVal = 175;
  gameCharts.innerHTML = gameTitles
    .map((game) => {
      const rows = gpus
        .map((g) => {
          const base = res === "1080p" ? g.fps1080 : g.fps1440;
          const fps = Math.round(base * game.scale);
          const pct = Math.min(100, Math.round((fps / maxVal) * 100));
          const cls = g.vendor === "AMD" ? "amd" : "nvidia";
          return `
            <div class="chart-row">
              <strong>${g.name}</strong>
              <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
              <span>${fps} FPS</span>
            </div>`;
        })
        .join("");
      return `<section class="chart-card"><h2>${game.title} (${res} High)</h2>${rows}</section>`;
    })
    .join("");
}

if (gameCharts) {
  resChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      resChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderGames(chip.dataset.res);
    });
  });
  renderGames("1080p");
}

const runForm = document.getElementById("runForm");
const runMsg = document.getElementById("runMsg");
const savedRunsBody = document.getElementById("savedRunsBody");
const storageKey = "benchspec_runs_v1";

function loadRuns() {
  if (!savedRunsBody) return;
  const defaults = [{ tester: "Reference Run", gpu: "Radeon RX 6600", fps: 94 }];
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  const all = [...defaults, ...saved];
  savedRunsBody.innerHTML = all
    .map((r) => `<tr><td>${r.tester}</td><td>${r.gpu}</td><td>${r.fps} FPS</td></tr>`)
    .join("");
}

if (runForm && runMsg) {
  loadRuns();
  runForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tester = document.getElementById("testerName").value.trim();
    const email = document.getElementById("testerEmail").value.trim();
    const gpu = document.getElementById("runGpu").value.trim();
    const fps = Number(document.getElementById("runFps").value);

    if (!tester || !email.includes("@") || !gpu || !fps || fps <= 0) {
      runMsg.textContent = "Enter a valid name, email, GPU model, and FPS > 0.";
      runMsg.className = "status-msg err";
      return;
    }

    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    saved.unshift({ tester, gpu, fps });
    localStorage.setItem(storageKey, JSON.stringify(saved));
    runMsg.textContent = "Run saved to browser storage.";
    runMsg.className = "status-msg ok";
    runForm.reset();
    loadRuns();
  });
}
