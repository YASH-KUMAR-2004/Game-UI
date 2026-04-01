const games = [
    {
        id: 1,
        title: "SHARP SHOOTER",
        image: "shooter.jpg",
        icon: "🎯",
        players: "2 - 4",
        levels: "5+",
        age: "06+",
        themeColor: "#4ea8ff" 
    },
    {
        id: 2,
        title: "ESCAPE THE LAVA",
        image: "escape_the_lava.jpg",
        icon: "🔥",
        players: "1 - 4",
        levels: "12",
        age: "07+",
        themeColor: "#ff4e4e"
    },
    {
        id: 3,
        title: "RED LIGHT GREEN LIGHT",
        image: "red_light_green_light.jpg",
        icon: "🚦",
        players: "1 - 100",
        levels: "1",
        age: "12+",
        themeColor: "#4eff8a"
    },
    {
        id: 4,
        title: "FIND THE COLOR",
        image: "find_the_color.jpg",
        icon: "🎨",
        players: "2 - 10",
        levels: "All",
        age: "03+",
        themeColor: "#ff4eff"
    }
];

let currentIndex = 0;
const cards = [];
let isDragging = false;
let startX = 0;

function applyCardTilt(card, event) {
    if (!card.classList.contains('focus-card')) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const halfWidth = rect.width / 2;
    const halfHeight = rect.height / 2;

    const rotateY = ((x - halfWidth) / halfWidth) * 12;
    const rotateX = ((halfHeight - y) / halfHeight) * 12;

    const imageWrapper = card.querySelector('.card-image-wrapper');
    const cardBg = card.querySelector('.card-bg');

    if (imageWrapper) {
        imageWrapper.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
    if (cardBg) {
        cardBg.style.transform = `translateZ(35px) scale(1.07)`;
    }
}

function resetCardTilt(card) {
    const imageWrapper = card.querySelector('.card-image-wrapper');
    const cardBg = card.querySelector('.card-bg');

    if (imageWrapper) {
        imageWrapper.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
    if (cardBg) {
        cardBg.style.transform = 'translateZ(0px) scale(1)';
    }
}

function initCarousel() {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    
    // Create elements once
    games.forEach((game, index) => {
        const card = document.createElement('div');
        // Initial setup
        card.className = 'card hidden-back'; 
        
        card.innerHTML = `
            <div class="card-backdrop-blur" style="background-image: url('${game.image}');"></div>
            <div class="card-image-wrapper">
                <div class="card-bg" style="background-image: url('${game.image}');"></div>
                
                <div class="focus-details center-grid"></div>
                <div class="focus-details focus-overlay">
                    <div class="how-to-play-label" style="box-shadow: 0 0 10px ${game.themeColor}aa">HOW TO PLAY</div>
                    <div class="focus-main-title">${game.title}</div>
                </div>
            </div>
            <div class="card-bottom-bar">
                <div class="simple-details">
                    <div class="side-title">${game.title}</div>
                </div>
                
                <div class="focus-details focus-bottom-content">
                    <div class="focus-info-left">
                        <span class="icon">${game.icon}</span>
                        <span class="title">${game.title}</span>
                    </div>
                    <div class="focus-info-right">
                        <div><span class="meta-label">PLAYERS:</span> <span class="meta-value">${game.players}</span></div>
                        <div><span class="meta-label">LEVELS:</span> <span class="meta-value">${game.levels}</span></div>
                        <div><span class="meta-label">AGE:</span> <span class="meta-value">${game.age}</span></div>
                    </div>
                </div>
            </div>
        `;
        
        // Handle direct clicks on side cards
        card.onclick = () => {
            if (!isDragging && !card.classList.contains('focus-card')) {
                currentIndex = index;
                updateCarousel();
            }
        };

        card.addEventListener('mousemove', (event) => applyCardTilt(card, event));
        card.addEventListener('mouseleave', () => resetCardTilt(card));

        track.appendChild(card);
        cards.push(card);
    });

    setupDragEvents(track);
    updateCarousel();
}

function updateCarousel() {
    const total = games.length;
    
    cards.forEach((card, index) => {
        let diff = index - currentIndex;
        
        // Adjust for shortest wrapping distance
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        // Reset classes and transforms
        card.className = 'card';
        resetCardTilt(card);

        // Apply new position class
        if (diff === 0) {
            card.classList.add('focus-card');
        } else if (diff === 1) {
            card.classList.add('side-card', 'right-card');
        } else if (diff === -1) {
            card.classList.add('side-card', 'left-card');
        } else if (diff > 1) {
            card.classList.add('far-right');
        } else if (diff < -1) {
            card.classList.add('far-left');
        } else {
            card.classList.add('hidden-back');
        }
    });

    // Theme Update
    const centerGame = games[currentIndex];
    
    // Dynamic Background Update
    const dynamicBg = document.getElementById('dynamic-bg');
    if (dynamicBg) {
        dynamicBg.style.backgroundImage = `url('${centerGame.image}')`;
    }

    const root = document.documentElement;
    root.style.setProperty('--text-meta-label', centerGame.themeColor);

    const startBtn = document.querySelector('.start-btn');
    if (startBtn) {
        startBtn.style.color = centerGame.themeColor;
        startBtn.style.borderColor = centerGame.themeColor;
        startBtn.style.boxShadow = `0 0 15px ${centerGame.themeColor}33, inset 0 0 10px ${centerGame.themeColor}1a`;
        
        startBtn.onmouseover = () => {
             startBtn.style.background = `${centerGame.themeColor}1a`;
             startBtn.style.boxShadow = `0 0 25px ${centerGame.themeColor}66, inset 0 0 15px ${centerGame.themeColor}33`;
        };
        startBtn.onmouseleave = () => {
             startBtn.style.background = `transparent`;
             startBtn.style.boxShadow = `0 0 15px ${centerGame.themeColor}33, inset 0 0 10px ${centerGame.themeColor}1a`;
        };
    }
}

function handleNext() {
    currentIndex = (currentIndex + 1) % games.length;
    updateCarousel();
}

function handlePrev() {
    currentIndex = (currentIndex - 1 + games.length) % games.length;
    updateCarousel();
}

function setupDragEvents(track) {
    track.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX;
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        
        const endX = e.pageX;
        const dragDist = startX - endX;
        
        // Tolerance threshold for swipe
        if (dragDist > 50) {
            handleNext();
        } else if (dragDist < -50) {
            handlePrev();
        }
        
        // Small delay to prevent triggering click events on cards when finishing drag
        setTimeout(() => {
            isDragging = false;
        }, 10);
    });
    
    // Support Touch Swiping too
    track.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].pageX;
    }, {passive: true});

    window.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        
        const endX = e.changedTouches[0].pageX;
        const dragDist = startX - endX;
        
        if (dragDist > 50) {
            handleNext();
        } else if (dragDist < -50) {
            handlePrev();
        }
        
        setTimeout(() => {
            isDragging = false;
        }, 10);
    });
}

function setupBackgroundParallax() {
    const dynamicBg = document.getElementById('dynamic-bg');
    if (!dynamicBg) return;

    window.addEventListener('mousemove', (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 28;
        const y = (event.clientY / window.innerHeight - 0.5) * 18;

        dynamicBg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`;
        dynamicBg.style.filter = 'blur(28px) brightness(0.20)';
    });

    window.addEventListener('mouseleave', () => {
        dynamicBg.style.transform = 'translate3d(0, 0, 0) scale(1)';
        dynamicBg.style.filter = 'blur(30px) brightness(0.22)';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    setupBackgroundParallax();

    document.getElementById('leftArrow').addEventListener('click', handlePrev);
    document.getElementById('rightArrow').addEventListener('click', handleNext);
});
