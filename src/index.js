import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import {
  addProject,
  getAllProjects,
  initProjects,
  projects,
} from "./project.js";

import {
  addTodo,
  updateStatus,
  updateTodo,
  getTodosByProject,
  todos,
  initTodos,
} from "./to-do.js";

import { renderProjects, updateProjectSelect } from "./ui.js";

import { setupEventListeners } from "./eventHandlers.js";
import { loadProjects, loadTodos } from "./storage.js";

function initializeApp() {
  const saveProjects = loadProjects();
  initProjects(saveProjects);

  const saveTodos = loadTodos();
  initTodos(saveTodos);

  if (projects.length > 0) {
    renderProjects(projects);
  }
}

//main
initializeApp();
updateProjectSelect();
setupEventListeners();
