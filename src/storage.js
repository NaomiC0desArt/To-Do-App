import { Project } from "./project";
import { ToDo } from "./to-do";

export function saveProjects(projectArr) {
  localStorage.setItem("projects", JSON.stringify(projectArr));
}

export function loadProjects() {
  const projectsString = localStorage.getItem("projects");

  if (!projectsString || projectsString === "undefined") {
    return [];
  }

  const projectsData = JSON.parse(projectsString);

  const projects = projectsData.map((data) => {
    const project = new Project(data.name, data.description);
    project.id = data.id;
    return project;
  });

  return projects;
}

export function saveTodos(todosArr) {
  localStorage.setItem("todos", JSON.stringify(todosArr));
}

export function loadTodos() {
  const toDosString = localStorage.getItem("todos");

  if (!toDosString) {
    return [];
  }

  const todosData = JSON.parse(toDosString);

  const todos = todosData.map((data) => {
    const todo = new ToDo(
      data.name,
      data.description,
      data.dueDate,
      data.dueTime,
      data.priority,
      data.projectId
    );

    todo.id = data.id;
    todo.isComplete = data.isComplete;

    return todo;
  });

  return todos;
}
