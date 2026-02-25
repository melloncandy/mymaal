const parentElement = document.getElementById("parentElement");
const showMassage = document.getElementById("showMassage");
const changeColor = document.body.style;

let currentSlide = 0;
const totalSlides = document.querySelectorAll('.slide').length;

// Add this after currentSlide declaration
let slideInterval;

function startSlideShow() {
    // Clear any existing interval
    if (slideInterval) clearInterval(slideInterval);
    
    // Start automatic slideshow with shorter interval (2 seconds)
    slideInterval = setInterval(() => {
        let nextSlide = (currentSlide + 1) % totalSlides;
        showSlide(nextSlide);
        
        // If it's the video slide, play it
        if (nextSlide === 2) {
            const video = document.querySelector('.video-item');
            video.play();
        }
    }, 2000); // Changed from 3000 to 2000 milliseconds
}

function showGallery() {
    document.getElementById('initialView').style.display = 'none';
    document.getElementById('galleryView').style.display = 'block';
    
    // Show first media item
    showSlide(0);
    startSlideShow();
}

function showSlide(index) {
    const slider = document.querySelector('.media-slider');
    const slides = document.querySelectorAll('.media-item');
    const dots = document.querySelectorAll('.nav-dot');
    
    // Update current slide
    currentSlide = index;
    
    // Pause video if it's playing
    document.querySelectorAll('.video-item').forEach(video => {
        video.pause();
    });
    
    // Scroll to slide
    slider.scrollTo({
        left: slider.offsetWidth * index,
        behavior: 'smooth'
    });
    
    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    // Show media with animation
    slides.forEach(slide => slide.classList.remove('visible', 'slide-in'));
    slides[index].classList.add('visible', 'slide-in');
    
    // If it's video slide, play it
    if (slides[index].tagName === 'VIDEO') {
        slides[index].play();
    }
    
    // Show next button after last slide
    if (index === totalSlides - 1) {
        setTimeout(() => {
            document.getElementById('nextButton').classList.remove('hidden');
            document.getElementById('nextButton').classList.add('visible');
        }, 1000);
    }
}

// Add touch swipe support
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.media-slider').addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.querySelector('.media-slider').addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const SWIPE_THRESHOLD = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
        if (diff > 0 && currentSlide < totalSlides - 1) {
            // Swipe left
            showSlide(currentSlide + 1);
        } else if (diff < 0 && currentSlide > 0) {
            // Swipe right
            showSlide(currentSlide - 1);
        }
    }
}

// Add click handlers for nav dots
document.querySelectorAll('.nav-dot').forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
});

function showProposal() {
    document.getElementById('galleryView').style.display = 'none';
    document.getElementById('proposalView').style.display = 'block';
}

// Add these new functions
function showNoMessage() {
    document.getElementById('proposalView').style.display = 'none';
    document.getElementById('noMessage').style.display = 'block';
    document.body.style.background = "linear-gradient(45deg, #FFB6C1, #FFD1DC)";
}

function goBackToProposal() {
    document.getElementById('noMessage').style.display = 'none';
    document.getElementById('proposalView').style.display = 'block';
}

// Update existing propose function
function propose() {
    document.getElementById('proposalView').style.display = 'none';
    document.getElementById('showMessage').style.display = 'block';
    document.body.style.background = "linear-gradient(116.82deg, #ffd1dc 0%, #ffb6c1 100%)";
}

// Animate Text with Anim JS
var textWrapper = document.querySelector(".ml6 .letters");
textWrapper.innerHTML = textWrapper.textContent.replace(
  /\S/g,
  "<span class='letter'>$&</span>"
);

anime
  .timeline({ loop: true })
  .add({
    targets: ".ml6 .letter",
    translateY: ["1.1em", 0],
    translateZ: 0,
    duration: 750,
    delay: (el, i) => 50 * i,
  })
  .add({
    targets: ".ml6",
    opacity: 0,
    duration: 1000,
    easing: "easeOutExpo",
    delay: 1000,
  });

// Add this at the beginning of your app.js
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.opacity = Math.random();
    document.querySelector('.floating-hearts').appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Create hearts periodically
setInterval(createHeart, 300);

// Simplified audio handling
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('backgroundMusic');
    
    // Function to play audio
    function playAudio() {
        audio.play().catch(function(error) {
            console.log("Audio autoplay failed:", error);
        });
    }
    
    // Play audio when page loads
    playAudio();
    
    // Play audio when user interacts with the page (browser requirement)
    document.body.addEventListener('click', function() {
        playAudio();
    }, { once: true });
});