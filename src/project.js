import { deleteTodosByProyect } from "./to-do.js";
import { saveProjects } from "./storage.js";

let projects = [];

export class Project {
  constructor(name, description) {
    this.id = crypto.randomUUID();
    (this.name = name), (this.description = description);
  }
}

export function initProjects(loadedProjects) {
  projects = loadedProjects;
}

function addProject(title, description = "") {
  let newProject = new Project(title, description);
  projects.push(newProject);

  saveProjects(projects);
}

function getAllProjects() {
  return projects;
}

function deleteProject(id) {
  const index = projects.findIndex((project) => project.id === id);

  if (index !== -1) {
    projects.splice(index, 1);
  }
  //logic to delete every todo that has that id
  deleteTodosByProyect(id);

  saveProjects(projects);
}

function getProjectById(id) {
  const project = projects.find((p) => p.id === id);

  return project;
}
export { addProject, getAllProjects, deleteProject, getProjectById, projects };
