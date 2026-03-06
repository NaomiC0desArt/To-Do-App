const dialogs = {
  todo: document.querySelector("#create-dialog"),
  project: document.querySelector("#project-dialog"),
};

function openDialog(name) {
  dialogs[name]?.showModal();
}

function closeDialog(name) {
  dialogs[name]?.close();
}

function closeAllDialogs() {
  Object.values(dialogs).forEach((d) => d.close());
}

export { openDialog, closeDialog, closeAllDialogs };
