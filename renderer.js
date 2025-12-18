const dropArea = document.getElementById("drop-area");
const statusEl = document.querySelector("footer span");
const selectBtn = document.getElementById("select-file");

// -------- BOTÃO --------
selectBtn.addEventListener("click", async () => {
  const path = await window.electronAPI.selectFile();
  if (path) window.electronAPI.fileDropped({ path });
});

// -------- DRAG & DROP --------
["dragenter", "dragover", "dragleave", "drop"].forEach((e) =>
  dropArea.addEventListener(e, (ev) => ev.preventDefault())
);

["dragenter", "dragover"].forEach((e) =>
  dropArea.addEventListener(e, () => dropArea.classList.add("highlight"))
);

["dragleave", "drop"].forEach((e) =>
  dropArea.addEventListener(e, () => dropArea.classList.remove("highlight"))
);

dropArea.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    window.electronAPI.fileDropped({
      name: file.name,
      content: new Uint8Array(reader.result),
    });
  };

  reader.readAsArrayBuffer(file);
});

// -------- STATUS --------
window.electronAPI.onStatusUpdated(({ text, color }) => {
  statusEl.textContent = text;
  statusEl.style.color = color;
});
