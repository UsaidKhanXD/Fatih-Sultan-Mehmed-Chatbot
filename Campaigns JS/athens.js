const ATHENS_SLIDES = [
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/01_duchy_crisis_1455.jpg",
    date: "1455",
    title: "Crisis in the Duchy of Athens",
    subtitle: "Succession Strife Opens the Way for Ottoman Intervention",
    paragraphs: [
      "After more than 250 years of Frankish, Catalan, and Florentine rule, the Duchy of Athens was weakened by bitter dynastic intrigue within the ruling Acciaioli family. In 1455, Francesco II Acciaioli seized power as the last Duke of Athens.",
      "Facing fragile support inside the city and an empire already surrounding his borders after the 1453 fall of Constantinople, the Duchy stood on the brink of final Ottoman annexation."
    ],
   
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/02_edirne_orders_omer_bey_1456.jpg",
    date: "1456",
    title: "Orders From Fatih Sultan Mehmed Han",
    subtitle: "Sultan Mehmed II Dispatches Turahanoğlu Ömer Bey",
    paragraphs: [
      "From the imperial court in Islambol, Sultan Mehmed II ordered his experienced frontier commander and governor of Thessaly, Turahanoğlu Ömer Bey, to march south and end Florentine rule in Attica.",
      "Moving rapidly out of Thessaly, Ömer Bey brought the remnants of the Duchy of Athens directly under Ottoman military pressure."
    ],
   
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/03_ottomans_enter_lower_athens_1456.jpg",
    date: "June 1456",
    title: "Ottomans Enter the Lower Town",
    subtitle: "Turahanoğlu Ömer Bey Secures Athens Below the Acropolis",
    paragraphs: [
      "In June 1456, Ottoman forces under Turahanoğlu Ömer Bey entered the lower town of Athens with little resistance. Over two and a half centuries of Latin rule effectively came to an end in the streets beneath the ancient rock.",
      "Cut off from relief, Duke Francesco II Acciaioli and the remaining citizens retreated up onto the fortified citadel of the Acropolis."
    ],
   
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/04_stand_on_acropolis_1456_1458.jpg",
    date: "1456 – 1458",
    title: "The Stand on the Acropolis",
    subtitle: "A Two-Year Blockade Above the Ancient City",
    paragraphs: [
      "Perched atop steep limestone cliffs, the Acropolis served as a formidable medieval fortress. Francesco II Acciaioli and his garrison held out for two years, hoping in vain for rescue from Western powers or neighboring Latin lords.",
      "With the lower town firmly in Ottoman hands and relief never arriving, supplies dwindled steadily until further resistance became impossible."
    ]
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/05_surrender_of_acropolis_1458.jpg",
    date: "June 1458",
    title: "Surrender of the Acropolis",
    subtitle: "The Last Duke Yields to Ottoman Rule",
    paragraphs: [
      "In June 1458, forced by exhaustion and isolation, Francesco II Acciaioli surrendered the Acropolis to Ottoman forces. The Duchy of Athens ceased to exist as an independent state, entering nearly four centuries of Ottoman rule.",
      "Under the terms granted by Sultan Mehmed II, Francesco was initially allowed to retain lordship over Thebes as an Ottoman vassal—until a later plot led to his execution in 1460."
    ],
   
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/06_mehmed_visits_acropolis_1458.jpg",
    date: "August 1458",
    title: "Fatih Sultan Mehmed Han Visits the Acropolis",
    subtitle: "Conqueror of Constantinople Walks Among the Ancient Monuments",
    paragraphs: [
      "Entering Athens in August 1458 after his campaign in the Morea, Sultan Mehmed II climbed the Acropolis to inspect the city's ancient monuments firsthand. At this time—more than two centuries before the 1687 Venetian bombardment—the Parthenon still stood fully roofed and structurally intact.",
      "According to the contemporary Greek historian Kritoboulos, Mehmed greatly admired the craftsmanship and beauty of Athens' classical ruins and ordered them preserved."
    ],
    
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/07_imperial_privileges_athens_1458.jpg",
    date: "August 1458",
    title: "Imperial Privileges Granted to Athens",
    subtitle: "Tax Concessions and Local Administration",
    paragraphs: [
      "Before departing Athens in August 1458, Sultan Mehmed II issued decrees granting generous privileges to the city's inhabitants, including local autonomy and protections for the Orthodox community.",
      "Combining firm military control on the Acropolis with conciliatory governance below, Ottoman rule stabilized Athens following decades of Latin factional strife."
    ]
  },
  {
    image: "/assets/sultan_mehmed_visuals/Campaigns/athens/08_parthenon_mosque_athens_1460s.jpg",
    date: "c. 1460s",
    title: "The Parthenon Mosque of Ottoman Athens",
    subtitle: "A New Era Above the Walled City",
    paragraphs: [
      "Around 1460, the Parthenon—which had functioned as a Christian church for nearly a millennium—was converted into an Ottoman mosque with a minaret added along its southwestern corner.",
      "Rising intact above the walled town of Ottoman Athens, the converted monument stood as the visual symbol of the empire's enduring presence in Greece until the 19th century."
    ],
    
  }
];

let currentIndex = 0;

const slideImage = document.getElementById("slideImage");
const slideDate = document.getElementById("slideDate");
const slideTitle = document.getElementById("slideTitle");
const slideCounter = document.getElementById("slideCounter");
const historyHeading = document.getElementById("historyHeading");
const historySubtitle = document.getElementById("historySubtitle");
const historyBody = document.getElementById("historyBody");
const dotsContainer = document.getElementById("dotsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderDots() {
  dotsContainer.innerHTML = "";
  ATHENS_SLIDES.forEach((slide, idx) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (idx === currentIndex ? " active" : "");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}: ${slide.title}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  currentIndex = (index + ATHENS_SLIDES.length) % ATHENS_SLIDES.length;
  const slide = ATHENS_SLIDES[currentIndex];

  slideImage.style.opacity = "0";
  setTimeout(() => {
    slideImage.src = slide.image;
    slideImage.alt = slide.title;
    slideImage.onload = () => {
      slideImage.style.opacity = "1";
    };
  }, 120);

  slideDate.textContent = slide.date;
  slideTitle.textContent = slide.title;
  slideCounter.textContent = `${currentIndex + 1} / ${ATHENS_SLIDES.length}`;

  historyHeading.textContent = slide.title;
  historySubtitle.textContent = slide.subtitle;
  historyBody.innerHTML = "";

  slide.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    historyBody.appendChild(p);
  });

  if (slide.sources && slide.sources.length > 0) {
    const srcWrap = document.createElement("div");
    srcWrap.className = "history-sources";
    const label = document.createElement("span");
    label.textContent = "Sources";
    srcWrap.appendChild(label);

    const ul = document.createElement("ul");
    slide.sources.forEach((src) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = src.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = src.label;
      li.appendChild(a);
      ul.appendChild(li);
    });
    srcWrap.appendChild(ul);
    historyBody.appendChild(srcWrap);
  }

  renderDots();
}

prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    goToSlide(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    goToSlide(currentIndex + 1);
  }
});

goToSlide(0);