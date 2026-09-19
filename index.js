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
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const progress = document.querySelector("#progress");
const volume = document.querySelector("#volume");
const muteBtn = document.querySelector("#muteBtn");
const volumeIcon = document.querySelector("#volumeIcon");
const songTitle = document.querySelector("#songTitle");
const artistName = document.querySelector("#artistName");
const albumImage = document.querySelector("#albumImage");
const coverContainer = document.querySelector("#coverContainer");
const currentTime = document.querySelector("#currentTime");
const duration = document.querySelector("#duration");
const playlist = document.querySelector("#playlist");
const playlistSearch = document.querySelector("#playlistSearch");
const searchInput = document.querySelector("#searchInput");
const trackNumber = document.querySelector("#trackNumber");
const songCount = document.querySelector("#songCount");
const totalTracks = document.querySelector("#totalTracks");
const favoriteBtn = document.querySelector("#favoriteBtn");
const favoriteIcon = document.querySelector("#favoriteIcon");
const shuffleBtn = document.querySelector("#shuffleBtn");
const repeatBtn = document.querySelector("#repeatBtn");
const visualizer = document.querySelector("#visualizer");
const sidebarName = document.querySelector("#sidebarName");

let currentSong = 0;
let isShuffle = false;
let isRepeat = false;
let isFavorite = false;
let previousVolume = 1;
let visualizerInterval = null;

function formatTime(time) {
    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
        .toString()
        .padStart(2, "0");

    return `${minutes}:${seconds}`;
}

function loadUser() {
    const savedName = localStorage.getItem("soundifyName");

    if (savedName && sidebarName) {
        sidebarName.textContent = savedName;
    }
}

function loadSong(index) {
    currentSong = index;

    const song = songs[currentSong];

    audio.src = song.src;
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumImage.src = song.image;

    trackNumber.textContent =
        `Track ${String(currentSong + 1).padStart(2, "0")}`;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    progress.value = 0;

    isFavorite = false;

    updateFavorite();
    renderPlaylist();
    updateSearchResults();
    updatePageTitle();

    coverContainer.classList.remove(
        "animate-[spin_8s_linear_infinite]"
    );

    stopVisualizer();
}

function playSong() {
    audio.play()
        .then(() => {
            playIcon.className =
                "hgi hgi-stroke hgi-rounded hgi-pause text-2xl";

            coverContainer.classList.add(
                "animate-[spin_8s_linear_infinite]"
            );

            startVisualizer();
        })
        .catch(() => {});
}

function pauseSong() {
    audio.pause();

    playIcon.className =
        "hgi hgi-stroke hgi-rounded hgi-play text-2xl";

    coverContainer.classList.remove(
        "animate-[spin_8s_linear_infinite]"
    );

    stopVisualizer();
}

function togglePlay() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
}

function nextSong() {
    if (isShuffle) {
        let randomIndex;

        do {
            randomIndex =
                Math.floor(Math.random() * songs.length);
        } while (
            songs.length > 1 &&
            randomIndex === currentSong
        );

        currentSong = randomIndex;
    } else {
        currentSong =
            (currentSong + 1) % songs.length;
    }

    loadSong(currentSong);
    playSong();
}

function previousSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    currentSong =
        (currentSong - 1 + songs.length) % songs.length;

    loadSong(currentSong);
    playSong();
}

function updateFavorite() {
    if (isFavorite) {
        favoriteIcon.className =
            "hgi hgi-solid hgi-rounded hgi-favourite text-xl text-red-500";

        favoriteBtn.classList.add(
            "bg-red-500/10",
            "text-red-500"
        );
    } else {
        favoriteIcon.className =
            "hgi hgi-stroke hgi-rounded hgi-favourite text-xl";

        favoriteBtn.classList.remove(
            "bg-red-500/10",
            "text-red-500"
        );
    }
}

function updateVolumeIcon() {
    const value = Number(volume.value);

    if (value === 0 || audio.muted) {
        volumeIcon.className =
            "hgi hgi-stroke hgi-rounded hgi-volume-off";
        return;
    }

    if (value < 0.5) {
        volumeIcon.className =
            "hgi hgi-stroke hgi-rounded hgi-volume-low";
        return;
    }

    volumeIcon.className =
        "hgi hgi-stroke hgi-rounded hgi-volume-high";
}

function renderPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.dataset.index = index;

        const isActive = index === currentSong;

        button.className = `
            group
            w-full
            flex
            items-center
            gap-3
            p-3
            rounded-2xl
            border
            text-left
            transition-all
            duration-300
            ${
                isActive
                    ? "bg-green-500/10 border-green-500/20"
                    : "bg-transparent border-transparent hover:bg-white/[0.04] hover:border-white/5"
            }
        `;

        button.innerHTML = `
            <div class="relative w-12 h-12 shrink-0">

                <img
                    src="${song.image}"
                    alt="${song.title}"
                    class="w-full h-full object-cover rounded-xl"
                >

                ${
                    isActive
                        ? `
                        <div class="absolute inset-0 rounded-xl bg-black/50 flex items-center justify-center">

                            <div class="flex items-end gap-0.5 h-4">

                                <span class="w-1 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <span class="w-1 h-4 bg-green-400 rounded-full animate-pulse"></span>
                                <span class="w-1 h-3 bg-green-400 rounded-full animate-pulse"></span>

                            </div>

                        </div>
                        `
                        : ""
                }

            </div>

            <div class="min-w-0 flex-1">

                <p
                    class="text-sm font-medium truncate ${
                        isActive
                            ? "text-green-400"
                            : "text-slate-200"
                    }"
                >
                    ${song.title}
                </p>

                <p class="text-[11px] text-slate-600 truncate mt-1">
                    ${song.artist}
                </p>

            </div>

            <span
                class="text-[10px] text-slate-700 group-hover:text-slate-400"
            >
                ${String(index + 1).padStart(2, "0")}
            </span>
        `;

        button.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        playlist.appendChild(button);
    });

    songCount.textContent =
        `${songs.length} ${songs.length === 1 ? "Song" : "Songs"}`;

    totalTracks.textContent = songs.length;
}

function updateSearchResults() {
    const playlistValue =
        playlistSearch?.value
            .toLowerCase()
            .trim() || "";

    const globalValue =
        searchInput?.value
            .toLowerCase()
            .trim() || "";

    const value =
        playlistValue || globalValue;

    document
        .querySelectorAll("#playlist > button")
        .forEach(button => {
            const index =
                Number(button.dataset.index);

            const song = songs[index];

            const matches =
                song.title
                    .toLowerCase()
                    .includes(value) ||
                song.artist
                    .toLowerCase()
                    .includes(value);

            button.style.display =
                matches ? "flex" : "none";
        });
}

function updatePageTitle() {
    document.title =
        `${songs[currentSong].title} — Soundify`;
}

function startVisualizer() {
    stopVisualizer();

    if (!visualizer) {
        return;
    }

    visualizerInterval = setInterval(() => {
        visualizer.innerHTML = "";

        const bars = 28;

        for (let i = 0; i < bars; i++) {
            const bar = document.createElement("span");

            const height =
                Math.floor(
                    Math.random() * 24
                ) + 4;

            bar.style.height =
                `${height}px`;

            bar.className =
                "w-1 rounded-full bg-green-400 transition-all duration-150";

            visualizer.appendChild(bar);
        }
    }, 150);
}

function stopVisualizer() {
    if (visualizerInterval) {
        clearInterval(visualizerInterval);
        visualizerInterval = null;
    }

    if (visualizer) {
        visualizer.innerHTML = "";

        for (let i = 0; i < 28; i++) {
            const bar =
                document.createElement("span");

            bar.className =
                "w-1 h-1 rounded-full bg-green-400/40";

            visualizer.appendChild(bar);
        }
    }
}

playBtn.addEventListener(
    "click",
    togglePlay
);

nextBtn.addEventListener(
    "click",
    nextSong
);

prevBtn.addEventListener(
    "click",
    previousSong
);

audio.addEventListener(
    "play",
    () => {
        playIcon.className =
            "hgi hgi-stroke hgi-rounded hgi-pause text-2xl";

        coverContainer.classList.add(
            "animate-[spin_8s_linear_infinite]"
        );

        startVisualizer();
    }
);

audio.addEventListener(
    "pause",
    () => {
        playIcon.className =
            "hgi hgi-stroke hgi-rounded hgi-play text-2xl";

        coverContainer.classList.remove(
            "animate-[spin_8s_linear_infinite]"
        );

        stopVisualizer();
    }
);

