const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
  event.preventDefault(); // stop page refresh

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Dummy login check (replace with real backend in production)
  if (username === "admin" && password === "1234") {
    message.style.color = "green";
    message.textContent = "✅ Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "dashboard.html"; // example redirect
    }, 1500);
  } else {
    message.style.color = "red";
    message.textContent = "❌ Invalid username or password!";
  }
});
