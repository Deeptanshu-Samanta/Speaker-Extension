document.getElementById("readBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      window.speechSynthesis.cancel();
      const text = window.getSelection().toString().trim() || document.body.innerText;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0; // Adjust reading speed here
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
