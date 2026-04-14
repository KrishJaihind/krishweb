document.getElementById("submit-button").addEventListener("click", function(e) {
  e.preventDefault();

  document.getElementById("contact-page").innerHTML =
    "<p style='font-size:24px; text-align:center;'>Thank you for your message</p>";
});