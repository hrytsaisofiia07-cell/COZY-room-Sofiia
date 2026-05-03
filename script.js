<script>
document.addEventListener("DOMContentLoaded", () => {

  const overlay = document.querySelector(".overlay");
  const windowEl = document.getElementById("window");
  const doorEl = document.getElementById("door");
  const hint = document.getElementById("hint");
  const bird = document.getElementById("bird");

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  /* INTRO */
  if (overlay) {
    overlay.addEventListener("click", () => {
      overlay.style.opacity = "0";
      overlay.style.transition = "0.8s";
      setTimeout(() => { overlay.style.display = "none"; }, 800);
    });
  }

  /* WINDOW CLICK */
  if (windowEl) {
    windowEl.addEventListener("click", () => {
      windowEl.style.display = "none";
      if (doorEl) doorEl.classList.remove("hidden");
      if (bird) bird.classList.remove("hidden");
      if (hint) {
        hint.style.opacity = "0";
        setTimeout(() => { hint.classList.add("hidden"); }, 300);
      }
      const sound = new Audio("images/bird-sing.mp3");
      sound.play();
    });
  }

  /* BIRD DRAG — mouse */
  if (bird) {
    bird.addEventListener("mousedown", (e) => {
      e.preventDefault();
      isDragging = true;
      bird.classList.remove("bird-idle");
      offsetX = e.clientX - bird.offsetLeft;
      offsetY = e.clientY - bird.offsetTop;
      bird.style.cursor = "grabbing";
    });

    /* BIRD DRAG — touch */
    bird.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];
      isDragging = true;
      bird.classList.remove("bird-idle");
      offsetX = touch.clientX - bird.offsetLeft;
      offsetY = touch.clientY - bird.offsetTop;
    });
  }

  document.addEventListener("mousemove", (e) => {
    if (!isDragging || !bird) return;
    bird.style.left = (e.clientX - offsetX) + "px";
    bird.style.top  = (e.clientY - offsetY) + "px";
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    if (bird) {
      bird.style.cursor = "grab";
      bird.classList.add("bird-idle");
    }
  });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging || !bird) return;
    e.preventDefault();
    const touch = e.touches[0];
    bird.style.left = (touch.clientX - offsetX) + "px";
    bird.style.top  = (touch.clientY - offsetY) + "px";
  }, { passive: false });

  document.addEventListener("touchend", () => {
    isDragging = false;
    if (bird) bird.classList.add("bird-idle");
  });

});
</script>