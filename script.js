// DOM Elements
const intro = document.getElementById('intro');
const player = document.getElementById('player');
const startBtn = document.getElementById('start-btn');
const audioPlayer = document.getElementById('audio-player');
const progressBar = document.getElementById('progress-bar');
const currentTimeSpan = document.getElementById('current-time');
const totalTimeSpan = document.getElementById('total-time');
const lyricsDisplay = document.getElementById('lyrics-display');
const albumCover = document.querySelector('.album-cover');

// Photo cycling variables
let currentPhotoIndex = 0;
let photoChangeInterval;
const totalPhotos = 25; // photo1.jpg to photo25.jpg
let preloadedImages = [];

// Preload all images for better quality
function preloadImages() {
    for (let i = 1; i <= totalPhotos; i++) {
        const img = new Image();
        img.src = `images/photo${i}.jpg`;
        preloadedImages.push(img);
    }

}

// Lyrics data - will be loaded from JSON
let lyrics = [];
let currentLyricIndex = 0;
let animationFrameId;

// Load lyrics from JSON file with better error handling
async function loadLyrics() {
    try {
        // Try to load from JSON file
        const response = await fetch('lyrics.json');
        if (!response.ok) {
            throw new Error(`Failed to load lyrics.json: ${response.status}`);
        }
        const data = await response.json();
        // Combine lyrics and personal messages into one array
        lyrics = [...data.lyrics, ...data.personal_messages];
        // Display first lyric
        if (lyrics.length > 0 && lyricsDisplay) {
            displayLyric(lyrics[0].text);
        }
        
    } catch (error) {
        console.error('Error loading lyrics from JSON:', error.message);
        console.log('Please ensure lyrics.json is available in the project directory');
        
        // Fallback: Use hardcoded lyrics if JSON fails
        lyrics = [
            { time: "0.00", text: "'Di magbabago ang isip ko, sinta" },
            { time: "4.50", text: "Ikaw pa rin ang pipiliin" },
            { time: "9.20", text: "Kahit na araw-araw nang nasasaktan" },
            { time: "13.80", text: "Ikaw pa rin ang hahanapin" },
            { time: "18.40", text: "Bakit ganito? 'Di ko naman 'to ginusto" },
            { time: "23.10", text: "Pero sige lang, ikaw pa rin, sinta, ah, ah, ah" },
            { time: "28.50", text: "'Di mo ba alam?" },
            { time: "32.20", text: "Halos 'di na makatulog kakaisip, ikaw ang dahilan" },
            { time: "37.80", text: "Ikaw ang pahinga" },
            { time: "41.50", text: "Ang tanging ninanais" },
            { time: "45.20", text: "Kahit 'di ka naman sa 'kin papunta" },
            { time: "50.80", text: "Sino'ng may hawak ng puso mong bulag?" },
            { time: "55.40", text: "Baka kasi ako ang papalarin" },
            { time: "60.10", text: "O nag-iisip pa rin ng paraan (paraan)" },
            { time: "64.70", text: "Para bigyan mo lang ng pansin" },
            { time: "69.30", text: "Bakit ganito? 'Di ko naman 'to ginusto" },
            { time: "74.00", text: "Pero sige lang, ikaw pa rin, sinta, ah, ah, ah" },
            { time: "79.50", text: "'Di mo ba alam? ('Di mo ba alam?)" },
            { time: "83.20", text: "Halos 'di na makatulog kakaisip (halos 'di na makatulog), ikaw ang dahilan" },
            { time: "88.80", text: "Ikaw ang pahinga" },
            { time: "92.50", text: "Ang tanging ninanais" },
            { time: "96.20", text: "Kahit 'di ka naman sa 'kin papunta" },
            { time: "101.80", text: "Sinta, 'di mo ba alam?" },
            { time: "106.40", text: "Halos 'di na makatulog kakaisip, ikaw ang dahilan (oh, ikaw ang dahilan)" },
            { time: "111.10", text: "Ikaw ang pahinga" },
            { time: "114.80", text: "Ang tanging ninanais" },
            { time: "118.50", text: "Kahit 'di ka naman sa 'kin papunta" },
            { time: "125.00", text: "💕 Happy Monthsary, My Love 💕" },
            { time: "130.00", text: "Ikaw pa rin ang pipiliin" },
            { time: "135.00", text: "Forever and always..." },
            { time: "140.00", text: "💖 I love you 💖" },
            { time: "145.00", text: "Thank you for being my everything" },
            { time: "150.00", text: "Here's to many more months together 💕" }
        ];
        
        // Display first lyric from fallback
        if (lyrics.length > 0 && lyricsDisplay) {
            displayLyric(lyrics[0].text);
        }
    }
}

// 3D Card effects variables
let card3DEnabled = false;
let cardElement;

