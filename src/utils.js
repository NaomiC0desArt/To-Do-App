function getFormData() {
  const title = document.querySelector("#task-title").value.trim();
  const description = document.querySelector("#description").value.trim();
  const dueDate = document.querySelector("#date").value || null;
  const dueTime = document.querySelector("#hour").value || null;
  const priority = document.querySelector("#priority").value || null;
  const projectId = document.querySelector("#project").value || null;

  return {
    name: title,
    description,
    dueDate,
    dueTime,
    priority,
    projectId,
  };
}

function mapearDatos(todo) {
  console.log(todo.dueTime, typeof todo.dueTime);
  console.log(todo.priority);

  document.querySelector("#task-title").value = todo.name;
  document.querySelector("#description").value = todo.description;
  document.querySelector("#date").value = todo.dueDate;
  document.querySelector("#hour").value = todo.dueTime;
  document.querySelector("#priority").value = todo.priority;
  document.querySelector("#project").value = todo.projectId;

  document.querySelector("#btn-addTask").textContent = "Save changes";
}

export { getFormData, mapearDatos };
