(() => {
  const button = document.getElementById("copy-citation");
  const citation = document.getElementById("bibtex");
  const details = document.getElementById("citation-details");
  const status = document.getElementById("copy-status");
  if (!button || !citation || !details || !status) return;
  button.hidden = false;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      status.textContent = "BibTeX copied.";
    } catch {
      details.open = true;
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      citation.focus();
      status.textContent = "Copy the BibTeX manually.";
    }
  });
})();
