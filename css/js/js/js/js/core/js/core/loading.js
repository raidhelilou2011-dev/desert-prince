const screen = document.getElementById('loading');
const bar = document.getElementById('loading-bar');
const text = document.getElementById('loading-text');

export function setProgress(percent, message) {
  bar.value = percent;
  text.textContent = message;
}

export function hideLoading() {
  screen.classList.add('hidden');
}

export function showLoadingError() {
  text.textContent = 'Loading failed. Tap the red button for details.';
}
