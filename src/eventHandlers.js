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
} from "./ui";
import { showToday, showUpcoming, showAll } from "./views";

const container = document.querySelector(".content");

export function setupEventListeners() {
  setupFormEvents();
  setupButtonEvents();
  setupProjectEvents();
  setupTodoEvents();
}

function setupFormEvents() {
  // Event del formulario de tareas
  const form = document.querySelector(".task-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    //getting the values
    const data = getFormData();

    console.log(data);

    if (dialogMode === "create") {
      addTodo(data);
      console.log("Tarea agregada con éxito");
    }
    if (dialogMode === "edit") {
      updateTodo(editingTodoId, data);
    }

    console.log(todos);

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
    const currentLength = textarea.value.length;

    // Update character count display
    charCount.textContent = `${currentLength}/${maxLength}`;
  });

  textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
  });
}

function setupButtonEvents() {
  // Botones de sidebar (All, Today, etc.)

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

  //dialog project??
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
    const projectItem = e.target.closest(".project-item");

    if (!projectItem) return;

    container.innerHTML = "";
    renderTodosByProject(projectItem.dataset.id, container);

    console.log("projecto: ", projectItem.dataset.id);
  });

  // Eliminar proyecto
  projectContainer.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".project-delete-btn");
    if (!deleteBtn) return;

    const projectItem = deleteBtn.closest(".project-item");
    if (!projectItem) return;

    deleteProject(projectItem.dataset.id);
    renderProjects(projects);
    showAll(projects, container);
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
    let id = todoDiv.dataset.id;

    const updateTodo = updateStatus(id);

    if (!updateTodo) return;

    if (updateTodo.isComplete) {
      todoDiv.classList.add("completed");
    } else {
      todoDiv.classList.remove("completed");
    }
  });
  // Editar todo
  container.addEventListener("click", (e) => {
    const todoEditBtn = e.target.closest(".todo-edit-btn");
    if (!todoEditBtn) return;

    const todoId = todoEditBtn.closest(".outside-div").dataset.id;
    const todo = todos.find((t) => t.id === todoId);

    setDialogMode("edit", todoId);

    mapearDatos(todo);
    closeAllDialogs();
    openDialog("todo");

    console.log("edita: ", todoId);
  });

  // Eliminar todo
  container.addEventListener("click", (e) => {
    const todoDeleteBtn = e.target.closest(".todo-delete-btn");
    if (!todoDeleteBtn) return;

    const todoId = todoDeleteBtn.closest(".outside-div").dataset.id;

    console.log("elimina: ", todoId);
    deleteTodo(todoId);
    //need to change this bcs i need to change the funtion for rendering
    todoDeleteBtn.closest(".outside-div").remove();
  });
}
