import {
  renderTodos,
  renderTodosToday,
  renderTodosUpcoming,
  createFilterBar,
} from "./ui.js";

function reRenderList(
  renderFn,
  projectsArr,
  container,
  listWrapper,
  getFilters,
) {
  listWrapper.innerHTML = "";
  renderFn(projectsArr, listWrapper, getFilters());
}

export function showToday(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "Today";
  principalTitle.classList.add("today-section");
  content.appendChild(principalTitle);

  const { getFilters, onChange } = createFilterBar(parentContainer, {
    showProjectFilter: true,
    showOverdueFilter: false,
    showUpcomingRange: false,
  });

  const listWrapper = document.createElement("div");
  parentContainer.appendChild(listWrapper);

  const render = () =>
    reRenderList(
      renderTodosToday,
      projectsArr,
      parentContainer,
      listWrapper,
      getFilters,
    );
  onChange(render);
  render();
}

export function showUpcoming(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "Upcomming";
  principalTitle.classList.add("Upcomming-section");
  content.appendChild(principalTitle);

  const { getFilters, onChange } = createFilterBar(parentContainer, {
    showProjectFilter: true,
    showOverdueFilter: false,
    showUpcomingRange: true,
  });

  const listWrapper = document.createElement("div");
  parentContainer.appendChild(listWrapper);

  const render = () =>
    reRenderList(
      renderTodosUpcoming,
      projectsArr,
      parentContainer,
      listWrapper,
      getFilters,
    );
  onChange(render);
  render();
}

export function showAll(projectsArr, parentContainer) {
  parentContainer.innerHTML = "";
  const principalTitle = document.createElement("h2");
  principalTitle.textContent = "All Tasks";
  principalTitle.classList.add("All-section");

  content.appendChild(principalTitle);

  const { getFilters, onChange } = createFilterBar(parentContainer, {
    showProjectFilter: true,
    showOverdueFilter: true,
    showUpcomingRange: false,
  });

  const listWrapper = document.createElement("div");
  parentContainer.appendChild(listWrapper);

  const render = () =>
    reRenderList(
      renderTodos,
      projectsArr,
      parentContainer,
      listWrapper,
      getFilters,
    );
  onChange(render);
  render();
}
