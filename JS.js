const button = document.querySelector("button");

if (button) {
  button.addEventListener("mouseenter", () => {
    const maxX = Math.max(0, window.innerWidth - button.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - button.offsetHeight);

    button.style.left = `${Math.floor(Math.random() * (maxX + 1))}px`;
    button.style.top = `${Math.floor(Math.random() * (maxY + 1))}px`;
    button.style.transform = "translate(0, 0)";
  });
}

