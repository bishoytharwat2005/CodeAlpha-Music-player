# 🎵 Sleek Music Player

A modern, responsive, and minimalist web-based music player built with a clean-code approach. Soundify provides a premium audio-listening experience with smooth animations, intuitive media controls, playlist management, and real-time audio progress tracking.

---

## ✨ Features

- **Dynamic Audio Control**
  - Play and pause tracks
  - Next and previous track controls
  - Automatic track switching
  - HTML5 Audio API integration

- **Interactive Track Progress**
  - Real-time progress tracking
  - Clickable progress bar
  - Current time and total duration display
  - Smooth track seeking

- **Modern Music Interface**
  - Sleek dark-mode design
  - Glassmorphism-inspired cards
  - Green accent theme
  - Responsive layout
  - Smooth hover and transition effects

- **Album Artwork**
  - Dynamic album artwork for every track
  - Smooth rotation animation while playing
  - Animation pauses and resumes without resetting

- **Playlist Management**
  - Dynamic playlist rendering
  - Current track highlighting
  - Track selection
  - Automatic playlist progression

- **Audio Controls**
  - Volume control
  - Mute / unmute
  - Shuffle mode
  - Repeat mode
  - Favorite button

- **Search**
  - Search tracks by title
  - Search tracks by artist
  - Instant search results

- **Account Page**
  - User profile section
  - Editable profile information
  - Listening statistics
  - Audio preferences
  - Notification settings
  - Recently played tracks
  - LocalStorage-based profile persistence

---

## 🛠️ Tech Stack

- **Markup:** HTML5
- **Styling:** Tailwind CSS v4
- **Icons:** Hugeicons Stroke Rounded
- **Logic:** Vanilla JavaScript (ES6+)
- **Storage:** LocalStorage
- **Audio:** HTML5 Audio API

---

## 📁 Project Structure

```text
Soundify/
│
├── index.html          # Main music player interface
├── index.js            # Music player logic and state management
│
├── account.html        # User account page
├── account.js          # Account page logic and preferences
│
├── audio/              # Local audio tracks
│   ├── *.mp3
│   └── ...
│
├── image/              # Album artwork and UI images
│   ├── *.jpg
│   ├── *.png
│   └── ...
│
└── README.md           # Project documentation
