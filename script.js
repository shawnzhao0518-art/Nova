const iframe = document.getElementById('webview');
const urlInput = document.getElementById('url');
const goBtn = document.getElementById('go');
const refreshBtn = document.getElementById('refresh');

function isValidUrl(value) {
  try {
    new URL(value);
    return true;
  } catch (_) {
    return false;
  }
}

function loadURL(url) {
  if (!url.startsWith('http')) url = 'https://' + url;
  iframe.src = url;
  urlInput.value = url;
}

goBtn.addEventListener('click', () => {
  const value = urlInput.value.trim();
  if (isValidUrl(value) || value.includes('.')) {
    loadURL(value);
  } else {
    const searchUrl = 'https://www.google.com/search?q=' + encodeURIComponent(value);
    iframe.src = searchUrl;
  }
});

refreshBtn.addEventListener('click', () => iframe.src = iframe.src);

urlInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') goBtn.click();
});