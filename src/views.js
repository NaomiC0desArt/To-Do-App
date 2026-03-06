import { renderTodos, renderTodosToday, renderTodosUpcoming } from "./ui.js";

export function showToday(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "Today";
  principalTitle.classList.add("today-section");

  content.appendChild(principalTitle);

  renderTodosToday(projectsArr, parentContainer);
}

export function showUpcoming(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "Upcomming";
  principalTitle.classList.add("Upcomming-section");

  content.appendChild(principalTitle);

  renderTodosUpcoming(projectsArr, parentContainer);
}

export function showAll(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "All Tasks";
  principalTitle.classList.add("All-section");

  content.appendChild(principalTitle);

  renderTodos(projectsArr, parentContainer);
}
