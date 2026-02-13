document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const body = document.body;

    // Create cursor trail effect
    const cursorTrail = [];
    const maxTrail = 10;
    
    document.addEventListener('mousemove', (e) => {
        // Create a new cursor dot
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        document.body.appendChild(dot);
        
        // Position the dot at mouse coordinates
        dot.style.left = e.pageX + 'px';
        dot.style.top = e.pageY + 'px';
        
        // Add to trail array
        cursorTrail.push(dot);
        
        // Remove oldest dot if trail exceeds max length
        if (cursorTrail.length > maxTrail) {
            const oldDot = cursorTrail.shift();
            oldDot.style.opacity = '0';
            setTimeout(() => {
                if (oldDot.parentNode) {
                    oldDot.parentNode.removeChild(oldDot);
                }
            }, 300);
        }
    });

    // Move the "No" button randomly when hovered
    noBtn.addEventListener('mouseover', moveButtonRandomly);
    
    // Also move when clicked
    noBtn.addEventListener('click', moveButtonRandomly);

    function moveButtonRandomly() {
        // Get viewport dimensions
        const maxX = window.innerWidth - noBtn.offsetWidth;
        const maxY = window.innerHeight - noBtn.offsetHeight;
        
        // Generate random positions
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        // Apply new position
        noBtn.style.position = 'absolute';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    }

    // Handle "Yes" button click
    yesBtn.addEventListener('click', () => {
        alert("Yay! You're my valentine!💕");
        
        // Add hearts flying animation
        createHearts();
    });

    // Create falling hearts animation
    function createHearts() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.innerHTML = '❤';
                
                // Random horizontal position
                heart.style.left = Math.random() * window.innerWidth + 'px';
                
                // Random size
                const size = Math.random() * 2 + 1;
                heart.style.fontSize = size + 'rem';
                
                // Random animation duration
                heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
                
                document.body.appendChild(heart);
                
                // Remove heart after animation completes
                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, i * 100);
        }
    }

    // Add some floating hearts in the background
    function createBackgroundHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤';
            
            // Random horizontal position
            heart.style.left = Math.random() * window.innerWidth + 'px';
            
            // Random size
            const size = Math.random() * 1.5 + 0.5;
            heart.style.fontSize = size + 'rem';
            
            // Random animation duration
            heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
            
            document.body.appendChild(heart);
            
            // Remove heart after animation completes
            setTimeout(() => {
                heart.remove();
            }, 7000);
        }, 500);
    }
    
    createBackgroundHearts();
});