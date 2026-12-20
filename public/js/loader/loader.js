const loader = document.getElementById('loader');

function startLoader() {
  loader.classList.remove('complete');
  void loader.offsetWidth; 
  loader.classList.add('loading');
}

function finishLoader() {
  loader.classList.remove('loading');
  loader.classList.add('complete');
}

startLoader();
window.addEventListener('load', finishLoader);

document.addEventListener('submit', () => {
  startLoader();
});

window.addEventListener('beforeunload', () => {
  startLoader();
});
