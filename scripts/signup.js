import { Navbar } from "../components/navbar.js";
import { Footer } from "../components/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = Navbar();
  document.getElementById("footer").innerHTML = Footer();

  const signupBtn = document.getElementById("signupBtn");
  signupBtn.addEventListener("click", () => {
    const name = (document.getElementById("name").value || "").trim();
    const email = (document.getElementById("email").value || "").trim();
    const pass = (document.getElementById("password").value || "").trim();

    if (!name || !email || !pass) {
      alert("Please fill all fields.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some(u => u.email === email)) {
      alert("Email already registered. Please login.");
      return;
    }
    users.push({ name, email, pass });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    window.location.href = "login.html";
  });
});
