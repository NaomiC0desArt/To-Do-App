import { getTodosByProject } from "./to-do.js";
import { getProjectById, projects } from "./project.js";
import { openDialog, closeDialog, closeAllDialogs } from "./dialog.js";
import {
  formatDueDateTime,
  getDueLabel,
  isDueToday,
  isUpcoming,
  isDueWithinDays,
  isOverdue,
  getDueDateTime,
} from "./dates-format.js";

export let dialogMode = "create";
export let editingTodoId = null;

//dialog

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

//empty state
function createEmptyState(
  message = "No tasks yet.",
  sub = "Add one whenever you feel like it.",
) {
  const div = document.createElement("div");
  div.classList.add("empty-state");

  const icon = document.createElement("span");
  icon.classList.add("material-symbols-outlined");
  icon.textContent = "check_circle";

  const p = document.createElement("p");
  p.innerHTML = `<strong>${message}</strong>${sub}`;

  div.appendChild(icon);
  div.appendChild(p);
  return div;
}

//sort
function sortByDueDate(todos) {
  return [...todos].sort((a, b) => {
    const dateA = getDueDateTime(a);
    const dateB = getDueDateTime(b);
    return dateA - dateB;
  });
}

//filterbar
export function createFilterBar(container, options = {}) {
  const {
    showProjectFilter = true,
    showOverdueFilter = false,
    showUpcomingRange = false,
  } = options;

  const bar = document.createElement("div");
  bar.classList.add("filter-bar");

  let projectSelect = null;
  let overdueSelect = null;
  let rangeSelect = null;

  if (showProjectFilter) {
    const label = document.createElement("label");
    label.textContent = "Project:";

    projectSelect = document.createElement("select");
    projectSelect.classList.add("filter-select");

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All projects";
    projectSelect.appendChild(allOpt);

    projects.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      projectSelect.appendChild(opt);
    });

    bar.appendChild(label);
    bar.appendChild(projectSelect);
  }

  if (showOverdueFilter) {
    const label = document.createElement("label");
    label.textContent = "Show:";

    overdueSelect = document.createElement("select");
    overdueSelect.classList.add("filter-select");

    [
      { value: "all", label: "All tasks" },
      { value: "overdue", label: "Overdue only" },
      { value: "active", label: "Active only" },
    ].forEach(({ value, label: text }) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = text;
      overdueSelect.appendChild(opt);
    });

    bar.appendChild(label);
    bar.appendChild(overdueSelect);
  }

  if (showUpcomingRange) {
    const label = document.createElement("label");
    label.textContent = "Due in:";

    rangeSelect = document.createElement("select");
    rangeSelect.classList.add("filter-select");

    [
      { value: "all", label: "All upcoming" },
      { value: "7", label: "Next 7 days" },
      { value: "14", label: "Next 14 days" },
      { value: "30", label: "Next 30 days" },
    ].forEach(({ value, label: text }) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = text;
      rangeSelect.appendChild(opt);
    });

    bar.appendChild(label);
    bar.appendChild(rangeSelect);
  }

  container.appendChild(bar);

  return {
    bar,
    getFilters() {
      return {
        projectId: projectSelect?.value ?? "all",
        overdueFilter: overdueSelect?.value ?? "all",
        upcomingRange: rangeSelect?.value ?? "all",
      };
    },
    onChange(callback) {
      bar.addEventListener("change", callback);
    },
  };
}

//render todo

function renderTodo(Todo) {
  const div = document.createElement("div");
  div.classList.add("outside-div");
  div.dataset.id = Todo.id;

  if (Todo.isComplete) {
    div.classList.add("completed");
  }

  if (isOverdue(Todo)) {
    div.classList.add("overdue");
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

  const textDiv = document.createElement("div");
  textDiv.classList.add("text-div");

  const title = document.createElement("p");
  title.classList.add("render-title");
  title.textContent = Todo.name;

  textDiv.appendChild(title);

  //description
  if (Todo.description) {
    const description = document.createElement("p");
    description.classList.add("render-description");
    description.textContent = Todo.description;
    textDiv.appendChild(description);
  }

  //div for hour and date.
  const dateTimeDiv = document.createElement("div");
  dateTimeDiv.classList.add("dateTime-div");

  const calendarIcon = document.createElement("span");
  calendarIcon.classList.add("material-symbols-outlined");
  calendarIcon.textContent = "calendar_month";

  const dateTime = document.createElement("span");
  dateTime.textContent = formatDueDateTime(Todo);

  //appending childs
  dateTimeDiv.appendChild(calendarIcon);
  dateTimeDiv.appendChild(dateTime);

  //div expiration
  const expirationDiv = document.createElement("div");
  expirationDiv.classList.add("expiration-div");
  expirationDiv.textContent = getDueLabel(Todo);

  infoDiv.appendChild(textDiv);
  infoDiv.appendChild(dateTimeDiv);
  infoDiv.appendChild(expirationDiv);

  //actions
  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("actions-div");

  const editBtn = document.createElement("button");
  editBtn.classList.add("todo-edit-btn");
  const editIcon = document.createElement("span");
  editIcon.classList.add("material-symbols-outlined");
  editIcon.textContent = "edit";
  editBtn.appendChild(editIcon);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("todo-delete-btn");
  const deleteIcon = document.createElement("span");
  deleteIcon.classList.add("material-symbols-outlined");
  deleteIcon.textContent = "delete";
  deleteBtn.appendChild(deleteIcon);

  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);

  div.appendChild(btnDiv);
  div.appendChild(infoDiv);
  div.appendChild(actionsDiv);

  return div;
}

