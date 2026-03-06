import { saveTodos } from "./storage";

let todos = [];

export class ToDo {
  constructor(name, description, dueDate, dueTime, priority, projectId) {
    this.id = crypto.randomUUID();
    (this.name = name),
      (this.description = description),
      (this.dueDate = dueDate),
      (this.dueTime = dueTime),
      (this.priority = priority),
      (this.projectId = projectId),
      (this.isComplete = false);
  }

  changeState() {
    this.isComplete = !this.isComplete;
  }
}

export function initTodos(loadedTodos) {
  todos = loadedTodos;
}

function addTodo({ name, description, dueDate, dueTime, priority, projectId }) {
  const newTodo = new ToDo(
    name,
    description,
    dueDate,
    dueTime,
    priority,
    projectId
  );
  todos.push(newTodo);
  saveTodos(todos);
}

function updateStatus(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.changeState();
    saveTodos(todos);
  }

  return todo;
}

function updateTodo(
  id,
  { name, description, dueDate, dueTime, priority, projectId } = {}
) {
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return;
  }

  todo.name = name ?? todo.name;
  todo.description = description ?? todo.description;
  todo.dueDate = dueDate ?? todo.dueDate;
  todo.dueTime = dueTime ?? todo.dueTime;
  todo.priority = priority ?? todo.priority;
  todo.projectId = projectId ?? todo.projectId;

  saveTodos(todos);
}

function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
  }

  saveTodos(todos);
}

function getTodosByProject(projectId) {
  return todos.filter((todo) => todo.projectId == projectId);
}

function deleteTodosByProyect(projectId) {
  for (let i = todos.length - 1; i >= 0; i--) {
    if (todos[i].projectId === projectId) {
      deleteTodo(todos[i].id);
    }
  }
}

export {
  addTodo,
  updateStatus,
  updateTodo,
  deleteTodo,
  getTodosByProject,
  deleteTodosByProyect,
  todos,
};
