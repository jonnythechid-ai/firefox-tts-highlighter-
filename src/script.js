const textInput = document.getElementById("text");
const reader = document.getElementById("reader");

let utterance;
let spans = [];

function renderWords(text) {
    reader.innerHTML = "";

    const matches = [...text.matchAll(/\S+/g)];

    spans = matches.map(match => {
        const span = document.createElement("span");
        span.className = "word";
        span.textContent = match[0] + " ";
        span.dataset.start = match.index;
        span.dataset.end = match.index + match[0].length;
        reader.appendChild(span);
        return span;
    });
}

function highlightPosition(charIndex) {
    spans.forEach(span => {
        const start = Number(span.dataset.start);
        const end = Number(span.dataset.end);

        span.classList.remove("current");

        if (charIndex >= end) {
            span.classList.add("done");
        } else {
            span.classList.remove("done");
        }

        if (charIndex >= start && charIndex < end) {
            span.classList.add("current");
            span.scrollIntoView({
                block: "center",
                behavior: "smooth"
            });
        }
    });
}

document.getElementById("speakBtn").addEventListener("click", () => {

    speechSynthesis.cancel();

    const text = textInput.value.trim();
    if (!text) return;

    renderWords(text);

    utterance = new SpeechSynthesisUtterance(text);

    utterance.onboundary = (event) => {
        if (typeof event.charIndex === "number") {
            highlightPosition(event.charIndex);
        }
    };

    utterance.onend = () => {
        spans.forEach(span => {
            span.classList.remove("current");
            span.classList.add("done");
        });
    };

    speechSynthesis.speak(utterance);
});

document.getElementById("stopBtn").addEventListener("click", () => {
    speechSynthesis.cancel();

    spans.forEach(span => {
        span.classList.remove("current");
    });
});

renderWords(textInput.value);