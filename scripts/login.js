import { Navbar } from "../components/navbar.js";
import { Footer } from "../components/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = Navbar();
  document.getElementById("footer").innerHTML = Footer();

  document.getElementById("loginBtn").addEventListener("click", () => {
    const email = (document.getElementById("email").value || "").trim();
    const pass = (document.getElementById("password").value || "").trim();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.pass === pass);

    if (!user) {
      alert("Invalid credentials or user not found. Please signup.");
      return;
    }

    // mark logged in (store minimal info)
    localStorage.setItem("loggedInUser", JSON.stringify({ email: user.email, name: user.name }));
    window.location.href = "todos.html";
  });
});
