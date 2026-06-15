let btn = document.querySelector("button");
let heading = document.querySelector("h1");

  if (btn) {
    btn.addEventListener("mouseenter", () => {
      const maxX = Math.max(0, window.innerWidth - btn.offsetWidth);
      const maxY = Math.max(0, window.innerHeight - btn.offsetHeight);

    btn.style.left = `${Math.floor(Math.random() * (maxX + 1))}px`;
    btn.style.top = `${Math.floor(Math.random() * (maxY + 1))}px`;
    btn.style.transform = "translate(0, 0)";
  });
}

setTimeout(() => {
  heading.innerText = "Sorry You dont have a future";
  btn.style.display = "none";
}, 5000);
