let newX = 0,
  newY = 0,
  startX = 0,
  startY = 0;

document.addEventListener("DOMContentLoaded", function () {
  const card = document.getElementById("card");

  if (card) {
    card.addEventListener("mousedown", mouseDown);
  }

  function mouseDown(e) {
    e.preventDefault();
    startX = e.clientX;
    startY = e.clientY;

    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseup", mouseUp);
  }

  function mouseMove(e) {
    try {
      e.preventDefault();
      newX = startX - e.clientX;
      newY = startY - e.clientY;

      startX = e.clientX;
      startY = e.clientY;

      if (card) {
        card.style.top = card.offsetTop - newY + "px";
        card.style.left = card.offsetLeft - newX + "px";
      }
    } catch (error) {
      console.error("Drag operation failed:", error);
    }
  }

  function mouseUp() {
    try {
      document.removeEventListener("mousemove", mouseMove);
      document.removeEventListener("mouseup", mouseUp);
    } catch (error) {
      console.error("Error removing event listeners:", error);
    }
  }
});
