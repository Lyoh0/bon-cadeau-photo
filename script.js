const envelope = document.getElementById("envelope");
const revealButton = document.getElementById("revealButton");
const giftSection = document.getElementById("cadeau");
let revealed = false;

revealButton.addEventListener("click", () => {
  if (revealed) {
    document.getElementById("details").scrollIntoView({ behavior: "smooth" });
    return;
  }
  revealed = true;
  envelope.classList.add("open");
  revealButton.querySelector("span:first-child").textContent = "Découvrir la suite";
  revealButton.querySelector(".button-arrow").textContent = "↓";
  window.setTimeout(() => {
    giftSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1250);
});
