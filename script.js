const button = document.getElementById("contactBtn");
const contact = document.getElementById("contact");
button.addEventListener("click", () => {
  contact.hidden = !contact.hidden;
  button.textContent = contact.hidden ? "Show contact" : "Hide contact";
});
