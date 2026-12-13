const textRef = document.getElementById("text");
const translateBtnRef = document.getElementById("translateBtn");
const messageRef = document.getElementById("message");
const resultRef = document.getElementById("result");
const readBtnRef = document.getElementById("readBtn");

// ---------- Translation ----------

let lastRequest = 0; // number of the last translation request

async function showTranslation() {
  const text = textRef.value.trim();
  if (text === "") {
    return;
  }

  lastRequest++;
  const request = lastRequest;
  messageRef.innerText = "Translating...";
  resultRef.innerText = "";
  readBtnRef.hidden = true;

  let translation = "";
  let message = "";
  try {
    translation = await translate(text);
  } catch (error) {
    message = "Error: " + error.message;
  }

  // Ignore this answer if another translation was requested in the meantime
  if (request === lastRequest) {
    messageRef.innerText = message;
    resultRef.innerText = translation;
    readBtnRef.hidden = (translation === "");
  }
}

translateBtnRef.addEventListener("click", showTranslation);

// ---------- Text selected in the web page (copied by background.js) ----------

function pasteSelection(selection) {
  chrome.storage.session.remove("selection"); // each selection is used only once
  textRef.value = selection;
  showTranslation();
}

// Case 1: the context menu has just opened the side panel
chrome.storage.session.get("selection").then((data) => {
  if (data.selection) {
    pasteSelection(data.selection);
  }
});

// Case 2: the side panel was already open
chrome.storage.session.onChanged.addListener((changes) => {
  if (changes.selection?.newValue) {
    pasteSelection(changes.selection.newValue);
  }
});

// ---------- Read aloud (text-to-speech) ----------

speechSynthesis.getVoices(); // the first call makes Chrome load the list of voices

readBtnRef.addEventListener("click", () => {
  const arabicVoice = speechSynthesis.getVoices().find((voice) => voice.lang.startsWith("ar"));
  if (!arabicVoice) {
    messageRef.innerText = "No Arabic voice is installed on this computer.";
    return;
  }

  const utterance = new SpeechSynthesisUtterance(resultRef.innerText);
  utterance.voice = arabicVoice;
  utterance.lang = arabicVoice.lang;
  speechSynthesis.cancel(); // stop the previous reading
  speechSynthesis.speak(utterance);
});
