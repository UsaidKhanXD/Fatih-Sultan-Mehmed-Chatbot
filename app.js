const DATA = window.COURT_DATA;

const TARGET_LABELS = {
  me: "me",
  grand_vizier: "my Grand Vizier",
  pasha: "my Pasha",
  turkish_bey: "my Turkish Bey",
  janissary_chief: "my Janissary Chief"
};

const state = {
  activeSpeaker: "mehmed",
  postureIndex: 0,
  pashaIndex: 0,
  beyIndex: 0,
  warningCount: 0,
  coins: 0,
  inExecution: false,
  executionStep: -1,
  inHajib: false,
  hajibStep: -1,
  hajibCommand: "",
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
  el.chatMessages.scrollTop = el.chatMessages.scrollHeight;

  state.history.push({ speaker: isUser ? "user" : senderKey, text });
}

function nextPostureFrame() {
  state.postureIndex = (state.postureIndex + 1) % DATA.postures.length;
  return DATA.postures[state.postureIndex];
}

function getAdvisorFrame(advisorKey) {
  const cfg = DATA.advisors[advisorKey];
  if (!cfg) return DATA.postures[0];

  if (advisorKey === "pasha") {
    const frame = cfg.frames[state.pashaIndex];
    state.pashaIndex = (state.pashaIndex + 1) % cfg.frames.length;
    return frame;
  }
  if (advisorKey === "turkish_bey") {
    const frame = cfg.frames[state.beyIndex];
    state.beyIndex = (state.beyIndex + 1) % cfg.frames.length;
    return frame;
  }
  return cfg.frames[0];
}

function setInputsDisabled(disabled) {
  el.userInput.disabled = disabled;
  el.sendBtn.disabled = disabled;
  document.querySelectorAll(".advisor-btn, .starter-chip").forEach((b) => {
    b.disabled = disabled;
  });
}

function startHajibOrder(hajibCommand) {
  state.inHajib = true;
  state.hajibStep = 0;
  state.hajibCommand = hajibCommand;
  setInputsDisabled(true);
  el.statusPill.textContent = "Imperial Order";

  setStage(
    DATA.hajibFrames[0],
    "hajib",
    "The Imperial Hajib steps forward... (Click scene to continue)"
  );
}

function advanceHajibOrder() {
  if (!state.inHajib) return;
  state.hajibStep += 1;

  if (state.hajibStep === 1) {
    setStage(DATA.hajibFrames[1], "mehmed", state.hajibCommand);
    addMessage("mehmed", state.hajibCommand);
    return;
  }

  if (state.hajibStep === 2) {
    setStage(DATA.hajibFrames[2], "hajib", DATA.hajibAckLine);
    addMessage("hajib", DATA.hajibAckLine);
    return;
  }

  // Click after Frame 3 returns to normal court
  state.inHajib = false;
  state.hajibStep = -1;
  state.hajibCommand = "";
  el.statusPill.textContent = "Audience in Session";
  setStage(
    DATA.postures[state.postureIndex],
    "mehmed",
    "The Hajib departs to carry out my command."
  );
  setInputsDisabled(false);
  el.userInput.focus();
}

function startExecution(target = "me") {
  state.inExecution = true;
  state.executionStep = 0;
  setInputsDisabled(true);
  el.statusPill.textContent = "Royal Wrath";
  el.statusPill.className = "status-pill danger";
  el.cutsceneBanner.classList.remove("hidden");

  const step = { ...DATA.executionSteps[0] };
  step.dialogue = `How dare you disrespect ${TARGET_LABELS[target] || "me"}?!`;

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
      message,
      history: state.history,
      warning_count: state.warningCount
    })
  });
  return res.json();
}

async function handleUserSubmit(text) {
  if (!text.trim() || state.busy || state.inExecution || state.inHajib || state.isDead) return;
  state.busy = true;
  setInputsDisabled(true);

  addMessage("user", text, true);
  el.userInput.value = "";

  try {
    const speaker = state.activeSpeaker;
    const data = await callBackend(speaker, text);
    const mood = data.mood || "normal";

    if (mood === "execute") {
      addMessage("mehmed", data.reply);
      startExecution(data.target || (speaker === "mehmed" ? "me" : speaker));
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
      const currentFrame =
        speaker === "mehmed" ? nextPostureFrame() : getAdvisorFrame(speaker);
      addMessage(speaker, data.reply);
      setStage(currentFrame, speaker, data.reply);

      if (data.hajib_order && data.hajib_command) {
        startHajibOrder(data.hajib_command);
        return;
      }

      if (data.hand_off && data.hand_off !== "none" && data.hand_off !== speaker) {
        state.activeSpeaker = data.hand_off;
        el.userInput.placeholder = `Address ${DATA.speakerNames[state.activeSpeaker]}...`;

        const nextData = await callBackend(state.activeSpeaker, text);
        const nextFrame =
          state.activeSpeaker === "mehmed"
            ? nextPostureFrame()
            : getAdvisorFrame(state.activeSpeaker);

        addMessage(state.activeSpeaker, nextData.reply);
        setStage(nextFrame, state.activeSpeaker, nextData.reply);
      }
    }
  } finally {
    state.busy = false;
    if (!state.inExecution && !state.inHajib && !state.isDead) {
      setInputsDisabled(false);
      el.userInput.focus();
    }
  }
}

async function handleAdvisorClick(advisorKey) {
  if (state.busy || state.inExecution || state.inHajib || state.isDead) return;
  state.busy = true;
  setInputsDisabled(true);

  const cfg = DATA.advisors[advisorKey];
  addMessage(advisorKey, cfg.permissionRequest);
  addMessage("mehmed", cfg.sultanGrant);

  const frame = getAdvisorFrame(advisorKey);

  try {
    const lastUserMsg =
      [...state.history].reverse().find((m) => m.speaker === "user")?.text ||
      "Give your counsel on the current state of the Empire.";
    const data = await callBackend(advisorKey, lastUserMsg);
    addMessage(advisorKey, data.reply);
    setStage(frame, advisorKey, data.reply);

    state.activeSpeaker = advisorKey;
    el.userInput.placeholder = `Address ${DATA.speakerNames[advisorKey]}...`;
  } finally {
    state.busy = false;
    setInputsDisabled(false);
  }
}

function resetCourt() {
  state.activeSpeaker = "mehmed";
  state.postureIndex = 0;
  state.pashaIndex = 0;
  state.beyIndex = 0;
  state.warningCount = 0;
  state.inExecution = false;
  state.executionStep = -1;
  state.inHajib = false;
  state.hajibStep = -1;
  state.hajibCommand = "";
  state.isDead = false;
  state.busy = false;
  state.history = [];

  el.chatMessages.innerHTML = "";
  el.executionOverlay.classList.add("hidden");
  el.cutsceneBanner.classList.add("hidden");
  el.statusPill.textContent = "Audience in Session";
  el.statusPill.className = "status-pill";
  el.userInput.placeholder = "Address Fatih Sultan Mehmed Han...";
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

document.querySelectorAll(".starter-chip").forEach((chip) => {
  chip.addEventListener("click", () => handleUserSubmit(chip.textContent));
});

el.stageViewport.addEventListener("click", () => {
  if (state.inExecution) advanceExecution();
  else if (state.inHajib) advanceHajibOrder();
});

el.restartBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  resetCourt();
});

// Init
resetCourt();