// Initialize 3D card effects
function init3DCardEffects() {
    cardElement = document.querySelector('.spotify-card');
    if (!cardElement) return;
}

// Update card 3D transform based on music timing - FASTER VERSION
function updateCard3D() {
    if (!cardElement) return;
    
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration || 190;
    const musicProgress = currentTime / duration;
    
    // Create faster automatic 3D movement based on music
    const rotateX = Math.sin(currentTime * 0.3) * 15 + Math.cos(currentTime * 0.2) * 10;
    const rotateY = Math.sin(currentTime * 0.25) * 20 + Math.cos(currentTime * 0.18) * 15;
    const translateZ = Math.sin(currentTime * 0.4) * 25 + 30;
    
    // Add faster music intensity effect
    const musicIntensity = Math.sin(currentTime * 0.6) * 0.15 + 0.15;
    const scale = 1 + musicIntensity;
    
    // Apply 3D transform with faster movement
    cardElement.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateZ(${translateZ}px)
        scale(${scale})
    `;
    
    // Update shadow with faster intensity changes
    const shadowIntensity = 25 + Math.abs(Math.sin(currentTime * 0.4)) * 50;
    const glowColor = `rgba(${102 + Math.abs(Math.sin(currentTime * 0.6)) * 60}, 252, 241, ${0.4 + Math.abs(Math.sin(currentTime * 0.4)) * 0.5})`;
    cardElement.style.boxShadow = `
        0 ${shadowIntensity}px ${shadowIntensity * 2}px rgba(0,0,0,0.5),
        0 0 ${shadowIntensity * 3}px ${glowColor}
    `;
}

// Initialize the player with automatic 3D effects
async function initPlayer() {
    // Load lyrics first
    await loadLyrics();
    
    // Preload images for better quality
    preloadImages();
    
    // Initialize 3D card effects
    init3DCardEffects();
    
    // Set total time
    totalTimeSpan.textContent = formatTime(190); // 3:10 in seconds
    
    // Add event listeners
    startBtn.addEventListener('click', startPlayer);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', onSongEnd);
    

}

// Start the player with automatic 3D effects
function startPlayer() {
    // Hide intro and show player
    intro.style.opacity = '0';
    setTimeout(() => {
        intro.style.display = 'none';
        player.classList.remove('hidden');
        player.style.opacity = '0';
        setTimeout(() => {
            player.style.opacity = '1';
            // Enable 3D effects after player is visible
            setTimeout(() => {
                card3DEnabled = true;
            }, 500);
        }, 100);
    }, 1000);

    // Start playing music
    audioPlayer.play().catch(error => {
        console.log('Autoplay prevented:', error);
        // Show a message to click to play
        lyricsDisplay.textContent = "Click anywhere to start the music...";
        document.addEventListener('click', () => {
            audioPlayer.play();
        }, { once: true });
    });

    // Start lyrics synchronization
    startLyricsSync();
    
    // Start photo cycling
    startPhotoCycling();
    

}

// Update progress bar and time
function updateProgress() {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration || 190; // Fallback duration
    
    // Update progress bar
    const progress = (currentTime / duration) * 100;
    progressBar.value = progress;
    
    // Update time display
    currentTimeSpan.textContent = formatTime(currentTime);
}

// Format time from seconds to mm:ss
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Enhanced real-time lyrics synchronization
function startLyricsSync() {
    
    function updateLyrics() {
        const currentTime = audioPlayer.currentTime;
        

        
        // Find the current lyric based on exact time - STABLE LOGIC
        let newIndex = -1;
        
        // Check if we're at the end of the song
        if (currentTime >= parseFloat(lyrics[lyrics.length - 1].time)) {
            newIndex = lyrics.length - 1;
        } else {
            // Find the appropriate lyric for current time
            for (let i = 0; i < lyrics.length; i++) {
                if (currentTime >= parseFloat(lyrics[i].time)) {
                    newIndex = i;
                } else {
                    break;
                }
            }
        }
        
        // Update lyrics only if we found a valid index and it's different
        if (newIndex !== -1 && newIndex !== currentLyricIndex && newIndex < lyrics.length) {
            currentLyricIndex = newIndex;
            displayLyric(lyrics[currentLyricIndex].text);
            
            // Add 3D pulse effect when lyrics change
            if (cardElement && card3DEnabled) {
                const pulseScale = 1.1;
                cardElement.style.transform += ` scale(${pulseScale})`;
                setTimeout(() => {
                    if (cardElement) {
                        updateCard3D(); // Reset to normal 3D state
                    }
                }, 300);
            }
        }
        
        // Show upcoming lyric preview (next 2 seconds)
        if (currentLyricIndex < lyrics.length - 1) {
            const nextLyricTime = lyrics[currentLyricIndex + 1].time;
            const timeUntilNext = nextLyricTime - currentTime;
            
            if (timeUntilNext <= 2 && timeUntilNext > 0) {
                // Prepare next lyric (subtle preview)
                const previewElement = document.getElementById('lyrics-preview');
                if (previewElement) {
                    previewElement.textContent = lyrics[currentLyricIndex + 1].text;
                    previewElement.style.opacity = Math.max(0, 1 - timeUntilNext / 2);
                }
            }
        }
        
        // Update 3D effects continuously
        if (card3DEnabled) {
            updateCard3D();
        }
        
        // Continue animation with slight delay for stability
        setTimeout(() => {
            animationFrameId = requestAnimationFrame(updateLyrics);
        }, 16); // ~60fps
    }
    
    updateLyrics();
}

// Display lyric with stable animation
function displayLyric(text) {
    if (!lyricsDisplay) {
        return;
    }
    
    // Ensure text is not empty
    if (!text || text.trim() === '') {
        return;
    }
    
    // Only update if the text is actually different
    if (lyricsDisplay.textContent === text) {
        return;
    }
    
    // Update text immediately
    lyricsDisplay.textContent = text;
    
    // Add active class for fade in effect
    lyricsDisplay.classList.add('active');
    
    // Add typing effect for longer lyrics
    if (text.length > 30) {
        typeWriterEffect(text);
    }
}

// Typewriter effect for longer lyrics
function typeWriterEffect(text) {
    let i = 0;
    const speed = 50; // milliseconds per character
    
    function typeWriter() {
        if (i < text.length) {
            lyricsDisplay.textContent = text.substring(0, i + 1);
            i++;
            setTimeout(typeWriter, speed);
        }
    }
    
    // Start typing effect
    setTimeout(typeWriter, 100);
}

// Start photo cycling
function startPhotoCycling() {
    // Change photo every 8 seconds (adjust timing as needed)
    photoChangeInterval = setInterval(() => {
        changePhoto();
    }, 8000);
}

// Change photo with fade effect
function changePhoto() {
    // Fade out current photo
    albumCover.style.opacity = '0';
    
    setTimeout(() => {
        // Get random photo index (excluding current one)
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * totalPhotos) + 1;
        } while (newIndex === currentPhotoIndex && totalPhotos > 1);
        
        currentPhotoIndex = newIndex;
        
        // Update photo source with preloaded image
        albumCover.src = `images/photo${currentPhotoIndex}.jpg`;
        
        // Ensure image is loaded before fading in
        albumCover.onload = () => {
            setTimeout(() => {
                albumCover.style.opacity = '1';
            }, 100);
        };
        
        // Fallback if image is already cached
        if (albumCover.complete) {
            setTimeout(() => {
                albumCover.style.opacity = '1';
            }, 100);
        }
        

    }, 600);
}

// Handle song end
function onSongEnd() {
    // Stop the animation
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Stop photo cycling
    if (photoChangeInterval) {
        clearInterval(photoChangeInterval);
    }
    
    // Show final message
    setTimeout(() => {
        displayLyric("💕 Thank you for listening to our love story 💕");
    }, 1000);
    
    // Return to intro page after 3 seconds
    setTimeout(() => {
        // Hide player
        player.style.opacity = '0';
        setTimeout(() => {
            player.classList.add('hidden');
            // Show intro
            intro.style.display = 'flex';
            intro.style.opacity = '0';
            setTimeout(() => {
                intro.style.opacity = '1';
            }, 100);
        }, 500);
    }, 3000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initPlayer();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effect to album art
    const albumArt = document.getElementById('album-art');
    if (albumArt) {
        albumArt.addEventListener('mouseenter', () => {
            albumArt.style.transform = 'scale(1.05)';
        });
        
        albumArt.addEventListener('mouseleave', () => {
            albumArt.style.transform = 'scale(1)';
        });
    }
    
    // Add click effect to start button
    startBtn.addEventListener('mousedown', () => {
        startBtn.style.transform = 'scale(0.95)';
    });
    
    startBtn.addEventListener('mouseup', () => {
        startBtn.style.transform = 'scale(1.05)';
    });
    
    startBtn.addEventListener('mouseleave', () => {
        startBtn.style.transform = 'scale(1)';
    });
});

// Add keyboard support for accessibility
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !player.classList.contains('hidden')) {
        e.preventDefault();
        if (audioPlayer.paused) {
            audioPlayer.play();
        } else {
            audioPlayer.pause();
        }
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', (e) => {
    if (player.classList.contains('hidden')) {
        return;
    }
    
    // Prevent default touch behavior
    e.preventDefault();
}, { passive: false });

// Add smooth scrolling for mobile
document.addEventListener('touchmove', (e) => {
    e.preventDefault();
}, { passive: false }); 