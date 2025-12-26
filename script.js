const reviewScreen = document.getElementById('reviewScreen');
const rouletteScreen = document.getElementById('rouletteScreen');
const reviewText = document.getElementById('reviewText');
const statusText = document.getElementById('statusText');
const spinAgainBtn = document.getElementById('spinAgainBtn');
const wheel = document.getElementById('wheel');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');

let spinning = false;

// Submit Review
submitBtn.addEventListener('click', () => {
  const review = reviewText.value.trim();
  if (!review) {
    alert("Please write a review.");
    return;
  }

  const successMsg = document.createElement('div');
  successMsg.textContent = 'Thank you for your review submission!';
  successMsg.className = 'success-message';

  const existingMsg = document.querySelector('.success-message');
  if (existingMsg) existingMsg.remove();

  reviewScreen.appendChild(successMsg);

  setTimeout(() => {
    reviewScreen.classList.remove("active");
    rouletteScreen.classList.add("active");
    setTimeout(spinWheel, 400);
  }, 1000);
});

// Spin Wheel
function spinWheel() {
  if (spinning) return;
  spinning = true;

  statusText.textContent = "Spinning...";
  spinAgainBtn.style.display = "none";

  const rotation = Math.floor(Math.random() * 360) + 2160; // 6+ spins
  wheel.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    const angle = rotation % 360;
    const slot = Math.floor(angle / (360 / 37));
    const isWin = slot !== 0 && slot % 2 === 1;

    statusText.textContent = isWin ? "You WIN!" : "You LOSE!";
    spinAgainBtn.style.display = "inline-block";
    spinning = false;
  }, 4000);
}

// Spin Again
spinAgainBtn.addEventListener('click', () => {
  wheel.style.transition = "none";
  wheel.style.transform = "rotate(0deg)";
  setTimeout(() => {
    wheel.style.transition = "transform 4s cubic-bezier(.17,.67,.12,.99)";
    spinWheel();
  }, 50);
});

// Go Back
backBtn.addEventListener('click', () => {
  rouletteScreen.classList.remove("active");
  reviewScreen.classList.add("active");
  statusText.textContent = "Spin the wheel";
  spinAgainBtn.style.display = "none";
  wheel.style.transform = "rotate(0deg)";
});
