// Email reveal on click

document.getElementById("email").addEventListener("click", function() {

  this.textContent = "hari.contact.mail@gmail.com";

  this.style.background = "#c5e1a5";

  this.style.color = "#000";

});

// Message form functionality

document.getElementById("messageForm").addEventListener("submit", function(e) {

  e.preventDefault(); // Prevent page refresh

  const name = document.getElementById("name").value;

  const userEmail = document.getElementById("userEmail").value;

  const userMessage = document.getElementById("userMessage").value;

  const status = document.getElementById("status");

  if (name && userEmail && userMessage) {

    status.textContent = "✅ Thank you, "