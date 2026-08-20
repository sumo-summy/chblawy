(() => {
  "use strict";

  const STORAGE_PREFIX = "mist-nanshan-v1";
  const CONTENT_VERSION = 8;
  const AUTO_KEY = `${STORAGE_PREFIX}:auto`;
  const SETTINGS_KEY = `${STORAGE_PREFIX}:settings`;
  const BGM_TRACKS = {
    "daily-opening": "assets/audio/daily-opening.mp3",
    "team-building": "assets/audio/team-building.mp3",
    "route-story": "assets/audio/route-story.mp3"
  };

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const deepCopy = value => JSON.parse(JSON.stringify(value));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const interpolate = text => String(text || "").replaceAll("{name}", state.playerName || "林舟");
  const escapeHtml = value => String(value ?? "").replace(/[&<>'"]/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[char]);

  const dom = {
    titleScreen: $("#titleScreen"), nameScreen: $("#nameScreen"), gameScreen: $("#gameScreen"),
    newGame: $("#newGameBtn"), continueGame: $("#continueBtn"), playerName: $("#playerName"),
    nameCount: $("#nameCount"), confirmName: $("#confirmNameBtn"), genderPicker: $("#genderPicker"),
    playerPortrait: $("#playerPortrait"), background: $("#background"),
    sceneDecor: $("#sceneDecor"), stage: $("#stage"), chapterKicker: $("#chapterKicker"),
    chapterTitle: $("#chapterTitle"), speakerName: $("#speakerName"), speakerRole: $("#speakerRole"),
    thoughtBadge: $("#thoughtBadge"), dialogueText: $("#dialogueText"), dialogueBox: $("#dialogueBox"),
    dialogueArea: $("#dialogueArea"), choicePanel: $("#choicePanel"), continueMark: $("#continueMark"),
    affectionToast: $("#affectionToast"), routeHub: $("#routeHub"), routeGrid: $("#routeGrid"),
    modalLayer: $("#modalLayer"), modalTitle: $("#modalTitle"), modalKicker: $("#modalKicker"),
    modalContent: $("#modalContent"), modalClose: $("#modalClose"), restoreUi: $("#restoreUiBtn"),
    bgmAudio: $("#bgmAudio"), musicToggle: $("#musicToggle")
  };

  const savedSettings = readJson(SETTINGS_KEY) || {};
  let state = freshState();
  let typingTimer = null;
  let autoTimer = null;
  let typing = false;
  let fullText = "";
  let toastTimer = null;
  let audioContext = null;
  let selectedGender = null;

  function freshState() {
    return {
      version: CONTENT_VERSION,
      playerName: "林舟",
      playerGender: "female",
      timeline: [],
      index: 0,
      routeId: null,
      affection: {},
      traits: {},
      flags: {},
      backlog: [],
      routeSeen: [],
      completed: [],
      currentBg: "campus-dusk",
      currentSprites: [],
      currentMusic: "daily-opening",
      chapter: ["序章", "山城新雨"],
      settings: {
        textSpeed: Number(savedSettings.textSpeed ?? 24),
        sound: savedSettings.sound !== false,
        music: savedSettings.music !== false,
        reduced: savedSettings.reduced ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      },
      auto: false,
      skip: false
    };
  }

  function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }

  function snapshot() {
    return {
      ...state,
      auto: false,
      skip: false,
      savedAt: new Date().toISOString(),
      preview: interpolate(currentStep()?.text || (state.routeId ? ROUTES[state.routeId]?.chapter : "雨幕里的选择"))
    };
  }

  function persistAuto() {
    writeJson(AUTO_KEY, snapshot());
    updateContinueButton();
  }

  function restoreSnapshot(data) {
    if (!data || !Array.isArray(data.timeline)) return false;
    if (Number(data.version) !== CONTENT_VERSION) {
      data = {
        ...data,
        version: CONTENT_VERSION,
        timeline: data.routeId && ROUTES[data.routeId] ? deepCopy(ROUTES[data.routeId].script) : deepCopy(COMMON_SCRIPT()),
        index: 0,
        backlog: []
      };
    }
    stopPlayback();
    state = { ...freshState(), ...data, settings: { ...freshState().settings, ...(data.settings || {}) }, auto: false, skip: false };
    if (state.routeId) state.currentMusic = "route-story";
    state.index = clamp(Number(state.index || 0), 0, Math.max(0, state.timeline.length - 1));
    showScreen("game");
    renderCurrent();
    return true;
  }

  function showScreen(name) {
    [dom.titleScreen, dom.nameScreen, dom.gameScreen].forEach(el => el.classList.remove("is-active"));
    ({ title: dom.titleScreen, name: dom.nameScreen, game: dom.gameScreen })[name].classList.add("is-active");
  }

  function updateContinueButton() {
    dom.continueGame.disabled = !readJson(AUTO_KEY);
  }

  function beginNewGame() {
    if (!selectedGender) return;
    const name = dom.playerName.value.trim().slice(0, 8) || "林舟";
    state = freshState();
    state.playerName = name;
    state.playerGender = selectedGender;
    state.timeline = deepCopy(COMMON_SCRIPT());
    state.index = 0;
    showScreen("game");
    playSound(460, 0.06);
    renderCurrent();
  }

  function currentStep() { return state.timeline[state.index]; }

  function renderCurrent() {
    clearTimeout(typingTimer);
    clearTimeout(autoTimer);
    typing = false;
    const step = currentStep();
    if (!step) {
      stopBgm(true);
      showScreen("title");
      return;
    }

    syncBgm(step.music);

    if (step.chapter) {
      state.chapter = step.chapter;
      dom.chapterKicker.textContent = interpolate(step.chapter[0]);
      dom.chapterTitle.textContent = interpolate(step.chapter[1]);
    } else if (state.chapter) {
      dom.chapterKicker.textContent = interpolate(state.chapter[0]);
      dom.chapterTitle.textContent = interpolate(state.chapter[1]);
    }
    if (step.bg) setBackground(step.bg);
    if (step.sprites) {
      state.currentSprites = step.sprites;
      renderStage(step.sprites, step.speaker);
    } else if (!dom.stage.children.length) {
      renderStage(state.currentSprites || [], step.speaker);
    } else {
      updateStageActive(step.speaker);
    }

    dom.routeHub.hidden = true;
    dom.dialogueArea.hidden = false;
    dom.gameScreen.classList.remove("ui-hidden");
    dom.restoreUi.hidden = true;
    dom.choicePanel.hidden = true;

    const showPlayerPortrait = step.speaker === "self";
    dom.playerPortrait.hidden = !showPlayerPortrait;
    dom.playerPortrait.setAttribute("aria-hidden", String(!showPlayerPortrait));
    dom.dialogueBox.classList.toggle("has-player-portrait", showPlayerPortrait);
    if (showPlayerPortrait) {
      dom.playerPortrait.innerHTML = createProtagonist(state.playerGender, step.thought ? "thought" : "smile", true);
      dom.playerPortrait.setAttribute("aria-label", `${state.playerName}的主角肖像`);
    } else {
      dom.playerPortrait.innerHTML = "";
      dom.playerPortrait.removeAttribute("aria-label");
    }

    if (step.type === "routeHub") {
      renderRouteHub();
      persistAuto();
      return;
    }
    if (step.type === "ending") {
      renderEnding();
      persistAuto();
      return;
    }

    const cast = step.speaker === "self"
      ? { name: state.playerName, role: CAST.self.role }
      : (CAST[step.speaker] || { name: "旁白", role: "" });
    dom.speakerName.textContent = interpolate(cast.name);
    dom.speakerRole.textContent = cast.role || "";
    dom.thoughtBadge.hidden = !step.thought;
    dom.dialogueBox.classList.toggle("is-thought", Boolean(step.thought));
    dom.continueMark.hidden = step.type === "choice";

    fullText = interpolate(step.text);
    addBacklog(cast.name, fullText, step.thought);
    typeText(fullText, () => {
      if (step.type === "choice") renderChoices(step.options || []);
      else scheduleAuto();
    });
    persistAuto();
  }

  function typeText(text, done) {
    clearTimeout(typingTimer);
    typing = true;
    dom.dialogueText.textContent = "";
    const instant = state.skip || state.settings.reduced || state.settings.textSpeed <= 1;
    if (instant) {
      dom.dialogueText.textContent = text;
      typing = false;
      done?.();
      return;
    }
    let index = 0;
    const tick = () => {
      const chunk = /[，。！？；：…—]/.test(text[index] || "") ? 1 : 2;
      index = Math.min(text.length, index + chunk);
      dom.dialogueText.textContent = text.slice(0, index);
      if (index < text.length) {
        const punctuationPause = /[。！？]/.test(text[index - 1] || "") ? state.settings.textSpeed * 4 : state.settings.textSpeed;
        typingTimer = setTimeout(tick, punctuationPause);
      } else {
        typing = false;
        done?.();
      }
    };
    tick();
  }

  function finishTyping() {
    if (!typing) return false;
    clearTimeout(typingTimer);
    typing = false;
    dom.dialogueText.textContent = fullText;
    const step = currentStep();
    if (step?.type === "choice") renderChoices(step.options || []);
    else scheduleAuto();
    return true;
  }

  function advance() {
    if (dom.modalLayer.hidden === false || dom.routeHub.hidden === false) return;
    const step = currentStep();
    if (!step || step.type === "choice" || step.type === "ending") return;
    if (finishTyping()) return;
    playSound(310, 0.018);
    state.index += 1;
    renderCurrent();
  }

  function renderChoices(options) {
    dom.choicePanel.innerHTML = "";
    options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "choice-button";
      button.style.animationDelay = `${index * 65}ms`;
      button.textContent = interpolate(option.text);
      button.addEventListener("click", event => {
        event.stopPropagation();
        chooseOption(option);
      });
      dom.choicePanel.append(button);
    });
    dom.choicePanel.hidden = false;
  }

  function chooseOption(option) {
    clearTimeout(autoTimer);
    dom.choicePanel.hidden = true;
    addBacklog("选择", `「${interpolate(option.text)}」`, false);
    applyEffects(option.effects || {});
    if (Array.isArray(option.response) && option.response.length) {
      state.timeline.splice(state.index + 1, 0, ...deepCopy(option.response));
    }
    playSound(620, 0.06);
    state.index += 1;
    renderCurrent();
  }

  function applyEffects(effects) {
    Object.entries(effects.affection || {}).forEach(([id, amount]) => {
      state.affection[id] = (state.affection[id] || 0) + Number(amount);
      if (amount > 0) showAffection(`${CAST[id].name}  ♡ +${amount}`);
      else if (amount < 0) showAffection(`${CAST[id].name}  似乎有些失落`);
    });
    Object.entries(effects.traits || {}).forEach(([key, amount]) => {
      state.traits[key] = (state.traits[key] || 0) + Number(amount);
    });
    Object.assign(state.flags, effects.flags || {});
  }

  function showAffection(text) {
    clearTimeout(toastTimer);
    dom.affectionToast.textContent = text;
    dom.affectionToast.classList.add("show");
    toastTimer = setTimeout(() => dom.affectionToast.classList.remove("show"), 1800);
  }

  function addBacklog(name, text, thought) {
    const last = state.backlog[state.backlog.length - 1];
    if (last && last.name === name && last.text === text && last.index === state.index) return;
    state.backlog.push({ name: interpolate(name), text, thought: Boolean(thought), index: state.index });
    if (state.backlog.length > 160) state.backlog.shift();
  }

  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (!state.auto && !state.skip) return;
    autoTimer = setTimeout(advance, state.skip ? 170 : 1450);
  }

  function stopPlayback() {
    state.auto = false;
    state.skip = false;
    clearTimeout(autoTimer);
    syncPlaybackButtons();
  }

  function toggleAuto() {
    state.auto = !state.auto;
    if (state.auto) state.skip = false;
    syncPlaybackButtons();
    if (state.auto && !typing && currentStep()?.type === "line") scheduleAuto();
  }

  function toggleSkip() {
    state.skip = !state.skip;
    if (state.skip) state.auto = false;
    syncPlaybackButtons();
    if (state.skip) {
      if (typing) finishTyping();
      scheduleAuto();
    }
  }

  function syncPlaybackButtons() {
    const auto = $('[data-action="auto"]');
    const skip = $('[data-action="skip"]');
    auto?.classList.toggle("is-on", state.auto);
    skip?.classList.toggle("is-on", state.skip);
  }

  function renderRouteHub() {
    stopPlayback();
    state.flags ||= {};
    state.flags.routeHubUnlocked = true;
    dom.dialogueArea.hidden = true;
    dom.routeHub.hidden = false;
    setBackground("rain");
    renderRouteGrid();
  }

  function renderRouteGrid() {
    dom.routeGrid.innerHTML = "";
    ROUTE_IDS.forEach(id => {
      const person = CAST[id];
      const score = state.affection[id] || 0;
      const card = document.createElement("button");
      card.className = "route-card";
      card.style.setProperty("--card-accent", person.accent);
      card.innerHTML = `
        <span class="route-heart">${state.completed.includes(id) ? "♥" : "♡"}</span>
        <span class="route-chibi">${createChibi(id, "smile", true)}</span>
        <span class="route-card-copy"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.tagline)}</small><small>当前心动 ${score > 0 ? "♡".repeat(Math.min(5, score)) : "未靠近"}</small></span>`;
      card.addEventListener("click", () => startRoute(id));
      dom.routeGrid.append(card);
    });
  }

  function startRoute(id) {
    const route = ROUTES[id];
    if (!route) return;
    state.routeId = id;
    switchBgm("route-story");
    state.timeline = deepCopy(route.script);
    state.index = 0;
    state.affection[id] = (state.affection[id] || 0) + 1;
    if (!state.routeSeen.includes(id)) state.routeSeen.push(id);
    state.chapter = ["个人支线", route.chapter];
    state.currentBg = route.startBg;
    state.currentSprites = [P(id, "center", "neutral")];
    dom.routeHub.hidden = true;
    dom.dialogueArea.hidden = false;
    setBackground(route.startBg);
    renderCurrent();
  }

  function renderEnding() {
    stopPlayback();
    const id = state.routeId;
    const route = ROUTES[id];
    if (!id || !route) return;
    const score = state.affection[id] || 0;
    const rank = score >= 5 ? "best" : score >= 3 ? "good" : "friend";
    const [title, description] = route.endings[rank];
    if (!state.completed.includes(id)) state.completed.push(id);
    setBackground(route.finalBg);
    renderStage([P(id, "center", rank === "friend" ? "smile" : "shy")], id);
    dom.dialogueArea.hidden = true;
    openModal(title, rank === "best" ? "BEST END" : rank === "good" ? "GOOD END" : "FRIEND END", `
      <div class="ending-card">
        <div class="ending-art">${createChibi(id, rank === "friend" ? "smile" : "shy")}</div>
        <h3>${escapeHtml(CAST[id].name)} · ${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="ending-actions">
          <button class="button button-primary" data-modal-action="other-route">选择其他路线</button>
          <button class="button button-glass" data-modal-action="title">返回标题</button>
        </div>
      </div>`);
    persistAuto();
  }

  function setBackground(name) {
    state.currentBg = name;
    dom.background.className = `background bg-${name}`;
    dom.sceneDecor.innerHTML = sceneMarkup(name);
  }

  function sceneMarkup(name) {
    const windows = '<span class="window-grid">' + "<i></i>".repeat(32) + "</span>";
    const notice = '<span class="notice-board">' + "<i></i>".repeat(6) + "</span>";
    const scenes = {
      "campus-dusk": `<span class="decor-mountain m1"></span><span class="decor-mountain m2"></span><span class="decor-building">${windows}</span><span class="decor-stairs"></span>`,
      corridor: `<span class="corridor-lines"></span><span class="door"></span>`,
      interview: `<span class="room-window"></span><span class="long-table"></span>`,
      orientation: `<span class="projector-screen"><span class="penguin-umbrella"></span><span class="penguin-umbrella-stick"></span><span class="penguin-body"><i class="penguin-belly"></i><i class="penguin-glasses g-left"></i><i class="penguin-glasses g-right"></i><i class="penguin-beak"></i><i class="penguin-tie"></i></span><strong class="penguin-caption">高雅人士观察。</strong></span><span class="projector-stand"></span>`,
      clubroom: `<span class="room-window"></span>${notice}<span class="long-table"></span>`,
      canteen: `<span class="pendant" style="left:22%"></span><span class="pendant" style="left:70%"></span><span class="canteen-table" style="left:5%"></span><span class="canteen-table" style="right:5%"></span>`,
      ktv: `<span class="neon n1"></span><span class="neon n2"></span><span class="sofa"></span>`,
      rain: `<span class="decor-mountain m1"></span><span class="decor-building">${windows}</span><span class="rain-lines"></span><span class="puddle"></span>`,
      library: `<span class="shelf" style="left:0"></span><span class="shelf" style="right:0"></span><span class="long-table"></span>`,
      rooftop: `<span class="skyline"></span><span class="city-lights"></span>`,
      "city-night": `<span class="skyline"></span><span class="city-lights"></span><span class="decor-mountain m2"></span>`,
      classroom: `<span class="blackboard"></span><span class="desk-row"></span>`,
      "empty-room": `<span class="room-window"></span><span class="blackboard" style="left:55%;right:6%;height:30%"></span>`
    };
    return scenes[name] || scenes["campus-dusk"];
  }

  function renderStage(sprites, activeSpeaker) {
    dom.stage.innerHTML = "";
    const hasActive = Boolean(CAST[activeSpeaker] && activeSpeaker !== "self");
    dom.stage.classList.toggle("has-active", hasActive);
    sprites.forEach(sprite => {
      if (!CAST[sprite.id]) return;
      const wrapper = document.createElement("div");
      wrapper.className = `sprite sprite-${sprite.position || "center"}`;
      if (hasActive && sprite.id !== activeSpeaker) wrapper.classList.add("is-dim");
      wrapper.dataset.character = sprite.id;
      wrapper.innerHTML = createChibi(sprite.id, sprite.expression || (sprite.id === activeSpeaker ? "smile" : "neutral"));
      dom.stage.append(wrapper);
    });
  }

  function updateStageActive(activeSpeaker) {
    const hasActive = Boolean(CAST[activeSpeaker] && activeSpeaker !== "self");
    dom.stage.classList.toggle("has-active", hasActive);
    [...dom.stage.children].forEach(wrapper => {
      wrapper.classList.toggle("is-dim", hasActive && wrapper.dataset.character !== activeSpeaker);
    });
  }

  function createChibi(id, expression = "neutral", compact = false) {
    const p = CAST[id];
    if (!p) return "";
    const female = ["helaoban", "zhaoweijin", "zhangjie", "xuke", "mengyi", "shiying", "zhiyang", "tongtong"].includes(id);
    const uid = `${id}-${Math.random().toString(36).slice(2, 8)}`;
    const hair = hairMarkup(p.hair, p.hairColor, p.hairAccent || p.hairColor);
    const eyes = eyeMarkup(expression, p.eye);
    const mouth = mouthMarkup(expression);
    const clothes = female
      ? `<path d="M93 235 Q140 206 187 235 L201 361 Q140 385 79 361Z" fill="${p.top}" stroke="#3c3443" stroke-width="7"/><path d="M91 317 L189 317 L214 404 L66 404Z" fill="${p.bottom}" stroke="#3c3443" stroke-width="7"/><path d="M121 230 L140 256 L159 230" fill="none" stroke="${p.accent}" stroke-width="12" stroke-linecap="round"/>`
      : `<path d="M91 232 Q140 208 189 232 L197 372 L83 372Z" fill="${p.top}" stroke="#343746" stroke-width="7"/><path d="M120 228 L140 255 L160 228" fill="none" stroke="${p.accent}" stroke-width="12" stroke-linecap="round"/><path d="M91 352 L137 352 L130 438 L85 438Z M143 352 L189 352 L195 438 L150 438Z" fill="${p.bottom}" stroke="#343746" stroke-width="7"/>`;
    const legs = female
      ? `<path d="M96 397 L130 397 L126 469 L93 469Z M150 397 L184 397 L187 469 L154 469Z" fill="${p.skin}" stroke="#5d4750" stroke-width="6"/>`
      : "";
    return `<svg viewBox="0 0 280 520" role="img" aria-label="${escapeHtml(p.name)}的QQ人立绘" xmlns="http://www.w3.org/2000/svg" style="--chibi-scale:${compact ? .88 : 1}">
      <ellipse cx="140" cy="486" rx="68" ry="13" fill="#11162d" opacity=".18"/>
      ${hair.back}
      ${legs}
      <path d="M99 462 Q111 451 129 462 L130 480 Q107 490 86 477Z M151 462 Q169 451 181 462 L194 477 Q173 490 150 480Z" fill="#303543" stroke="#3a3540" stroke-width="6"/>
      ${clothes}
      <path d="M91 247 Q59 276 67 337" fill="none" stroke="${p.skin}" stroke-width="24" stroke-linecap="round"/>
      <path d="M189 247 Q221 276 213 337" fill="none" stroke="${p.skin}" stroke-width="24" stroke-linecap="round"/>
      <circle cx="140" cy="147" r="78" fill="${p.skin}" stroke="#5b4146" stroke-width="7"/>
      ${hair.front}
      ${eyes}
      <ellipse cx="91" cy="177" rx="18" ry="9" fill="#ee8990" opacity="${["shy", "happy"].includes(expression) ? .52 : .22}"/>
      <ellipse cx="189" cy="177" rx="18" ry="9" fill="#ee8990" opacity="${["shy", "happy"].includes(expression) ? .52 : .22}"/>
      ${mouth}
      <path d="M113 101 Q125 92 134 100 M147 100 Q157 92 168 101" fill="none" stroke="${p.hairColor}" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      ${accessoryMarkup(p.accessory, p.accent)}
      ${propMarkup(p.prop, p.accent)}
      <path d="M110 69 Q127 54 145 59" fill="none" stroke="#fffafc" stroke-width="8" stroke-linecap="round" opacity=".55"/>
    </svg>`;
  }

  function createProtagonist(gender = "female", expression = "smile", compact = false) {
    const isFemale = gender !== "male";
    const isThought = expression === "thought";
    const eyeShift = isThought ? 4 : 0;
    const mouth = isThought
      ? `<path d="M166 206 Q180 201 194 206" fill="none" stroke="#a65f68" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M165 202 Q180 217 196 202" fill="none" stroke="#a65f68" stroke-width="4" stroke-linecap="round"/>`;
    const eyes = `
      <path d="M139 171 Q151 164 162 171 M198 171 Q209 164 221 171" fill="none" stroke="#514552" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="${153 + eyeShift}" cy="181" rx="6" ry="8" fill="#4d596d"/>
      <ellipse cx="${212 + eyeShift}" cy="181" rx="6" ry="8" fill="#4d596d"/>
      <circle cx="${151 + eyeShift}" cy="178" r="2" fill="#fffdfc"/><circle cx="${210 + eyeShift}" cy="178" r="2" fill="#fffdfc"/>`;
    const femaleArt = `
      <ellipse cx="181" cy="592" rx="90" ry="12" fill="#766b83" opacity=".16"/>
      <path d="M107 171 Q102 72 180 63 Q258 72 255 176 L244 330 Q219 353 197 319 L181 347 L161 319 Q140 354 115 330Z" fill="#51434f" stroke="#413843" stroke-width="6"/>
      <path d="M128 431 L167 431 L162 566 L121 566Z M194 431 L232 431 L239 566 L198 566Z" fill="#f3c8bd" stroke="#715b65" stroke-width="5"/>
      <path d="M113 553 Q132 541 160 555 L165 578 Q134 590 101 576Z M199 555 Q228 541 244 556 L259 577 Q229 590 197 579Z" fill="#685b75" stroke="#4d465e" stroke-width="5"/>
      <path d="M119 318 Q179 290 241 318 L258 458 Q181 486 102 458Z" fill="#a89ac9" stroke="#625873" stroke-width="6"/>
      <path d="M125 272 Q181 242 237 273 L245 378 Q181 402 116 378Z" fill="#edaebc" stroke="#735764" stroke-width="6"/>
      <path d="M146 263 Q181 284 216 263 L204 344 L157 344Z" fill="#fff8ef" stroke="#806b71" stroke-width="5"/>
      <path d="M128 285 Q91 309 91 376" fill="none" stroke="#edaebc" stroke-width="30" stroke-linecap="round"/>
      <path d="M234 285 Q269 313 265 373" fill="none" stroke="#edaebc" stroke-width="30" stroke-linecap="round"/>
      <path d="M91 370 Q93 392 111 393" fill="none" stroke="#f3c8bd" stroke-width="18" stroke-linecap="round"/>
      <path d="M265 369 Q262 392 246 394" fill="none" stroke="#f3c8bd" stroke-width="18" stroke-linecap="round"/>
      <rect x="208" y="335" width="70" height="91" rx="8" fill="#fff8e9" stroke="#695d72" stroke-width="5" transform="rotate(7 208 335)"/>
      <path d="M226 356 L260 360 M223 375 L258 379 M221 394 L248 397" stroke="#d58d9d" stroke-width="4" stroke-linecap="round"/>
      <path d="M161 243 L161 271 Q181 286 201 271 L201 242" fill="#f3c8bd" stroke="#705761" stroke-width="5"/>
      <ellipse cx="181" cy="168" rx="67" ry="81" fill="#f3c8bd" stroke="#705761" stroke-width="6"/>
      <path d="M116 162 Q111 81 181 71 Q245 78 249 151 Q217 130 205 101 Q187 131 160 144 Q151 122 145 103 Q135 143 116 162Z" fill="#51434f" stroke="#413843" stroke-width="6"/>
      <path d="M119 158 Q104 166 116 194" fill="none" stroke="#f3c8bd" stroke-width="14" stroke-linecap="round"/>
      ${eyes}${mouth}
      <ellipse cx="137" cy="202" rx="12" ry="6" fill="#ec8e9f" opacity=".25"/><ellipse cx="224" cy="202" rx="12" ry="6" fill="#ec8e9f" opacity=".25"/>
      <path d="M218 111 L235 101" stroke="#e6a4b3" stroke-width="7" stroke-linecap="round"/>
      <path d="M142 82 Q165 66 190 72" fill="none" stroke="#fff8fa" stroke-width="6" stroke-linecap="round" opacity=".38"/>`;
    const maleArt = `
      <ellipse cx="181" cy="592" rx="90" ry="12" fill="#667180" opacity=".16"/>
      <path d="M119 412 L169 412 L165 563 L112 563Z M192 412 L241 412 L249 563 L196 563Z" fill="#596b7e" stroke="#435162" stroke-width="6"/>
      <path d="M108 553 Q136 540 164 554 L170 579 Q135 590 96 577Z M198 554 Q228 540 251 555 L267 577 Q231 590 196 579Z" fill="#4e5264" stroke="#3f4352" stroke-width="5"/>
      <path d="M119 280 Q181 246 243 280 L251 430 Q181 454 111 430Z" fill="#94bed0" stroke="#516977" stroke-width="6"/>
      <path d="M150 274 Q181 291 211 274 L218 371 L143 371Z" fill="#f2bea9" stroke="#745f62" stroke-width="5"/>
      <path d="M118 293 Q82 319 90 385" fill="none" stroke="#94bed0" stroke-width="32" stroke-linecap="round"/>
      <path d="M244 293 Q279 323 270 383" fill="none" stroke="#94bed0" stroke-width="32" stroke-linecap="round"/>
      <path d="M91 380 Q94 403 113 402" fill="none" stroke="#edc2b6" stroke-width="18" stroke-linecap="round"/>
      <path d="M270 378 Q267 401 249 403" fill="none" stroke="#edc2b6" stroke-width="18" stroke-linecap="round"/>
      <path d="M123 282 L145 323 M238 282 L216 323" fill="none" stroke="#f7f1e9" stroke-width="8" stroke-linecap="round"/>
      <path d="M224 284 Q248 315 253 431" fill="none" stroke="#586778" stroke-width="8"/>
      <path d="M160 242 L160 273 Q181 289 202 273 L202 241" fill="#edc2b6" stroke="#6b5860" stroke-width="5"/>
      <ellipse cx="181" cy="166" rx="66" ry="79" fill="#edc2b6" stroke="#6b5860" stroke-width="6"/>
      <path d="M115 154 Q111 91 157 70 L174 48 L190 67 L220 57 L217 78 Q247 91 249 145 Q223 130 207 101 Q181 127 148 137 Q141 117 137 101 Q128 139 115 154Z" fill="#414b59" stroke="#343c49" stroke-width="6" stroke-linejoin="round"/>
      ${eyes}${mouth}
      <ellipse cx="139" cy="201" rx="11" ry="5" fill="#e69298" opacity=".2"/><ellipse cx="223" cy="201" rx="11" ry="5" fill="#e69298" opacity=".2"/>
      <path d="M145 79 Q168 61 194 69" fill="none" stroke="#f7fbff" stroke-width="6" stroke-linecap="round" opacity=".3"/>`;
    const label = isFemale ? "女生主角立绘" : "男生主角立绘";
    const viewBox = compact ? "74 54 214 330" : "0 0 360 610";
    return `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${isFemale ? femaleArt : maleArt}</svg>`;
  }

  function hairMarkup(style, color, accent) {
    const commonFront = `<path d="M70 137 Q76 65 140 57 Q207 64 211 139 Q191 109 176 90 Q166 120 146 135 Q136 111 127 91 Q110 124 70 145Z" fill="${color}" stroke="#493942" stroke-width="7"/>`;
    const styles = {
      short: { back: `<path d="M67 143 Q64 60 140 47 Q216 61 212 145 L192 134 Q184 86 140 75 Q94 85 86 137Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      fluffy: { back: `<path d="M61 141 L52 101 L76 88 L69 58 L102 62 L119 36 L143 51 L169 35 L180 62 L213 57 L205 88 L226 107 L211 146Z" fill="${color}" stroke="#493942" stroke-width="7" stroke-linejoin="round"/>`, front: commonFront },
      long: { back: `<path d="M62 144 Q58 51 140 44 Q222 52 218 150 L218 319 Q188 343 166 305 L140 330 L112 305 Q86 342 61 316Z" fill="${color}" stroke="#493942" stroke-width="7"/><path d="M94 278 Q140 326 187 278" fill="none" stroke="${accent}" stroke-width="12" opacity=".62"/>`, front: commonFront },
      bob: { back: `<path d="M58 148 Q58 52 140 46 Q223 53 221 152 L209 231 L176 217 L140 235 L102 218 L69 230Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      twin: { back: `<path d="M64 139 Q60 55 140 46 Q220 55 216 140Z" fill="${color}" stroke="#493942" stroke-width="7"/><path d="M77 103 Q28 115 38 226 Q54 296 81 210 L98 116Z M203 103 Q252 115 242 226 Q226 296 199 210 L182 116Z" fill="${accent}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      wave: { back: `<path d="M60 143 Q57 54 140 44 Q224 54 221 148 Q236 222 205 310 Q183 332 169 301 Q139 342 109 302 Q90 335 66 309 Q42 228 60 143Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      crop: { back: `<path d="M70 128 Q73 58 140 52 Q207 59 210 128Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: `<path d="M69 126 Q79 65 140 57 Q202 64 211 127 L177 94 L156 120 L134 91 L104 121 L85 100Z" fill="${color}" stroke="#493942" stroke-width="7"/>` },
      neat: { back: `<path d="M67 135 Q67 55 140 48 Q212 59 213 137Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: `<path d="M67 134 Q74 68 141 52 Q178 56 207 91 Q163 86 123 121 L112 87 Q93 116 67 142Z" fill="${color}" stroke="#493942" stroke-width="7"/>` },
      longwave: { back: `<path d="M59 146 Q54 53 140 43 Q226 54 221 150 Q233 218 215 327 Q189 348 168 308 Q142 345 113 309 Q89 345 63 324 Q45 219 59 146Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      sidepony: { back: `<path d="M61 144 Q58 54 140 45 Q218 55 219 145 L202 222 L166 204 L104 213 L68 220Z" fill="${color}" stroke="#493942" stroke-width="7"/><path d="M205 99 Q252 125 231 242 Q208 291 194 214 L181 111Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      swept: { back: `<path d="M67 138 Q66 57 140 48 Q216 59 213 142Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: `<path d="M67 137 Q75 65 148 49 Q190 54 213 101 Q164 81 106 121 L91 93Z" fill="${color}" stroke="#493942" stroke-width="7"/>` },
      braid: { back: `<path d="M61 145 Q56 52 140 44 Q224 55 219 151 L207 262 L171 229 L106 232 L70 264Z" fill="${color}" stroke="#493942" stroke-width="7"/><path d="M202 200 Q229 238 205 273 Q231 302 200 333" fill="none" stroke="${color}" stroke-width="23" stroke-linecap="round"/><circle cx="200" cy="340" r="13" fill="${accent}"/>`, front: commonFront },
      messy: { back: `<path d="M62 142 L53 105 L73 89 L65 62 L98 65 L114 39 L140 53 L160 34 L181 63 L211 55 L205 89 L226 103 L214 146Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      brightlong: { back: `<path d="M61 145 Q55 52 140 43 Q226 53 220 151 L215 325 Q181 349 164 304 L140 334 L113 304 Q94 346 65 322Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: commonFront },
      shortsoft: { back: `<path d="M66 139 Q66 58 140 48 Q215 59 214 141Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: `<path d="M67 137 Q72 74 140 53 Q197 64 212 127 Q185 105 164 91 Q153 118 130 127 Q119 105 103 91 Q92 121 67 141Z" fill="${color}" stroke="#493942" stroke-width="7"/>` },
      mature: { back: `<path d="M68 139 Q68 58 140 48 Q213 60 213 142Z" fill="${color}" stroke="#493942" stroke-width="7"/>`, front: `<path d="M68 137 Q78 69 144 51 Q186 58 211 96 Q174 85 145 101 Q121 115 94 118 L83 96Z" fill="${color}" stroke="#493942" stroke-width="7"/>` }
    };
    return styles[style] || styles.short;
  }

  function eyeMarkup(expression, color) {
    if (expression === "happy") return `<path d="M101 151 Q115 135 129 151 M151 151 Q165 135 179 151" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
    if (["sad", "tired"].includes(expression)) return `<path d="M101 146 Q115 153 129 146 M151 146 Q165 153 179 146" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="154" r="5" fill="${color}"/><circle cx="160" cy="154" r="5" fill="${color}"/>`;
    if (expression === "serious") return `<path d="M101 139 L128 145 M152 145 L179 139" stroke="${color}" stroke-width="6" stroke-linecap="round"/><ellipse cx="117" cy="157" rx="8" ry="11" fill="${color}"/><ellipse cx="163" cy="157" rx="8" ry="11" fill="${color}"/>`;
    return `<ellipse cx="116" cy="153" rx="10" ry="14" fill="${color}"/><ellipse cx="164" cy="153" rx="10" ry="14" fill="${color}"/><circle cx="112" cy="148" r="3" fill="white"/><circle cx="160" cy="148" r="3" fill="white"/>`;
  }

  function mouthMarkup(expression) {
    if (["happy", "smile", "shy"].includes(expression)) return `<path d="M124 187 Q140 201 156 187" fill="none" stroke="#9f5860" stroke-width="6" stroke-linecap="round"/>`;
    if (["sad", "tired"].includes(expression)) return `<path d="M127 198 Q140 186 153 198" fill="none" stroke="#9f5860" stroke-width="5" stroke-linecap="round"/>`;
    if (expression === "serious") return `<path d="M128 192 L152 192" stroke="#8c565b" stroke-width="5" stroke-linecap="round"/>`;
    return `<path d="M132 191 Q140 196 148 191" fill="none" stroke="#9f5860" stroke-width="5" stroke-linecap="round"/>`;
  }

  function accessoryMarkup(type, color) {
    const map = {
      scarf: `<path d="M96 222 Q140 249 184 222 L176 279 Q141 293 104 277Z" fill="${color}" stroke="#3c4851" stroke-width="6"/><path d="M161 263 L186 352 L157 348Z" fill="${color}" stroke="#3c4851" stroke-width="6"/>`,
      bow: `<path d="M187 84 Q215 64 218 94 Q213 119 187 101 Q160 119 160 91 Q164 69 187 84Z" fill="${color}" stroke="#694a52" stroke-width="5"/>`,
      cap: `<path d="M67 83 Q104 40 169 51 Q202 57 219 82 Q137 67 67 95Z" fill="${color}" stroke="#4d4143" stroke-width="7"/><path d="M161 80 Q212 70 232 94 Q192 103 156 95Z" fill="${color}" stroke="#4d4143" stroke-width="6"/>`,
      hairclip: `<path d="M183 91 L207 79" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`,
      star: `<path d="M196 79 L201 91 L215 92 L204 101 L207 115 L196 107 L184 115 L188 101 L177 92 L191 91Z" fill="${color}" stroke="#70434f" stroke-width="4"/>`,
      leaf: `<path d="M191 79 Q218 70 211 99 Q188 108 191 79Z" fill="${color}" stroke="#4f684f" stroke-width="4"/>`,
      earbuds: `<path d="M75 137 Q51 192 83 235" fill="none" stroke="${color}" stroke-width="5"/><circle cx="76" cy="141" r="7" fill="${color}"/>`,
      sun: `<circle cx="198" cy="92" r="12" fill="${color}"/><path d="M198 69V59 M198 125V115 M175 92H165 M231 92H221 M181 75L174 68 M222 116L215 109 M215 75L222 68 M174 116L181 109" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`
    };
    return map[type] || "";
  }

  function propMarkup(type, color) {
    const map = {
      clipboard: `<g transform="translate(44 295) rotate(-8)"><rect width="72" height="104" rx="8" fill="#d6b889" stroke="#4e4750" stroke-width="6"/><rect x="19" y="-7" width="34" height="17" rx="5" fill="${color}"/><path d="M14 31H58 M14 49H51 M14 67H56" stroke="#7e6c59" stroke-width="5"/></g>`,
      microphone: `<g transform="translate(192 294) rotate(17)"><ellipse cx="14" cy="13" rx="16" ry="20" fill="#45485a" stroke="#302f3a" stroke-width="5"/><rect x="9" y="28" width="11" height="75" rx="5" fill="${color}"/></g>`,
      tablet: `<g transform="translate(184 286) rotate(8)"><rect width="70" height="101" rx="10" fill="#3e3d55" stroke="#292936" stroke-width="6"/><rect x="8" y="10" width="54" height="72" rx="4" fill="${color}" opacity=".72"/><path d="M22 50 L34 38 L47 52 L37 66Z" fill="#f8df9e"/><circle cx="35" cy="91" r="4" fill="#d8d4dc"/></g>`,
      laptop: `<g transform="translate(164 302) rotate(7)"><rect width="88" height="61" rx="6" fill="#566977" stroke="#303947" stroke-width="6"/><path d="M-9 62 H99 L87 76 H4Z" fill="#344450"/><circle cx="44" cy="31" r="8" fill="${color}"/></g>`,
      guitar: `<g transform="translate(181 266) rotate(12)"><ellipse cx="34" cy="99" rx="35" ry="44" fill="${color}" stroke="#59444a" stroke-width="6"/><ellipse cx="34" cy="55" rx="26" ry="33" fill="${color}" stroke="#59444a" stroke-width="6"/><circle cx="34" cy="78" r="10" fill="#4a3b43"/><rect x="29" y="-40" width="10" height="102" rx="4" fill="#8b654d"/><path d="M34 -35 V120" stroke="#f3d5ad" stroke-width="2"/></g>`,
      handbag: `<g transform="translate(43 316)"><rect width="68" height="62" rx="14" fill="${color}" stroke="#664952" stroke-width="6"/><path d="M17 4 Q34 -29 51 4" fill="none" stroke="#664952" stroke-width="7"/></g>`,
      basketball: `<g transform="translate(39 317)"><circle cx="35" cy="35" r="34" fill="${color}" stroke="#634544" stroke-width="6"/><path d="M2 35 H68 M35 2 V68 M12 12 Q35 35 58 58 M58 12 Q35 35 12 58" fill="none" stroke="#9a5a34" stroke-width="4"/></g>`,
      book: `<g transform="translate(48 303) rotate(-6)"><rect width="73" height="96" rx="5" fill="${color}" stroke="#3f4655" stroke-width="6"/><path d="M13 26 H58 M13 42 H52 M13 58 H57" stroke="#fff" stroke-opacity=".65" stroke-width="4"/></g>`,
      thermos: `<g transform="translate(52 314)"><rect width="39" height="92" rx="12" fill="${color}" stroke="#5c4d50" stroke-width="6"/><rect x="5" y="-8" width="29" height="17" rx="5" fill="#f0dbc0"/></g>`,
      novel: `<g transform="translate(175 303) rotate(7)"><rect width="70" height="95" rx="5" fill="${color}" stroke="#67454d" stroke-width="6"/><path d="M15 19 Q35 35 55 19 M18 54 H52" fill="none" stroke="#ffe2c6" stroke-width="5"/></g>`,
      cuecard: `<g transform="translate(48 308) rotate(-7)"><rect width="77" height="61" rx="6" fill="${color}" stroke="#4d3b46" stroke-width="6"/><path d="M14 20 H63 M14 35 H57 M14 48 H45" stroke="#f4e3d6" stroke-width="4"/></g><g transform="translate(196 303)"><circle cx="11" cy="11" r="14" fill="#494554"/><rect x="7" y="21" width="9" height="61" rx="4" fill="${color}"/></g>`,
      openbook: `<g transform="translate(42 313)"><path d="M0 9 Q34 -8 62 10 V76 Q32 60 0 73Z M62 10 Q92 -8 122 9 V73 Q92 60 62 76Z" fill="${color}" stroke="#4c4a4b" stroke-width="6"/><path d="M62 10 V76" stroke="#4c4a4b" stroke-width="5"/></g>`,
      memephone: `<g transform="translate(181 287) rotate(7)"><rect width="67" height="112" rx="11" fill="#333943" stroke="#282c34" stroke-width="6"/><rect x="7" y="10" width="53" height="84" rx="6" fill="#f5f0de"/><path d="M20 57 Q14 33 33 26 Q53 32 48 57 Q57 76 34 82 Q11 76 20 57Z" fill="#f2d45c" stroke="#7b734d" stroke-width="3"/><circle cx="27" cy="47" r="4" fill="#315c47"/><circle cx="41" cy="47" r="4" fill="#315c47"/><path d="M28 61 Q34 65 40 61" fill="none" stroke="#6c563e" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="103" r="4" fill="${color}"/></g>`,
      backpack: `<g transform="translate(185 296)"><rect width="68" height="104" rx="22" fill="${color}" stroke="#4f4141" stroke-width="6"/><path d="M16 15 Q34 -8 52 15 M11 65 H57" fill="none" stroke="#e6b08a" stroke-width="6"/></g>`,
      camera: `<g transform="translate(46 309)"><rect width="86" height="60" rx="10" fill="#374852" stroke="#30363e" stroke-width="6"/><circle cx="45" cy="31" r="20" fill="${color}" stroke="#26343d" stroke-width="7"/><rect x="11" y="-9" width="26" height="15" rx="4" fill="#374852"/></g>`,
      phone: `<g transform="translate(194 311) rotate(8)"><rect width="42" height="77" rx="8" fill="#3f4b4c" stroke="#303638" stroke-width="5"/><circle cx="21" cy="66" r="3" fill="${color}"/></g>`,
      keys: `<g transform="translate(193 317)"><circle cx="18" cy="15" r="14" fill="none" stroke="${color}" stroke-width="7"/><path d="M29 25 L58 54 L49 63 L40 54 L33 61 L24 52" fill="none" stroke="${color}" stroke-width="8" stroke-linejoin="round"/></g>`
    };
    return map[type] || "";
  }

  function openModal(title, kicker, html) {
    stopPlayback();
    dom.modalTitle.textContent = title;
    dom.modalKicker.textContent = kicker;
    dom.modalContent.innerHTML = html;
    dom.modalLayer.hidden = false;
  }

  function closeModal() {
    dom.modalLayer.hidden = true;
    dom.modalContent.innerHTML = "";
  }

  function showSaves(mode = "save") {
    const rows = [1, 2, 3].map(index => {
      const data = readJson(`${STORAGE_PREFIX}:slot:${index}`);
      const date = data?.savedAt ? new Date(data.savedAt).toLocaleString("zh-CN", { hour12: false }) : "空存档";
      const routeName = data?.routeId ? CAST[data.routeId]?.name + "支线" : (data ? "共通线" : "尚未记录");
      return `<div class="save-slot">
        <span class="slot-number">SLOT ${index}</span>
        <span><strong>${escapeHtml(data?.playerName || "空白")}</strong><small>${escapeHtml(routeName)} · ${escapeHtml(date)}</small><small>${escapeHtml(data?.preview || "")}</small></span>
        <span class="slot-actions">
          ${mode === "save" ? `<button class="small-button" data-save-slot="${index}">覆盖保存</button>` : ""}
          ${data ? `<button class="small-button" data-load-slot="${index}">读取</button>` : ""}
        </span>
      </div>`;
    }).join("");
    openModal(mode === "save" ? "保存游戏" : "读取游戏", mode === "save" ? "SAVE" : "LOAD", `<div class="slot-grid">${rows}</div>`);
  }

  function showLog() {
    const html = state.backlog.length
      ? `<div class="log-list">${state.backlog.slice().reverse().map(item => `<article class="log-entry"><strong>${escapeHtml(item.thought ? `${item.name} · 心声` : item.name)}</strong><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>`
      : `<p>还没有可以回看的对话。</p>`;
    openModal("对话回看", "BACKLOG", html);
  }

  function showSettings() {
    openModal("游戏设置", "SETTINGS", `
      <div class="setting-row"><div><label>文字速度</label><p>向左更快，向右更慢</p></div><input id="speedSetting" type="range" min="1" max="60" value="${state.settings.textSpeed}" /></div>
      <div class="setting-row"><div><label>界面提示音</label><p>选择与按钮的轻微反馈音</p></div><button class="toggle ${state.settings.sound ? "is-on" : ""}" data-setting="sound">${state.settings.sound ? "开启" : "关闭"}</button></div>
      <div class="setting-row"><div><label>减少动态效果</label><p>关闭打字等待与大部分进场动画</p></div><button class="toggle ${state.settings.reduced ? "is-on" : ""}" data-setting="reduced">${state.settings.reduced ? "开启" : "关闭"}</button></div>
      <div class="setting-row"><div><label>操作提示</label><p>点击对话框或按空格推进；A 自动；S 快进；Esc 关闭菜单。</p></div></div>`);
  }

  function showCast() {
    const canEnterRoutes = routesUnlocked();
    const cards = Object.entries(CAST).filter(([id]) => !["self", "narrator"].includes(id)).map(([id, person]) => {
      const route = Boolean(person.route);
      const seen = state.routeSeen.includes(id) || !route || canEnterRoutes;
      return `<article class="cast-card ${seen ? "" : "is-locked"}">
        <div class="cast-art">${createChibi(id, "smile")}</div>
        <strong>${escapeHtml(person.name)} ${state.completed.includes(id) ? "♥" : ""}</strong>
        <small>${escapeHtml(route ? person.theme : "友情角色")}</small>
        ${route && canEnterRoutes
          ? `<button class="small-button" style="width:100%;margin-top:9px" data-route-jump="${id}">进入支线</button>`
          : route
            ? `<button class="small-button" style="width:100%;margin-top:9px" disabled>雨幕过后解锁</button>`
            : `<small>${escapeHtml(person.tagline)}</small>`}
      </article>`;
    }).join("");
    const notice = canEnterRoutes
      ? "已抵达分线阶段，可以从这里重新选择个人支线。"
      : "人物图鉴仅供查看。个人支线会在完成共通线、抵达“雨幕过后”后解锁。";
    openModal("人物图鉴", "CHARACTERS", `<p class="cast-notice">${notice}</p><div class="cast-grid">${cards}</div>`);
  }

  function routesUnlocked() {
    return Boolean(state.flags?.routeHubUnlocked || state.routeId || state.completed.length);
  }

  function saveSettings() {
    Object.assign(savedSettings, state.settings);
    writeJson(SETTINGS_KEY, state.settings);
  }

  function syncBgm(cue) {
    if (cue && BGM_TRACKS[cue]) {
      switchBgm(cue);
      return;
    }
    if (state.currentMusic && dom.bgmAudio.dataset.track !== state.currentMusic) {
      switchBgm(state.currentMusic);
      return;
    }
    if (state.settings.music && state.currentMusic && dom.bgmAudio.paused) {
      dom.bgmAudio.play().catch(() => {});
    }
    syncMusicButton();
  }

  function switchBgm(trackKey, restart = false) {
    const source = BGM_TRACKS[trackKey];
    if (!source) return;
    const changed = dom.bgmAudio.dataset.track !== trackKey;
    state.currentMusic = trackKey;
    if (changed) {
      dom.bgmAudio.dataset.track = trackKey;
      dom.bgmAudio.src = source;
      dom.bgmAudio.load();
    }
    if (restart && !changed) {
      try { dom.bgmAudio.currentTime = 0; } catch {}
    }
    dom.bgmAudio.loop = true;
    dom.bgmAudio.volume = 0.34;
    if (state.settings.music) dom.bgmAudio.play().catch(() => {});
    else dom.bgmAudio.pause();
    syncMusicButton();
  }

  function stopBgm(reset = false) {
    dom.bgmAudio.pause();
    if (reset) {
      try { dom.bgmAudio.currentTime = 0; } catch {}
    }
    syncMusicButton();
  }

  function toggleMusic() {
    state.settings.music = !state.settings.music;
    saveSettings();
    if (state.settings.music) switchBgm(state.currentMusic || "daily-opening");
    else stopBgm();
    syncMusicButton();
  }

  function syncMusicButton() {
    if (!dom.musicToggle) return;
    const enabled = Boolean(state.settings.music);
    dom.musicToggle.classList.toggle("is-on", enabled);
    dom.musicToggle.setAttribute("aria-pressed", String(enabled));
    dom.musicToggle.title = enabled ? "关闭音乐" : "开启音乐";
    dom.musicToggle.innerHTML = enabled ? "♪<span>音乐</span>" : "×<span>静音</span>";
  }

  function playSound(frequency = 440, duration = 0.04) {
    if (!state.settings.sound) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.018, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch { /* 音频是可选增强项。 */ }
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch { showAffection("当前浏览器不支持全屏切换"); }
  }

  function handleAction(action) {
    switch (action) {
      case "title": stopPlayback(); stopBgm(true); closeModal(); showScreen("title"); break;
      case "save": showSaves("save"); break;
      case "load": showSaves("load"); break;
      case "settings": showSettings(); break;
      case "music": toggleMusic(); break;
      case "log": showLog(); break;
      case "auto": toggleAuto(); break;
      case "skip": toggleSkip(); break;
      case "hide": dom.gameScreen.classList.add("ui-hidden"); dom.restoreUi.hidden = false; break;
      case "fullscreen": toggleFullscreen(); break;
    }
  }

  function bindEvents() {
    dom.newGame.addEventListener("click", () => {
      selectGender(null);
      showScreen("name");
      switchBgm("daily-opening", true);
      setTimeout(() => dom.playerName.focus(), 100);
    });
    dom.continueGame.addEventListener("click", () => restoreSnapshot(readJson(AUTO_KEY)));
    dom.confirmName.addEventListener("click", beginNewGame);
    dom.playerName.addEventListener("input", () => { dom.nameCount.textContent = `${[...dom.playerName.value].length} / 8`; });
    dom.playerName.addEventListener("keydown", event => { if (event.key === "Enter") beginNewGame(); });
    $$("[data-name]").forEach(button => button.addEventListener("click", () => {
      dom.playerName.value = button.dataset.name;
      dom.nameCount.textContent = `${[...button.dataset.name].length} / 8`;
    }));
    $$("[data-gender]").forEach(button => button.addEventListener("click", () => selectGender(button.dataset.gender)));
    dom.dialogueBox.addEventListener("click", advance);
    dom.dialogueBox.addEventListener("keydown", event => { if (["Enter", " "].includes(event.key)) { event.preventDefault(); advance(); } });
    dom.restoreUi.addEventListener("click", () => { dom.gameScreen.classList.remove("ui-hidden"); dom.restoreUi.hidden = true; });
    dom.modalClose.addEventListener("click", closeModal);
    dom.modalLayer.addEventListener("click", event => { if (event.target === dom.modalLayer) closeModal(); });

    document.addEventListener("click", event => {
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (action) handleAction(action);

      const saveSlot = event.target.closest("[data-save-slot]")?.dataset.saveSlot;
      if (saveSlot) {
        writeJson(`${STORAGE_PREFIX}:slot:${saveSlot}`, snapshot());
        playSound(680, 0.06);
        showSaves("save");
      }
      const loadSlot = event.target.closest("[data-load-slot]")?.dataset.loadSlot;
      if (loadSlot) { closeModal(); restoreSnapshot(readJson(`${STORAGE_PREFIX}:slot:${loadSlot}`)); }

      const setting = event.target.closest("[data-setting]")?.dataset.setting;
      if (setting) {
        state.settings[setting] = !state.settings[setting];
        saveSettings();
        showSettings();
      }
      const routeJump = event.target.closest("[data-route-jump]")?.dataset.routeJump;
      if (routeJump) {
        if (!routesUnlocked()) {
          showAffection("完成共通线后才能进入个人支线");
          return;
        }
        closeModal();
        startRoute(routeJump);
      }
      const modalAction = event.target.closest("[data-modal-action]")?.dataset.modalAction;
      if (modalAction === "other-route") {
        closeModal();
        state.routeId = null;
        state.timeline = [H({ bg: "rain", chapter: ["分线选择", "雨幕里想起的人"], sprites: [] })];
        state.index = 0;
        renderCurrent();
      } else if (modalAction === "title") {
        stopBgm(true); closeModal(); showScreen("title");
      }
    });

    dom.modalContent.addEventListener("input", event => {
      if (event.target.id === "speedSetting") {
        state.settings.textSpeed = Number(event.target.value);
        saveSettings();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !dom.modalLayer.hidden) { closeModal(); return; }
      if (!dom.gameScreen.classList.contains("is-active") || !dom.modalLayer.hidden || !dom.routeHub.hidden) return;
      if ([" ", "Enter"].includes(event.key) && !["INPUT", "BUTTON"].includes(document.activeElement.tagName)) { event.preventDefault(); advance(); }
      if (event.key.toLowerCase() === "a") toggleAuto();
      if (event.key.toLowerCase() === "s") toggleSkip();
    });

    window.addEventListener("beforeunload", () => {
      if (dom.gameScreen.classList.contains("is-active") && state.timeline.length) persistAuto();
    });
  }

  function selectGender(gender) {
    selectedGender = ["female", "male"].includes(gender) ? gender : null;
    $$("[data-gender]").forEach(button => {
      const chosen = button.dataset.gender === selectedGender;
      button.classList.toggle("is-selected", chosen);
      button.setAttribute("aria-checked", String(chosen));
    });
    dom.confirmName.disabled = !selectedGender;
    dom.confirmName.textContent = selectedGender ? "写下名字，前往面试" : "选好形象，前往面试";
  }

  function renderGenderOptions() {
    $$("[data-gender-art]").forEach(holder => {
      holder.innerHTML = createProtagonist(holder.dataset.genderArt, "smile", false);
    });
  }

  bindEvents();
  renderGenderOptions();
  syncMusicButton();
  updateContinueButton();
  setBackground("campus-dusk");
})();
