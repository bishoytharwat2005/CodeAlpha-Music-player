const songs = [
    {
        title: "Radioactive",
        artist: "Imagine Dragons",
        src: "./audio/Believer - Imagine Dragons.mp3",
        image: "./image/images.jpg"
    },
    {
        title: "Set Fire To The Rain",
        artist: "Adele",
        src: "./audio/Adele - Set Fire To The Rain.mp3",
        image: "./image/song 2 .jpg"
    },
    {
        title: "C'Est La Vie",
        artist: "Khaled",
        src: "./audio/Khaled - C'Est La Vie.mp3",
        image: "./image/song3.jpg"
    },
    {
        title: "Rainy Night",
        artist: "Artist 4",
        src: "./audio/Rainy Night.mp3",
        image: "./image/song 4.jpg"
    },
    {
        title: "Nice",
        artist: "Artist 5",
        src: "./audio/Song 5.mp3",
        image: "./image/song5.jpg"
    }
];

const audio = document.querySelector("#audio");
const playBtn = document.querySelector("#playBtn");
const playIcon = document.querySelector("#playIcon");
const progress = document.querySelector("#progress");
const songTitle = document.querySelector("#songTitle");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const currentTime = document.querySelector("#currentTime");
const duration = document.querySelector("#duration");
const image = document.querySelector(".image");
const artistName = document.querySelector("#artistName");

let currentSong = 0;

// تحميل الأغنية
function loadSong(index) {
    audio.src = songs[index].src;
    songTitle.textContent = songs[index].title;

    if (artistName) {
        artistName.textContent = songs[index].artist;
    }

    image.src = songs[index].image;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}

// تشغيل الأغنية
function playSong() {
    audio.play();

    playIcon.className =
        "hgi hgi-stroke hgi-rounded hgi-pause text-white";

    image.style.animation = "spin 8s linear infinite";
}

// إيقاف الأغنية
function pauseSong() {
    audio.pause();

    playIcon.className =
        "hgi hgi-stroke hgi-rounded hgi-play text-white";

    image.style.animation = "none";
}

// تنسيق الوقت
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// أول أغنية
loadSong(currentSong);

// زر التشغيل والإيقاف
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// الأغنية التالية
nextBtn.addEventListener("click", () => {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

// الأغنية السابقة
prevBtn.addEventListener("click", () => {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();
});

// تحديث شريط التقدم
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value =
            (audio.currentTime / audio.duration) * 100;
    }

    currentTime.textContent =
        formatTime(audio.currentTime);
});

// إظهار مدة الأغنية
audio.addEventListener("loadedmetadata", () => {
    duration.textContent =
        formatTime(audio.duration);
});

// التحكم في شريط التقدم
progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// تشغيل الأغنية التالية تلقائياً
audio.addEventListener("ended", () => {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

// إضافة Animation للصورة
const style = document.createElement("style");

style.textContent = `
@keyframes spin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
`;

document.head.appendChild(style);