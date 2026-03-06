import { getFormData, mapearDatos } from "./utils";
import { closeDialog, closeAllDialogs, openDialog } from "./dialog";
import { addTodo, updateTodo, todos, deleteTodo, updateStatus } from "./to-do";
import { deleteProject, addProject, projects } from "./project";
import {
  showAddTask,
  renderProjects,
  renderTodosByProject,
  updateProjectSelect,
  setDialogMode,
  dialogMode,
  editingTodoId,
} from "./ui";
import { showToday, showUpcoming, showAll } from "./views";

const container = document.querySelector(".content");

let confirmCallback = null;

function setupConfirmDialog() {
  // Inject confirm dialog HTML if not present
  if (!document.getElementById("confirm-dialog")) {
    const dialog = document.createElement("dialog");
    dialog.id = "confirm-dialog";
    dialog.innerHTML = `
      <div class="confirm-dialog-body">
        <h3 id="confirm-title">Are you sure?</h3>
        <p id="confirm-message"></p>
        <div class="confirm-actions">
          <button class="btn-confirm-cancel">Cancel</button>
          <button class="btn-confirm-delete">Delete</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);

    dialog
      .querySelector(".btn-confirm-cancel")
      .addEventListener("click", () => {
        dialog.close();
        confirmCallback = null;
      });

    dialog
      .querySelector(".btn-confirm-delete")
      .addEventListener("click", () => {
        dialog.close();
        if (typeof confirmCallback === "function") {
          confirmCallback();
          confirmCallback = null;
        }
      });
  }
}

function showConfirm(title, message, onConfirm) {
  const dialog = document.getElementById("confirm-dialog");
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-message").textContent = message;
  confirmCallback = onConfirm;
  dialog.showModal();
}

export function setupEventListeners() {
  setupConfirmDialog();
  setupFormEvents();
  setupButtonEvents();
  setupProjectEvents();
  setupTodoEvents();
}

//form
function setupFormEvents() {
  const form = document.querySelector(".task-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    //getting the values
    const data = getFormData();

    if (dialogMode === "create") {
      addTodo(data);
    } else if (dialogMode === "edit") {
      updateTodo(editingTodoId, data);
    }

    closeDialog("todo");
    form.reset();

    charCount.textContent = "0/225";
    textarea.style.height = "auto";
  });

  const btnCancel = document.querySelector(".btn-cancel");
  btnCancel.addEventListener("click", () => {
    closeDialog("todo");
  });
  // Event del textarea (contador)
  const charCount = document.getElementById("charCount");
  const textarea = document.getElementById("description");
  const maxLength = textarea.getAttribute("maxlength");

  textarea.addEventListener("input", () => {
    charCount.textContent = `${textarea.value.length}/${maxLength}`;
  });

  textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
  });
}

function setupButtonEvents() {
  document.getElementById("addTaskBtn").onclick = showAddTask;

  document.getElementById("upcomingBtn").onclick = () => {
    container.innerHTML = "";
    showUpcoming(projects, container);
  };

  document.getElementById("todayBtn").onclick = () => {
    container.innerHTML = "";
    showToday(projects, container);
  };

  document.getElementById("allBtn").onclick = () => {
    container.innerHTML = "";
    showAll(projects, container);
  };
  //create project btn
  const createProjectBtn = document.querySelector("#create-project-btn");
  createProjectBtn.addEventListener("click", () => {
    closeAllDialogs();
    openDialog("project");
  });

  const dialogProject = document.querySelector("#project-dialog");
  dialogProject.addEventListener("click", (e) => {
    if (e.target === dialogProject) {
      closeDialog("project");
    }
  });
}

function setupProjectEvents() {
  // Clicks en proyectos
  const projectContainer = document.querySelector(".my-proyects");

  projectContainer.addEventListener("click", (e) => {
    if (e.target.closest(".project-delete-btn")) return;

    const projectItem = e.target.closest(".project-item");
    if (!projectItem) return;

    container.innerHTML = "";
    renderTodosByProject(projectItem.dataset.id, container);
  });

  // Eliminar proyecto
  projectContainer.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".project-delete-btn");
    if (!deleteBtn) return;

    e.stopPropagation();

    const projectItem = deleteBtn.closest(".project-item");
    if (!projectItem) return;

    const projectId = projectItem.dataset.id;
    const projectName =
      projectItem.querySelector("span:nth-child(2)")?.textContent ??
      "this project";

    showConfirm(
      `Delete "${projectName}"?`,
      "All tasks in this project will also be permanently deleted. This cannot be undone.",
      () => {
        deleteProject(projectId);
        renderProjects(projects);
        showAll(projects, container);
      },
    );
  });

  //agregar proyecto
  const projectForm = document.querySelector(".project-form");

  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#project-name").value.trim();
    const description = document.querySelector("#project-description").value;

    addProject(name, description);
    updateProjectSelect();
    closeDialog("project");
    projectForm.reset();
    renderProjects(projects);
  });
}

function setupTodoEvents() {
  // Completar todo
  container.addEventListener("click", (e) => {
    if (
      e.target.closest(".todo-edit-btn") ||
      e.target.closest(".todo-delete-btn")
    )
      return;

    const todoDiv = e.target.closest(".outside-div");
    if (!todoDiv) return;

    const checkbox = todoDiv.querySelector(".todo-check");
    if (!checkbox) return;

    if (e.target === checkbox) return;

    checkbox.checked = !checkbox.checked;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));
  });

  container.addEventListener("change", (e) => {
    const todoDiv = e.target.closest(".outside-div");
    if (!todoDiv) return;

    const updated = updateStatus(todoDiv.dataset.id);
    if (!updated) return;

    if (updated.isComplete) {
      todoDiv.classList.add("completed");
      todoDiv.classList.remove("overdue");
    } else {
      todoDiv.classList.remove("completed");
    }
  });
  // Editar todo
  container.addEventListener("click", (e) => {
    const todoEditBtn = e.target.closest(".todo-edit-btn");
    if (!todoEditBtn) return;

    e.stopPropagation();

    const todoId = todoEditBtn.closest(".outside-div").dataset.id;
    const todo = todos.find((t) => t.id === todoId);

    setDialogMode("edit", todoId);
    mapearDatos(todo);
    closeAllDialogs();
    openDialog("todo");
  });

  // Eliminar todo
  container.addEventListener("click", (e) => {
    const todoDeleteBtn = e.target.closest(".todo-delete-btn");
    if (!todoDeleteBtn) return;

    e.stopPropagation();

    const todoId = todoDeleteBtn.closest(".outside-div").dataset.id;
    deleteTodo(todoId);
    //need to change this bcs i need to change the funtion for rendering
    todoDeleteBtn.closest(".outside-div").remove();
  });
}
