const EDIRNE = { x: 45.0, y: 81.0 };
const ISTANBUL = { x: 49.5, y: 82.0 };

const CAMPAIGNS = [
  {
    slug: "constantinople",
    name: "Constantinople",
    year: "1453",
    type: "siege",
    icon: "🏰",
    x: 49.5,
    y: 82.0,
    origin: EDIRNE,
    available: true,
    desc: "The 53-day siege of the imperial capital using Şahi bombards and overland warships, ending the Byzantine Empire."
  },
  {
    slug: "belgrade",
    name: "Belgrade",
    year: "1456",
    type: "siege",
    icon: "🏰",
    x: 34.0,
    y: 76.5,
    origin: EDIRNE,
    available: true,
    desc: "Ottoman siege of the Hungarian Danube fortress defended by John Hunyadi."
  },
  {
    slug: "athens",
    name: "Athens",
    year: "1458",
    type: "siege",
    icon: "🏰",
    x: 38.5,
    y: 90.5,
    origin: ISTANBUL,
    available: true,
    desc: "Surrender of the Duchy of Athens and the Acropolis during Mehmed II's Greek campaign."
  },
  {
    slug: "trabzon",
    name: "Trabzon",
    year: "1461",
    type: "siege",
    icon: "🏰",
    x: 80.5,
    y: 83.5,
    origin: ISTANBUL,
    available: true,
    url: "/campaigns/trabzon",
    desc: "Campaign along the Black Sea coast ending the Empire of Trebizond."
  },
  {
    slug: "targoviste",
    name: "Târgoviște",
    year: "1462",
    type: "battle",
    icon: "⚔️",
    x: 44.5,
    y: 76.0,
    origin: ISTANBUL,
    available: true,
    desc: "The Wallachian campaign and the Night Attack at Târgoviște against Vlad III."
  },
  {
    slug: "bosnia",
    name: "Bosnia",
    year: "1463",
    type: "siege",
    icon: "🏰",
    x: 29.0,
    y: 79.0,
    origin: ISTANBUL,
    available: true,
    desc: "Swift conquest of the Kingdom of Bosnia and its mountain strongholds."
  },
  {
    slug: "albania",
    name: "Albania",
    year: "1466–1467",
    type: "battle",
    icon: "⚔️",
    x: 32.5,
    y: 84.0,
    origin: ISTANBUL,
    available: true,
    desc: "Campaigns into the Albanian highlands against Skanderbeg's League of Lezhë."
  },
  {
    slug: "otlukbeli",
    name: "Otlukbeli",
    year: "1473",
    type: "battle",
    icon: "⚔️",
    x: 81.5,
    y: 87.5,
    origin: ISTANBUL,
    available: true,
    desc: "Decisive Ottoman artillery victory over Uzun Hasan's Aq Qoyunlu confederation in Eastern Anatolia."
  }
];

const mapStage = document.getElementById("mapStage");
const pinsLayer = document.getElementById("pinsLayer");
const marchPath = document.getElementById("marchPath");
const detailBadge = document.getElementById("detailBadge");
const detailTitle = document.getElementById("detailTitle");
const detailYear = document.getElementById("detailYear");
const detailDesc = document.getElementById("detailDesc");
const enterBtn = document.getElementById("enterBtn");

function buildCurvedPath(from, to) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - 4;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

function updateCard(c) {
  detailBadge.textContent = c.type === "siege" ? "🏰 SIEGE" : "⚔️ FIELD BATTLE";
  detailTitle.textContent = c.name;
  detailYear.textContent = c.year;
  detailDesc.textContent = c.desc;

  enterBtn.classList.remove("hidden");
  if (c.available) {
    enterBtn.href = `/campaigns/${c.slug}`;
    enterBtn.textContent = `Enter ${c.name} Chronicle →`;
    enterBtn.classList.remove("disabled");
  } else {
    enterBtn.href = "#";
    enterBtn.textContent = "Coming Soon";
    enterBtn.classList.add("disabled");
  }
}

CAMPAIGNS.forEach((c) => {
  const btn = document.createElement("button");
  btn.className = `campaign-pin ${c.type}`;
  btn.style.left = `${c.x}%`;
  btn.style.top = `${c.y}%`;
  btn.innerHTML = `${c.icon}<span class="pin-label">${c.name}</span>`;

  btn.addEventListener("mouseenter", () => {
    marchPath.setAttribute("d", buildCurvedPath(c.origin, c));
    marchPath.classList.add("active");
    updateCard(c);
  });

  btn.addEventListener("mouseleave", () => {
    marchPath.classList.remove("active");
  });

  btn.addEventListener("click", () => {
    document.querySelectorAll(".campaign-pin").forEach((el) => el.classList.remove("selected"));
    btn.classList.add("selected");
    updateCard(c);
    if (c.available) {
      window.location.href = `/campaigns/${c.slug}`;
    }
  });

  pinsLayer.appendChild(btn);
});

// Hold Shift + Click anywhere on the map to log exact x/y % in DevTools Console
mapStage.addEventListener("click", (e) => {
  if (!e.shiftKey) return;
  const rect = mapStage.getBoundingClientRect();
  const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
  const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
  console.log(`x: ${x}, y: ${y}`);
});