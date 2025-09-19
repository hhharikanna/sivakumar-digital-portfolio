// Update year dynamically
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form preview
const form = document.getElementById("contactForm");
const preview = document.getElementById("preview");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  preview.innerHTML = `
    <h3>Message Preview</h3>
    <p><strong>${name}</strong> (${email})</p>
    <p>${message}</p>
  `;
  form.reset();
});
