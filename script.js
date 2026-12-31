
// مشغل الراديو

const radio = document.getElementById("radio-audio");

const playButton = document.getElementById("radio-play");

const pauseButton = document.getElementById("radio-pause");

// تشغيل الصوت

playButton.addEventListener("click", function() {
    radio.play();
});

// إيقاف مؤقت

pauseButton.addEventListener("click", function() {
    radio.pause();
});

