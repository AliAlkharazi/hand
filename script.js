// Copy the BibTeX entry. Without clipboard access, select the text so it can be copied by hand.
const button = document.querySelector(".copy");
const entry = document.querySelector("#bibtex-entry");

button.hidden = false;
button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(entry.textContent);
    button.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(entry);
    button.textContent = "Selected";
  }
  setTimeout(() => { button.textContent = "Copy"; }, 2000);
});
