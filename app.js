const DATA = window.COURT_DATA;

const state = {
  postureIndex: 0,
  pashaIndex: 0,
  beyIndex: 0,
  warningCount: 0,
  coins: 0,
  inExecution: false,
  executionStep: -1,
  isDead: false,
  busy: false,
  history: []
};

const el = {
  sceneImage: document.getElementById("sceneImage"),
  bubbleSpeaker: document.getElementById("bubbleSpeaker"),
  bubbleText: document.getElementById("bubbleText"),
  statusPill: document.getElementById("statusPill"),
  cutsceneBanner: document.getElementById("cutsceneBanner"),
  executionOverlay: document.getElementById("executionOverlay"),
  stageViewport: document.getElementById("stageViewport"),
  chatMessages: document.getElementById("chatMessages"),
  chatForm: document.getElementById("chatForm"),
  userInput: document.getElementById("userInput"),
  sendBtn: document.getElementById("sendBtn"),
  coinCounter: document.getElementById("coinCounter"),
  restartBtn: document.getElementById("restartBtn")
};

function setStage(src, speakerKey, text) {
  el.sceneImage.src = src;
  el.bubbleSpeaker.textContent = DATA.speakerNames[speakerKey] || speakerKey;
  el.bubbleText.textContent = text;
}

function scrollChatToBottom() {
  const scroll = () => {
    el.chatMessages.scrollTo({
      top: el.chatMessages.scrollHeight,
      behavior: "smooth"
    });
  };
  requestAnimationFrame(scroll);
  setTimeout(scroll, 80);
}

function addMessage(senderKey, text, isUser = false) {
  const div = document.createElement("div");
  div.className = isUser ? "msg user" : `msg court ${senderKey}`;

  if (!isUser) {
    const label = document.createElement("div");
    label.className = "msg-sender";
    label.textContent = DATA.speakerNames[senderKey] || senderKey;
    div.appendChild(label);
  }

  const body = document.createElement("div");
  body.textContent = text;
  div.appendChild(body);

  el.chatMessages.appendChild(div);
  scrollChatToBottom();

  state.history.push({ speaker: isUser ? "user" : senderKey, text: String(text).slice(0, 600) });
}

function nextPostureFrame() {
  state.postureIndex = (state.postureIndex + 1) % DATA.postures.length;
  return DATA.postures[state.postureIndex];
}

function setInputsDisabled(disabled) {
  el.userInput.disabled = disabled;
  el.sendBtn.disabled = disabled;
  document.querySelectorAll(".advisor-btn").forEach((b) => {
    b.disabled = disabled;
  });
}

function startExecution() {
  state.inExecution = true;
  state.executionStep = 0;
  setInputsDisabled(true);
  el.statusPill.textContent = "Royal Wrath";
  el.statusPill.className = "status-pill danger";
  el.cutsceneBanner.classList.remove("hidden");

  const step = DATA.executionSteps[0];
  setStage(step.frame, step.speaker, step.dialogue);
  addMessage(step.speaker, step.dialogue);
}

function advanceExecution() {
  if (!state.inExecution || state.isDead) return;
  state.executionStep += 1;

  if (state.executionStep < DATA.executionSteps.length) {
    const step = DATA.executionSteps[state.executionStep];
    setStage(step.frame, step.speaker, step.dialogue);
    if (step.dialogue !== "...") {
      addMessage(step.speaker, step.dialogue);
    }
    return;
  }

  // Final black screen
  state.isDead = true;
  state.inExecution = false;
  el.cutsceneBanner.classList.add("hidden");
  el.executionOverlay.classList.remove("hidden");
}

async function callBackend(speaker, message) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      speaker,
      message: String(message).slice(0, 600),
      history: state.history.slice(-10),
      warning_count: Math.min(state.warningCount, 5)
    })
  });
  if (!res.ok) {
    const errText =
      res.status === 429
        ? "Hold a moment—the court requires a brief pause before your next petition."
        : "The court scribe could not record that message. Please try again.";
    return { reply: errText, mood: "normal" };
  }
  return res.json();
}

async function handleUserSubmit(text) {
  if (!text.trim() || state.busy || state.inExecution || state.isDead) return;
  state.busy = true;
  setInputsDisabled(true);

  addMessage("user", text, true);
  el.userInput.value = "";

  try {
    const data = await callBackend("mehmed", text);
    const mood = data.mood || "normal";

    if (mood === "execute") {
      addMessage("mehmed", data.reply);
      startExecution();
      return;
    }

    if (mood === "warning") {
      state.warningCount += 1;
      el.statusPill.textContent = "Final Warning";
      el.statusPill.className = "status-pill warn";
      addMessage("dagger_guard", DATA.guardWarningLine);
      addMessage("mehmed", data.reply);
      setStage(DATA.warningFrame, "mehmed", data.reply);
    } else if (mood === "reward") {
      state.coins += 1;
      el.coinCounter.textContent = `🪙 ${state.coins}`;
      addMessage("mehmed", data.reply);
      addMessage("grand_vizier", DATA.rewardVizierLine);
      setStage(DATA.rewardFrame, "grand_vizier", DATA.rewardVizierLine);
    } else {
      const frame = nextPostureFrame();
      addMessage("mehmed", data.reply);
      setStage(frame, "mehmed", data.reply);
    }
  } finally {
    state.busy = false;
    if (!state.inExecution && !state.isDead) {
      setInputsDisabled(false);
      el.userInput.focus();
    }
  }
}

async function handleAdvisorClick(advisorKey) {
  if (state.busy || state.inExecution || state.isDead) return;
  state.busy = true;
  setInputsDisabled(true);

  const cfg = DATA.advisors[advisorKey];
  addMessage(advisorKey, cfg.permissionRequest);
  addMessage("mehmed", cfg.sultanGrant);

  let frame = cfg.frames[0];
  if (advisorKey === "pasha") {
    frame = cfg.frames[state.pashaIndex];
    state.pashaIndex = (state.pashaIndex + 1) % cfg.frames.length;
  } else if (advisorKey === "turkish_bey") {
    frame = cfg.frames[state.beyIndex];
    state.beyIndex = (state.beyIndex + 1) % cfg.frames.length;
  }

  try {
    const lastUserMsg =
      [...state.history].reverse().find((m) => m.speaker === "user")?.text ||
      "Give your counsel on the current state of the Empire.";
    const data = await callBackend(advisorKey, lastUserMsg);
    addMessage(advisorKey, data.reply);
    setStage(frame, advisorKey, data.reply);
  } finally {
    state.busy = false;
    setInputsDisabled(false);
  }
}

function resetCourt() {
  state.postureIndex = 0;
  state.pashaIndex = 0;
  state.beyIndex = 0;
  state.warningCount = 0;
  state.inExecution = false;
  state.executionStep = -1;
  state.isDead = false;
  state.busy = false;
  state.history = [];

  el.chatMessages.innerHTML = "";
  el.executionOverlay.classList.add("hidden");
  el.cutsceneBanner.classList.add("hidden");
  el.statusPill.textContent = "Audience in Session";
  el.statusPill.className = "status-pill";
  setInputsDisabled(false);

  setStage(DATA.postures[0], "mehmed", DATA.openingGreeting);
  addMessage("mehmed", DATA.openingGreeting);
}

// Event listeners
el.chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserSubmit(el.userInput.value);
});

document.querySelectorAll(".advisor-btn").forEach((btn) => {
  btn.addEventListener("click", () => handleAdvisorClick(btn.dataset.advisor));
});

el.stageViewport.addEventListener("click", advanceExecution);
el.restartBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  resetCourt();
});

// Init
resetCourt();