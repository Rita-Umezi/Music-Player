// --- DOM Elements ---
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const albumArt = document.getElementById('album-art');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');

// --- Music Data (Replace these with your actual local file paths or URLs) ---
const songs = [
    {
        name: 'song1', // Matches the filename
        title: 'Chill Vibes',
        artist: 'Beatmaster',
        src: 'music/song1.mp3' // Example path
    },
    {
        name: 'song2',
        title: 'Electronic Dreams',
        artist: 'Synthwave',
        src: 'music/song2.mp3' 
    },
    {
        name: 'song3',
        title: 'Acoustic Sunrise',
        artist: 'Guitar Joe',
        src: 'music/song3.mp3' 
    }
];

let songIndex = 0;
let isPlaying = false;

// --- Functions ---

// Load Song into the DOM
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
}

// Play Song
function playSong() {
    isPlaying = true;
    playBtn.innerText = '⏸'; // Change icon to pause
    albumArt.classList.add('playing'); // Start spinning animation
    audio.play();
}

// Pause Song
function pauseSong() {
    isPlaying = false;
    playBtn.innerText = '▶'; // Change icon to play
    albumArt.classList.remove('playing'); // Stop spinning animation
    audio.pause();
}

// Previous Song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1; // Loop back to the end
    }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Next Song
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0; // Loop back to the start
    }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Format Time (Helper function to convert seconds to M:SS)
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const paddedSeconds = remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds;
    return `${minutes}:${paddedSeconds}`;
}

// Update Progress Bar & Timers
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update progress bar value
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = progressPercent;
        
        // Update time labels
        currentTimeEl.innerText = formatTime(currentTime);
        // Only update duration if it's a valid number (avoids NaN on load)
        if (!isNaN(duration)) {
             durationEl.innerText = formatTime(duration);
        }
    }
}

// Set Progress (When user clicks/drags the progress bar)
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    audio.currentTime = (clickX / width) * duration;
}

// Set Volume
function setVolume(e) {
    audio.volume = e.target.value;
}

// --- Event Listeners ---
playBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong); // Auto-play next song when current finishes

progressBar.addEventListener('click', setProgress);
volumeBar.addEventListener('input', setVolume);

// --- Initialization ---
// Load the first song on startup
loadSong(songs[songIndex]);
audio.volume = volumeBar.value; // Set initial volume