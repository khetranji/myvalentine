// Get the No button
const noButton = document.getElementById('noButton');

// Track if mouse is over the button
let isHovering = false;

// Function to move the No button away from cursor
function moveButton(e) {
    const button = noButton;
    const buttonRect = button.getBoundingClientRect();
    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;

    // Calculate distance between cursor and button center
    const distanceX = e.clientX - buttonCenterX;
    const distanceY = e.clientY - buttonCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // If cursor is too close to button (within 150px), move it away
    if (distance < 150) {
        // Calculate angle to move away from cursor
        const angle = Math.atan2(distanceY, distanceX);

        // Move button in opposite direction
        const moveDistance = 200;
        let newX = buttonCenterX - Math.cos(angle) * moveDistance;
        let newY = buttonCenterY - Math.sin(angle) * moveDistance;

        // Keep button within viewport
        const maxX = window.innerWidth - buttonRect.width;
        const maxY = window.innerHeight - buttonRect.height;

        newX = Math.max(buttonRect.width / 2, Math.min(newX, maxX));
        newY = Math.max(buttonRect.height / 2, Math.min(newY, maxY));

        // Apply new position
        button.style.position = 'fixed';
        button.style.left = newX + 'px';
        button.style.top = newY + 'px';
        button.style.transform = 'translate(-50%, -50%)';

        // Add a fun rotation
        const randomRotation = (Math.random() - 0.5) * 30;
        button.style.transform += ` rotate(${randomRotation}deg)`;
    }
}

// Add mousemove event listener to document
document.addEventListener('mousemove', moveButton);

// Also move on mouseenter of the button itself
noButton.addEventListener('mouseenter', function (e) {
    isHovering = true;
    moveButton(e);
});

// Prevent clicking the No button
noButton.addEventListener('click', function (e) {
    e.preventDefault();
    moveButton(e);

    // Make it jump away dramatically
    const button = noButton;
    button.style.position = 'fixed';
    button.style.left = Math.random() * (window.innerWidth - 200) + 'px';
    button.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    button.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
});

// Handle Yes button click
function handleYes() {
    // Create quick celebration before redirect
    createHeartExplosion();

    // Redirect to special page after brief animation
    setTimeout(() => {
        window.location.href = 'special.html';
    }, 1500);
}

// Create heart explosion animation
function createHeartExplosion() {
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '💞', '💓', '💘'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = Math.random() * 30 + 20 + 'px';
            heart.style.zIndex = '10000';
            heart.style.pointerEvents = 'none';

            document.body.appendChild(heart);

            // Animate heart
            const angle = (Math.PI * 2 * i) / 50;
            const velocity = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            heart.animate([
                {
                    transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.5) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: 2000,
                easing: 'cubic-bezier(0, 0.5, 0.5, 1)'
            }).onfinish = () => heart.remove();
        }, i * 30);
    }
}

// Add some sparkle effect on mouse move
document.addEventListener('mousemove', function (e) {
    if (Math.random() > 0.95) { // Only create sparkle occasionally
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.fontSize = '20px';

        document.body.appendChild(sparkle);

        sparkle.animate([
            { opacity: 1, transform: 'translate(-50%, -50%) scale(0)' },
            { opacity: 0, transform: 'translate(-50%, -100px) scale(1.5)' }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
});
