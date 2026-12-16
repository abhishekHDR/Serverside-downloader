async function download() {
  let input = document.getElementById("link");
  let link = input.value.trim();

  if (!link) {
    alert("Pehle link paste kar bhai!");
    return;
  }

  let btn = document.getElementById("Sh");
  btn.innerText = "Downloading...";
  btn.disabled = true;

  try {
    let response = await fetch(link);
    if (!response.ok) {
      throw new Error("File nahi mili");
    }

    let blob = await response.blob();
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;

    // link se naam nikalne ki koshish
    let fileName = link.split("/").pop().split("?")[0];
    if (!fileName || !fileName.includes(".")) {
      fileName = "my-file";
    }
    a.download = fileName;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
    alert("Download ho gaya! 🔥");

  } catch (err) {
    alert("Ye link download nahi hoga bhai. Direct link chahiye jaise .jpg / .mp4 wala. Insta / Youtube ke page wale link se nahi hoga.");
    console.log(err);
  }

  btn.innerText = "Search";
  btn.disabled = false;
}