//render helpers

function buildProjectSection(project, todos) {
  const projectSection = document.createElement("div");
  projectSection.classList.add("project-section");

  const projectTitle = document.createElement("h2");
  projectTitle.classList.add("project-name");
  projectTitle.textContent = project.name;

  const todoContainer = document.createElement("div");
  todoContainer.classList.add("todos-container");

  projectSection.appendChild(projectTitle);

  if (todos.length === 0) {
    todoContainer.appendChild(createEmptyState());
  } else {
    todos.forEach((todo) => todoContainer.appendChild(renderTodo(todo)));
  }

  projectSection.appendChild(todoContainer);
  return projectSection;
}

export function renderTodos(projectsArr, parentContainer, filters = {}) {
  const { projectId = "all", overdueFilter = "all" } = filters;
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  const targetProjects =
    projectId === "all"
      ? projectsArr
      : projectsArr.filter((p) => p.id === projectId);

  let totalRendered = 0;

  targetProjects.forEach((project) => {
    let todos = sortByDueDate(getTodosByProject(project.id));

    if (overdueFilter === "overdue") {
      todos = todos.filter((t) => isOverdue(t));
    } else if (overdueFilter === "active") {
      todos = todos.filter((t) => !isOverdue(t) && !t.isComplete);
    }

    totalRendered += todos.length;
    div.appendChild(buildProjectSection(project, todos));
  });

  if (totalRendered === 0 && projectId !== "all") {
    div.innerHTML = "";
    div.appendChild(
      createEmptyState("No tasks here.", "Try a different filter."),
    );
  }

  parentContainer.appendChild(div);
}

export function renderTodosByProject(projectId, parentContainer) {
  const projectTodos = sortByDueDate(getTodosByProject(projectId));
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

  if (projectTodos.length === 0) {
    todoContainer.appendChild(
      createEmptyState(
        "No tasks in this project yet.",
        "Add one whenever you feel like it.",
      ),
    );
  } else {
    projectTodos.forEach((todo) => {
      todoContainer.appendChild(renderTodo(todo));
    });
  }

  projectSection.appendChild(todoContainer);
  parentContainer.appendChild(projectSection);
}

export function renderTodosToday(projectsArr, parentContainer, filters = {}) {
  const { projectId = "all" } = filters;
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  const targetProjects =
    projectId === "all"
      ? projectsArr
      : projectsArr.filter((p) => p.id === projectId);

  let totalRendered = 0;

  targetProjects.forEach((project) => {
    const todos = sortByDueDate(
      getTodosByProject(project.id).filter((t) => isDueToday(t)),
    );
    totalRendered += todos.length;
    div.appendChild(buildProjectSection(project, todos));
  });

  if (totalRendered === 0) {
    div.innerHTML = "";
    div.appendChild(
      createEmptyState("Nothing due today.", "Enjoy the free time!"),
    );
  }

  parentContainer.appendChild(div);
}

export function renderTodosUpcoming(
  projectsArr,
  parentContainer,
  filters = {},
) {
  const { projectId = "all", upcomingRange = "all" } = filters;
  const div = document.createElement("div");
  div.classList.add("todos-all-list");

  const targetProjects =
    projectId === "all"
      ? projectsArr
      : projectsArr.filter((p) => p.id === projectId);

  let totalRendered = 0;

  targetProjects.forEach((project) => {
    let todos = getTodosByProject(project.id).filter((t) => isUpcoming(t));

    if (upcomingRange !== "all") {
      const days = parseInt(upcomingRange, 10);
      todos = todos.filter((t) => isDueWithinDays(t, days));
    }

    todos = sortByDueDate(todos);
    totalRendered += todos.length;
    div.appendChild(buildProjectSection(project, todos));
  });

  if (totalRendered === 0) {
    div.innerHTML = "";
    div.appendChild(
      createEmptyState(
        "No upcoming tasks.",
        "Add one whenever you feel like it.",
      ),
    );
  }

  parentContainer.appendChild(div);
}

//sidebar renders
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

  select.innerHTML = ""; 

  projects.forEach((project) => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    select.appendChild(option);
  });
}


//idk borrar
export function showEditTask(id) {
  dialogMode = "edit";

  let todoId = id;
}

function completeTodo() {
  //when user clicks the whole outside-div then it togles to complete or not
  //when completed theres a text-decoration-line: line-through; in the title and it bcs green
  //also the other text becomes grey.
}
