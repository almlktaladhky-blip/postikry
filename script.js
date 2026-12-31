
// =================================
// 1. شاشة الدخول بكلمة المرور
// =================================

const correctPassword = "Hamodody";

const loginScreen = document.getElementById("login-screen");
const websiteContent = document.getElementById("website-content");
const passwordInput = document.getElementById("password-input");
const loginButton = document.getElementById("login-button");
const loginError = document.getElementById("login-error");

function login() {
    if (passwordInput.value === correctPassword) {
        loginScreen.style.display = "none";
        websiteContent.hidden = false;
    } else {
        loginError.textContent = "كلمة المرور غير صحيحة، حاولي مرة أخرى.";
        passwordInput.value = "";
    }
}

loginButton.addEventListener("click", login);

passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        login();
    }
});


// =================================
// 2. عداد الوقت منذ 6 ديسمبر 2022
// =================================

const startDate = new Date(2022, 11, 6);

function updateCounter() {
    const now = new Date();
    let difference = now - startDate;

    if (difference < 0) return;

    const totalSeconds = Math.floor(difference / 1000);

    const years = Math.floor(
        totalSeconds / (365.2425 * 24 * 60 * 60)
    );

    const remainingAfterYears =
        totalSeconds - Math.floor(years * 365.2425 * 24 * 60 * 60);

    const days = Math.floor(
        remainingAfterYears / (24 * 60 * 60)
    );

    const hours = Math.floor(
        (remainingAfterYears % (24 * 60 * 60)) / 3600
    );

    const minutes = Math.floor(
        (remainingAfterYears % 3600) / 60
    );

    const seconds = remainingAfterYears % 60;

    document.getElementById("years").textContent = years;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);


// =================================
// 3. زر اكتشاف الحكاية
// =================================

const startStoryButton = document.getElementById("start-story");

startStoryButton.addEventListener("click", function() {
    document.getElementById("story").scrollIntoView({
        behavior: "smooth"
    });
});


// =================================
// 4. المفاجأة
// =================================

const surpriseButton = document.getElementById("surprise-button");
const surpriseMessage = document.getElementById("surprise-message");

surpriseButton.addEventListener("click", function() {
    surpriseMessage.hidden = false;
    surpriseButton.textContent = "المفاجأة اتفتحت ✨";
    surpriseButton.disabled = true;
});


// =================================
// 5. الراديو
// =================================

const radioAudio = document.getElementById("radio-audio");

const radioPlay = document.getElementById("radio-play");
const radioPause = document.getElementById("radio-pause");
const radioNext = document.getElementById("radio-next");
const radioPrev = document.getElementById("radio-prev");

const radioVolume = document.getElementById("radio-volume");
const radioTrackName = document.getElementById("radio-track-name");

// المقاطع الصوتية هنضيفها لاحقاً
const tracks = [];

let currentTrack = 0;

function loadTrack() {
    if (tracks.length === 0) {
        radioTrackName.textContent = "المقاطع ستُضاف لاحقاً";
        return;
    }

    radioAudio.src = tracks[currentTrack].src;
    radioTrackName.textContent = tracks[currentTrack].name;
}

radioPlay.addEventListener("click", function() {
    if (tracks.length === 0) {
        radioTrackName.textContent = "انتظري إضافة المقاطع الصوتية";
        return;
    }

    radioAudio.play();
});

radioPause.addEventListener("click", function() {
    radioAudio.pause();
});

radioVolume.addEventListener("input", function() {
    radioAudio.volume = radioVolume.value;
});

radioNext.addEventListener("click", function() {
    if (tracks.length === 0) return;

    currentTrack = (currentTrack + 1) % tracks.length;
    loadTrack();
    radioAudio.play();
});

radioPrev.addEventListener("click", function() {
    if (tracks.length === 0) return;

    currentTrack =
        (currentTrack - 1 + tracks.length) % tracks.length;

    loadTrack();
    radioAudio.play();
});

radioAudio.volume = 0.5;
loadTrack();
