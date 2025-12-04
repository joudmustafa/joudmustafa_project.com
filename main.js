// main.js

// ================== MODAL POPUPS ==================
function showMicrogliaInfo() {
    document.getElementById('popup-title').textContent = "Microglia: Cell Structure & Function";
    document.getElementById('popup-desc').textContent =
        "Microglia are immune cells of the brain and spinal cord. They are small, spider-like, and mobile. They constantly 'check' synapses for integrity and can change state to fight pathogens and clean up cellular debris.";
    document.getElementById('popup-modal').style.display = 'block';
    document.getElementById('microglia-audio-controls').style.display = 'block';
}

function showAstrocyteInfo() {
    document.getElementById('popup-title').textContent = "Astrocyte Analogy: Cactus";
    document.getElementById('popup-desc').textContent =
        "This cactus model illustrates the parts of an astrocyte cell: the center is the cell body (soma), surrounded by extensions (endfeet), with cloud-like regions representing supportive functions.";
    document.getElementById('popup-modal').style.display = 'block';
    document.getElementById('astrocyte-audio-controls').style.display = 'block';
}

function closePopup() {
    document.getElementById('popup-modal').style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == document.getElementById('popup-modal')) closePopup();
};

// ================== TYPEWRITER & TIPS ==================
let tipIndex = 0;
let charIndex = 0;
let typingSpeed = 50;
let typingInterval;
let autoReading = false; // Only read audio when 'talk' command is used

function typeTip() {
    const tipText = document.getElementById('tip-text');
    if (charIndex < tips[tipIndex].length) {
        tipText.textContent += tips[tipIndex].charAt(charIndex);
        charIndex++;
    } else {
        clearInterval(typingInterval);
    }
}

function nextTip() {
    clearInterval(typingInterval);
    charIndex = 0;
    tipIndex = (tipIndex + 1) % tips.length;
    document.getElementById('tip-text').textContent = '';
    typingInterval = setInterval(typeTip, typingSpeed);
}

window.addEventListener('load', () => {
    typingInterval = setInterval(typeTip, typingSpeed);
});

// ================== AUDIO ==================
let speech = new SpeechSynthesisUtterance();
speech.lang = 'en-US';

function playAudio(type) {
    if(type === 'microglia') speech.text = "Microglia are immune cells of the brain and spinal cord...";
    else if(type === 'astrocyte') speech.text = "This cactus model illustrates the parts of an astrocyte cell...";
    else if(type === 'tip') speech.text = tips[tipIndex];

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function stopAudio() {
    window.speechSynthesis.cancel();
}

// ================== DARK MODE ==================
const darkModeBtn = document.getElementById('toggleDarkMode');

function toggleDarkMode(mode = null) {
    if(mode === 'dark') document.body.classList.add('dark-mode');
    else if(mode === 'light') document.body.classList.remove('dark-mode');
    else document.body.classList.toggle('dark-mode');
}

darkModeBtn.addEventListener('click', () => toggleDarkMode());

// ================== VOICE RECOGNITION ==================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if(SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.start();

    recognition.onresult = function(event) {
        const transcript = event.results[event.results.length-1][0].transcript.trim().toLowerCase();
        console.log('Heard:', transcript);

        if(transcript.includes('dark mode')) toggleDarkMode('dark');
        else if(transcript.includes('light mode')) toggleDarkMode('light');
        else if(transcript.includes('next tip')) nextTip();
        else if(transcript.includes('talk')) playAudio('tip');
        else if(transcript.includes('pause')) stopAudio();
    }

    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
    }
} else {
    console.warn("Your browser does not support voice recognition.");
}

// ================== SCROLL ANIMATION ==================
function handleScrollAnimation() {
    const sections = document.querySelectorAll('section');
    const triggerBottom = window.innerHeight / 5 * 4;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < triggerBottom) section.classList.add('visible');
    });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);
