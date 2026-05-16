const canvas = document.getElementById('latteCanvas');
const ctx = canvas.getContext('2d');
let painting = false;

// Function to start drawing
function startPosition(e) {
    painting = true;
    draw(e);
}

// Function to stop drawing
function finishedPosition() {
    painting = false;
    ctx.beginPath(); // Resets the path so lines don't connect weirdly
}

// Drawing logic
function draw(e) {
    if (!painting) return;

    // Line Styles (The "Milk")
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FFF5E1'; // Creamy White

    // Calculate Mouse Position relative to canvas
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

// Reset Function
function resetCup() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Event Listeners for Mouse
canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mouseup', finishedPosition);
canvas.addEventListener('mousemove', draw);

// Event Listeners for Touch (Optional but good for mobile)
canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startPosition(e.touches[0]); });
canvas.addEventListener('touchend', finishedPosition);
canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e.touches[0]); });