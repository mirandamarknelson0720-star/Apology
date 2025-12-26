function goToLove() {
  window.location.href = "love.html";
}

// Run only on love.html
if (window.location.pathname.includes("love.html")) {
  explodeBigHeart();
}

function explodeBigHeart() {
  const bigHeart = document.createElement("div");
  bigHeart.innerHTML = "❤️";
  bigHeart.style.position = "fixed";
  bigHeart.style.left = "50%";
  bigHeart.style.top = "50%";
  bigHeart.style.transform = "translate(-50%, -50%)";
  bigHeart.style.fontSize = "120px";
  bigHeart.style.pointerEvents = "none";

  document.body.appendChild(bigHeart);

  // Small hearts explosion
  setTimeout(() => {
    for (let i = 0; i < 20; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = "💗";
      heart.style.position = "fixed";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.fontSize = "24px";
      heart.style.pointerEvents = "none";

      const angle = Math.random() * 2 * Math.PI;
      const distance = Math.random() * 250 + 100;

      heart.animate(
        [
          { transform: "translate(-50%, -50%)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
            opacity: 0
          }
        ],
        {
          duration: 1500,
          easing: "ease-out"
        }
      );

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1500);
    }

    bigHeart.remove();
  }, 800);
}
