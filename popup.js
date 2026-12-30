document.getElementById("readBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      window.speechSynthesis.cancel();

      let textToRead = "";
      const selection = window.getSelection();

      if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
        // Build a range starting at the user's selection and running to the end of the page
        const startRange = selection.getRangeAt(0);
        const rangeToEnd = document.createRange();
        rangeToEnd.setStart(startRange.startContainer, startRange.startOffset);
        rangeToEnd.setEndAfter(document.body.lastChild);

        // Use a hidden temp element or selection swap so innerText preserves spacing/line breaks
        const savedRange = startRange.cloneRange();
        selection.removeAllRanges();
        selection.addRange(rangeToEnd);
        textToRead = selection.toString().trim();

        // Restore the user's original highlight so the page doesn't stay fully selected
        selection.removeAllRanges();
        selection.addRange(savedRange);
      } else {
        textToRead = document.body.innerText.trim();
      }

      if (!textToRead) return;

      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  });
});

document.getElementById("stopBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => window.speechSynthesis.cancel()
  });
});

