/****************************
 * AI Input Intelligence MVP
 * content.js
 ****************************/

/* -------- GLOBAL STATE -------- */

let lastInputTime = Date.now();
let activeElement = null;
let suggestionElement = null;
let isSuggesting = false;

/* -------- HELPERS -------- */

function isValidInput(el) {
  if (!el) return false;
  if (el.tagName === "TEXTAREA") return true;
  if (el.isContentEditable) return true;
  return false;
}

function getText(el) {
  if (el.tagName === "TEXTAREA") return el.value;
  if (el.isContentEditable) return el.innerText;
  return "";
}

/* -------- INPUT TRACKING -------- */

document.addEventListener("input", (e) => {
  const el = e.target;
  if (!isValidInput(el)) return;

  activeElement = el;
  lastInputTime = Date.now();
  clearSuggestion();
});

/* -------- PAUSE DETECTION -------- */

setInterval(() => {
  if (!activeElement) return;
  if (isSuggesting) return;

  const now = Date.now();
  const elapsed = now - lastInputTime;

  // Thinking pause threshold
  if (elapsed > 700) {
    trySuggest(activeElement);
  }
}, 200);

/* -------- FAKE AI (TEMPORARY) -------- */

function fakeAISuggest(text) {
  const trimmed = text.trim();

  if (trimmed.endsWith("I am writing to")) {
    return " express my interest in the role.";
  }

  if (trimmed.endsWith("This project aims to")) {
    return " improve productivity by reducing context switching.";
  }

  if (trimmed.endsWith("The goal of this system is to")) {
    return " assist users while they are thinking, not after.";
  }

  return null;
}

/* -------- SUGGESTION LOGIC -------- */

function trySuggest(el) {
  const text = getText(el);
  if (!text || text.length < 10) return;

  const suggestion = fakeAISuggest(text);
  if (!suggestion) return;

  showSuggestion(el, suggestion);
}

/* -------- GHOST TEXT RENDERING -------- */

function showSuggestion(el, suggestion) {
  if (suggestionElement) return;

  isSuggesting = true;

  suggestionElement = document.createElement("div");
  suggestionElement.className = "ai-ghost-text";
  suggestionElement.innerText = suggestion;

  document.body.appendChild(suggestionElement);

  positionSuggestion(el);
}

function positionSuggestion(el) {
  const rect = el.getBoundingClientRect();

  suggestionElement.style.position = "absolute";
  suggestionElement.style.left = rect.left + 8 + "px";
  suggestionElement.style.top = rect.bottom + window.scrollY + "px";
  suggestionElement.style.zIndex = 9999;
}

/* -------- ACCEPT / DISMISS -------- */

document.addEventListener("keydown", (e) => {
  if (e.key === "Tab" && suggestionElement && activeElement) {
    e.preventDefault();
    acceptSuggestion();
  }

  if (e.key === "Escape") {
    clearSuggestion();
  }
});

function acceptSuggestion() {
  const suggestion = suggestionElement.innerText;

  if (activeElement.tagName === "TEXTAREA") {
    activeElement.value += suggestion;
  } else if (activeElement.isContentEditable) {
    activeElement.innerText += suggestion;
  }

  clearSuggestion();
}

function clearSuggestion() {
  if (suggestionElement) {
    suggestionElement.remove();
    suggestionElement = null;
    isSuggesting = false;
  }
}
