
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const text = `في الاول كدا عايزه اقولك اني بحبك اوي وبدعي من ربنا دايما انك تفضل في حياتي ويديمك نعمه فيها  كل سنه وانت طيب ياحياتي معاك، كل لحظة بتبقى ذكرى مش بتتنسى🫂♥️`

const words = text.trim().split(/\s+/);

let index = 0;

function typeWord() {

    if (index < words.length) {

        loveText.textContent += words[index] + " ";

        index++;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {

    window.location.href = "Photo.html";

});
// ================================
// Background Music
// ================================

const music = new Audio("./Music/song.mp3");

music.loop = true;
music.volume = 0.5;

// Restore saved time
const savedTime = localStorage.getItem("musicTime");

if (savedTime) {
    music.currentTime = parseFloat(savedTime);
}

// Restore music state
const musicPlaying = localStorage.getItem("musicPlaying");

if (musicPlaying === "true") {
    document.addEventListener("click", startMusic, { once: true });
}

// Start music
function startMusic() {
    music.play()
        .then(() => {
            localStorage.setItem("musicPlaying", "true");
        })
        .catch(() => { });
}

// Save current time
setInterval(() => {
    if (!music.paused) {
        localStorage.setItem("musicTime", music.currentTime);
    }
}, 1000);

// Save before leaving page
window.addEventListener("beforeunload", () => {
    localStorage.setItem("musicTime", music.currentTime);
    localStorage.setItem("musicPlaying", !music.paused);
});

 