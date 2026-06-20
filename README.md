# 🎵 Sleek Music Player

A modern, responsive, and minimalist web-based Music Player built with a clean-code approach. This project focuses on delivering a premium audio-listening experience featuring seamless UI animations, real-time track progress tracking, and intuitive media controls.

---

## ✨ Features

*   **Dynamic Audio Control:** Full play, pause, next, and previous functionality powered by the HTML5 Audio API.
*   **Continuous Animation State:** Album art features a smooth CSS rotation animation that gracefully pauses and resumes in place (`animationPlayState`), preventing abrupt visual resets.
*   **Interactive Track Scrubbing:** A real-time progress bar synced to the audio track duration allowing seamless navigation through songs.
*   **Automated Playlist Flow:** Automatically transitions to the next track in sequence once the current song ends.
*   **Modern Sleek Interface:** A clean, glassmorphic dark-mode UI styled utilizing the latest utility classes from Tailwind CSS v4.

---

## 🛠️ Tech Stack

*   **Markup:** HTML5
*   **Styling:** Tailwind CSS v4
*   **Iconography:** Hugeicons Stroke Rounded
*   **Logic:** Vanilla JavaScript (ES6+ Architecture)

---

## 📁 Project Structure

```text
├── index.html          # Application entry point and layout structure
├── index.js            # Audio playback logic, state management, and DOM handling
├── audio/              # Local directory containing audio tracks (.mp3)
└── image/              # Local directory containing album artwork (.jpg/.png)
