export function displayTodos(data = []) {
  const container = document.getElementById("todos-container");
  container.innerHTML = "";
  data.forEach(todo => {
    const card = document.createElement("div");
    card.className = "todo";
    card.innerHTML = `
      <div>
        <h3>${escapeHtml(todo.title)}</h3>
        <div class="meta">User ID: ${todo.userId} • ID: ${todo.id}</div>
      </div>
      <div class="meta">Status: ${todo.completed ? "Completed ✅" : "Pending ⏳"}</div>
    `;
    container.appendChild(card);
  });
}
function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

