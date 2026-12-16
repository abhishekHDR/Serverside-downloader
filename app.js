function download() {
  const link = document.getElementById('link').value.trim();
  if (!link) {
    alert("Bhai pehle link to daal!");
    return;
  }

  // Agar YouTube ka link hai to /yt pe bhejo, warna /download pe
  let endpoint = "/download";
  if (link.includes("youtube.com") || link.includes("youtu.be")) {
    endpoint = "/yt";
  }

  window.open(endpoint + "?url=" + encodeURIComponent(link), "_blank");
}
