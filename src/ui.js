import { getTodosByProject } from "./to-do.js";
import { getProjectById, projects } from "./project.js";
import { openDialog, closeDialog, closeAllDialogs } from "./dialog.js";
import {
  formatDueDateTime,
  getDueLabel,
  isDueToday,
  isUpcoming,
} from "./dates-format.js";

export let dialogMode = "create";
export let editingTodoId = null;

export function showAddTask() {
  dialogMode = "create";
  const form = document.querySelector(".task-form");
  form.reset();
  document.querySelector("#btn-addTask").textContent = "Add Task";

  openDialog("todo");
}

export function setDialogMode(mode, TodoId = null) {
  dialogMode = mode;
  editingTodoId = TodoId;
}

export function showEditTask(id) {
  dialogMode = "edit";

  let todoId = id;
}

export function renderTodos(ProjectsArr, parentContainer) {
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  ProjectsArr.forEach((project) => {
    const projectSection = document.createElement("div");
    projectSection.classList.add("project-section");

    const projectTitle = document.createElement("h2");
    projectTitle.classList.add("project-name");
    projectTitle.textContent = project.name;

    const todoContainer = document.createElement("div");
    todoContainer.classList.add("todos-container");

    projectSection.appendChild(projectTitle);

    const projectTodos = getTodosByProject(project.id);

    projectTodos.forEach((todo) => {
      const todoElement = renderTodo(todo);
      todoContainer.appendChild(todoElement);
    });

    projectSection.appendChild(todoContainer);

    div.appendChild(projectSection);
  });

  parentContainer.appendChild(div);
}

function renderTodo(Todo) {
  const div = document.createElement("div");
  div.classList.add("outside-div");
  div.dataset.id = Todo.id;

  if (Todo.isComplete) {
    div.classList.add("completed");
  } else {
    div.classList.remove("completed");
  }

  const btnDiv = document.createElement("div");
  btnDiv.classList.add("check-div");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("todo-check");
  checkbox.checked = Todo.isComplete;

  btnDiv.appendChild(checkbox);

  //div for info

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info-div");

  //div for text
  const textDiv = document.createElement("div");
  textDiv.classList.add("text-div");

  const titleDiv = document.createElement("div");

  const title = document.createElement("p");
  title.classList.add("render-title");
  title.textContent = Todo.name;

  titleDiv.appendChild(title);
  textDiv.appendChild(titleDiv);

  //description
  const descriptionDiv = document.createElement("div");

  const description = document.createElement("p");
  description.classList.add("render-description");
  description.textContent = Todo.description;

  descriptionDiv.appendChild(description);
  textDiv.appendChild(descriptionDiv);

  //div for hour and date.
  const dateTimeDiv = document.createElement("div");
  dateTimeDiv.classList.add("dateTime-div");

  const calendarIcon = document.createElement("span");
  calendarIcon.classList.add("material-symbols-outlined");
  calendarIcon.textContent = "calendar_month";

  const dateTime = document.createElement("span");
  dateTime.textContent = formatDueDateTime(Todo);

  //div expiration
  const expirationDiv = document.createElement("div");
  expirationDiv.classList.add("expiration-div");

  const expiration = document.createElement("span");
  expiration.textContent = getDueLabel(Todo);

  //appending childs
  dateTimeDiv.appendChild(calendarIcon);
  dateTimeDiv.appendChild(dateTime);

  expirationDiv.appendChild(expiration);

  infoDiv.appendChild(textDiv);
  infoDiv.appendChild(dateTimeDiv);
  infoDiv.appendChild(expirationDiv);

  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("actions-div");

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("todo-delete-btn");

  const deleteIcon = document.createElement("span");
  deleteIcon.classList.add("material-symbols-outlined");
  deleteIcon.textContent = "delete";

  const editBtn = document.createElement("button");
  editBtn.classList.add("todo-edit-btn");

  const editIcon = document.createElement("span");
  editIcon.classList.add("material-symbols-outlined");
  editIcon.textContent = "edit";

  deleteBtn.appendChild(deleteIcon);
  editBtn.appendChild(editIcon);

  actionsDiv.appendChild(deleteBtn);
  actionsDiv.appendChild(editBtn);

  div.appendChild(btnDiv);
  div.appendChild(infoDiv);
  div.appendChild(actionsDiv);

  return div;
}

