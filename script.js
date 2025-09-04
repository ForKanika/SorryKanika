// Move to next question
function nextQuestion(currentId, nextId) {
  document.getElementById(currentId).style.display = "none";
  document.getElementById(nextId).style.display = "block";
}

// Show final "Thank You Kanika" message
function showFinal() {
  document.querySelector(".container").innerHTML = `
    <h1 style="color:#ff4f8b; font-size:28px; animation: fadeIn 1s ease-in-out;">Yayyy! 🥰</h1>
    <p style="font-size:18px;color:#444; animation: fadeIn 1s ease-in-out;">
      Thank you Kanika ❤️ You're the best! 😍
    </p>
  `;
}

// Make "No" and "Bye" buttons run away from cursor on desktop
// and teleport far away from tap on mobile
function activateRunButtons() {
  const runButtons = document.querySelectorAll(".run-btn");

  runButtons.forEach((btn) => {
    // On desktop → run away from cursor
    btn.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) {
        const container = document.querySelector(".container");
        const containerRect = container.getBoundingClientRect();
        const btnWidth = btn.offsetWidth;
        const btnHeight = btn.offsetHeight;

        let newX = Math.random() * (containerRect.width - btnWidth);
        let newY = Math.random() * (containerRect.height - btnHeight - 40);

        btn.style.position = "absolute";
        btn.style.left = `${newX}px`;
        btn.style.top = `${newY}px`;
      }
    });

    // On mobile → teleport FAR AWAY from tap
    btn.addEventListener("touchstart", (e) => {
      if (window.innerWidth <= 768) {
        const container = document.querySelector(".container");
        const containerRect = container.getBoundingClientRect();
        const btnWidth = btn.offsetWidth;
        const btnHeight = btn.offsetHeight;

        // Get touch coordinates
        const touchX = e.touches[0].clientX - containerRect.left;
        const touchY = e.touches[0].clientY - containerRect.top;

        // Always move button FAR away from tapped spot
        let newX, newY;

        if (touchX < containerRect.width / 2) {
          newX = containerRect.width - btnWidth - 20; // Jump to the far right
        } else {
          newX = 20; // Jump to the far left
        }

        if (touchY < containerRect.height / 2) {
          newY = containerRect.height - btnHeight - 30; // Jump to bottom
        } else {
          newY = 10; // Jump to top
        }

        btn.style.position = "absolute";
        btn.style.left = `${newX}px`;
        btn.style.top = `${newY}px`;
      }
    });
  });
}

// Create floating animated hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Start floating hearts
setInterval(createHeart, 400);

// Activate running buttons
activateRunButtons();
