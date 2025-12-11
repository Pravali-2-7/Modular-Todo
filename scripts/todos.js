import { Navbar } from "../components/navbar.js";
import { Footer } from "../components/footer.js";
import { displayTodos } from "../modules/displayTodos.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = Navbar();
  document.getElementById("footer").innerHTML = Footer();
  const logged = localStorage.getItem("loggedInUser");
  if (!logged) {
    alert("Please login first.");
    window.location.href = "login.html";
    return;
  }
  fetch("https://jsonplaceholder.typicode.com/todos")
    .then(r => r.json())
    .then(data => displayTodos(data.slice(0, 30))) // show first 30
    .catch(err => {
      console.error(err);
      const c = document.getElementById("todos-container");
      c.innerHTML = "<p style='color:var(--muted)'>Could not load todos. Try again later.</p>";
    });
});