audio.addEventListener(
    "timeupdate",
    () => {
        if (!audio.duration) {
            return;
        }

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);

        duration.textContent =
            formatTime(audio.duration);
    }
);

audio.addEventListener(
    "loadedmetadata",
    () => {
        duration.textContent =
            formatTime(audio.duration);
    }
);

progress.addEventListener(
    "input",
    () => {
        if (!audio.duration) {
            return;
        }

        audio.currentTime =
            (progress.value / 100) *
            audio.duration;
    }
);

volume.addEventListener(
    "input",
    () => {
        const value =
            Number(volume.value);

        audio.volume = value;
        audio.muted = value === 0;

        if (value > 0) {
            previousVolume = value;
        }

        updateVolumeIcon();
    }
);

muteBtn.addEventListener(
    "click",
    () => {
        if (
            audio.muted ||
            audio.volume === 0
        ) {
            audio.muted = false;

            audio.volume =
                previousVolume || 1;

            volume.value =
                previousVolume || 1;
        } else {
            previousVolume =
                audio.volume;

            audio.muted = true;
            volume.value = 0;
        }

        updateVolumeIcon();
    }
);

favoriteBtn.addEventListener(
    "click",
    () => {
        isFavorite = !isFavorite;
        updateFavorite();
    }
);

shuffleBtn.addEventListener(
    "click",
    () => {
        isShuffle = !isShuffle;

        if (isShuffle) {
            shuffleBtn.classList.add(
                "text-green-400",
                "bg-green-500/10"
            );
        } else {
            shuffleBtn.classList.remove(
                "text-green-400",
                "bg-green-500/10"
            );
        }
    }
);

repeatBtn.addEventListener(
    "click",
    () => {
        isRepeat = !isRepeat;

        if (isRepeat) {
            repeatBtn.classList.add(
                "text-green-400",
                "bg-green-500/10"
            );
        } else {
            repeatBtn.classList.remove(
                "text-green-400",
                "bg-green-500/10"
            );
        }
    }
);

audio.addEventListener(
    "ended",
    () => {
        if (isRepeat) {
            audio.currentTime = 0;
            playSong();
            return;
        }

        nextSong();
    }
);

playlistSearch?.addEventListener(
    "input",
    () => {
        if (searchInput) {
            searchInput.value = "";
        }

        updateSearchResults();
    }
);

searchInput?.addEventListener(
    "input",
    () => {
        if (playlistSearch) {
            playlistSearch.value = "";
        }

        updateSearchResults();
    }
);

document.addEventListener(
    "keydown",
    event => {
        const tag =
            document.activeElement?.tagName;

        if (
            tag === "INPUT" ||
            tag === "TEXTAREA"
        ) {
            return;
        }

        if (event.code === "Space") {
            event.preventDefault();
            togglePlay();
        }

        if (event.key === "ArrowRight") {
            nextSong();
        }

        if (event.key === "ArrowLeft") {
            previousSong();
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();

            const newVolume =
                Math.min(
                    1,
                    audio.volume + 0.1
                );

            audio.volume = newVolume;
            volume.value = newVolume;
            audio.muted = false;

            updateVolumeIcon();
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();

            const newVolume =
                Math.max(
                    0,
                    audio.volume - 0.1
                );

            audio.volume = newVolume;
            volume.value = newVolume;
            audio.muted = newVolume === 0;

            updateVolumeIcon();
        }
    }
);

document.querySelectorAll(
    "aside nav button"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            document
                .querySelectorAll(
                    "aside nav button"
                )
                .forEach(item => {

                    item.classList.remove(
                        "bg-green-500/10",
                        "text-green-400"
                    );

                    item.classList.add(
                        "text-slate-500"
                    );
                });

            button.classList.remove(
                "text-slate-500"
            );

            button.classList.add(
                "bg-green-500/10",
                "text-green-400"
            );
        }
    );
});

document.querySelectorAll(
    "header button"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            button.classList.toggle(
                "bg-green-500/10"
            );

            button.classList.toggle(
                "text-green-400"
            );
        }
    );
});

audio.volume = 1;
volume.value = 1;

updateVolumeIcon();
loadUser();
renderPlaylist();
loadSong(currentSong);
stopVisualizer();