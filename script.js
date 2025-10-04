let voices = [];

function loadVoices() {
  voices = speechSynthesis.getVoices();
  const voiceSelect = document.getElementById("voiceSelect");
  voiceSelect.innerHTML = "";
  voices.forEach((voice, i) => {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = `${voice.name} - ${voice.lang}`;
    voiceSelect.appendChild(option);
  });
}

speechSynthesis.onvoiceschanged = loadVoices;

function speakText() {
  const text = document.getElementById("textInput").value;
  const voiceSelect = document.getElementById("voiceSelect");
  const utterance = new SpeechSynthesisUtterance(text);

  if (voices.length > 0) {
    utterance.voice = voices[voiceSelect.value];
  }
  speechSynthesis.speak(utterance);
}

loadVoices();
