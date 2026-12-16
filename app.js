const downloadBtn = document.getElementById('downloadBtn');
const linkInput = document.getElementById('linkInput');
const statusText = document.getElementById('status');

if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const link = linkInput.value.trim();
    if (!link) {
      statusText.textContent = "Bhai pehle link to daal!";
      return;
    }

    statusText.textContent = "Server se la raha hu... ruko...";

    // Tera Render wala server
    const serverUrl = "https://serverside-downloader.onrender.com/download?url=" + encodeURIComponent(link);

    // Download shuru
    window.open(serverUrl, '_blank');
    statusText.textContent = "Download shuru ho gaya hoga, check kar!";
  });
}
