const buttons = document.querySelectorAll('[data-view]');
const views = document.querySelectorAll('.view');

function showView(viewId) {
  views.forEach((view) => {
    view.classList.toggle('active', view.id === viewId);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    showView(button.dataset.view);
  });
});