export function renderTodosByProject(projectId, parentContainer) {
  const projectTodos = getTodosByProject(projectId);
  const project = getProjectById(projectId);

  const projectSection = document.createElement("div");
  projectSection.classList.add("project-section");

  const projectTitle = document.createElement("h2");
  projectTitle.classList.add("project-name-2");
  projectTitle.textContent = project.name;

  const projectDescr = document.createElement("p");
  projectDescr.textContent = project.description;

  const todoContainer = document.createElement("div");
  todoContainer.classList.add("todos-container");

  projectSection.appendChild(projectTitle);
  projectSection.appendChild(projectDescr);

  projectTodos.forEach((todo) => {
    const todoElm = renderTodo(todo);
    todoContainer.appendChild(todoElm);
  });

  projectSection.appendChild(todoContainer);

  parentContainer.appendChild(projectSection);
}

export function renderProjects(projectsArr) {
  const divProjects = document.querySelector(".my-proyects");
  divProjects.innerHTML = "";
  const listProjects = document.createElement("ul");

  projectsArr.forEach((project) => {
    const projectName = document.createElement("li");
    projectName.classList.add("project-item");
    projectName.dataset.id = project.id;

    const tagIcon = document.createElement("span");
    tagIcon.classList.add("material-symbols-outlined");
    tagIcon.textContent = "tag";

    const text = document.createElement("span");
    text.textContent = project.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("project-delete-btn");

    const deleteIcon = document.createElement("span");
    deleteIcon.classList.add("material-symbols-outlined");
    deleteIcon.textContent = "delete";

    deleteBtn.appendChild(deleteIcon);

    projectName.append(tagIcon, text, deleteBtn);

    listProjects.appendChild(projectName);
  });

  divProjects.appendChild(listProjects);
}

export function updateProjectSelect() {
  const select = document.getElementById("project");

  select.innerHTML = ""; // limpiar opciones previas

  projects.forEach((project) => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    select.appendChild(option);
  });
}

function completeTodo() {
  //when user clicks the whole outside-div then it togles to complete or not
  //when completed theres a text-decoration-line: line-through; in the title and it bcs green
  //also the other text becomes grey.
}

export function renderTodosToday(ProjectsArr, parentContainer) {
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  ProjectsArr.forEach((project) => {
    const projectSection = document.createElement("div");
    projectSection.classList.add("project-section");

    const projectTitle = document.createElement("h2");
    projectTitle.classList.add("project-name");
    projectTitle.textContent = project.name;

    const todoContainer = document.createElement("div");
    todoContainer.classList.add("todos-container");

    projectSection.appendChild(projectTitle);

    const projectTodos = getTodosByProject(project.id);

    projectTodos.forEach((todo) => {
      if (isDueToday(todo)) {
        const todoElement = renderTodo(todo);
        todoContainer.appendChild(todoElement);
      }
    });
    projectSection.appendChild(todoContainer);

    div.appendChild(projectSection);
  });

  parentContainer.appendChild(div);
}

export function renderTodosUpcoming(ProjectsArr, parentContainer) {
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  ProjectsArr.forEach((project) => {
    const projectSection = document.createElement("div");
    projectSection.classList.add("project-section");

    const projectTitle = document.createElement("h2");
    projectTitle.classList.add("project-name");
    projectTitle.textContent = project.name;

    const todoContainer = document.createElement("div");
    todoContainer.classList.add("todos-container");

    projectSection.appendChild(projectTitle);

    const projectTodos = getTodosByProject(project.id);

    projectTodos.forEach((todo) => {
      if (isUpcoming(todo)) {
        const todoElement = renderTodo(todo);
        todoContainer.appendChild(todoElement);
      }
    });
    projectSection.appendChild(todoContainer);

    div.appendChild(projectSection);
  });

  parentContainer.appendChild(div);
}
