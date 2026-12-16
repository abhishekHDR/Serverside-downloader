function download() {
  const link = document.getElementById('link').value.trim();
  if (!link) {
    alert("Bhai pehle link to daal!");
    return;
  }

  const serverUrl = "https://serverside-downloader.onrender.com/download?url=" + encodeURIComponent(link);
  window.open(serverUrl, '_blank');
}
