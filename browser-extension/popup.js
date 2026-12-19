
const scanButton = document.getElementById("scan-button");
const formCount = document.getElementById("form-count");

scanButton.addEventListener("click", async () => {
    formCount.textContent = "Scanning page...";

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab || !tab.id) {
            formCount.textContent = "No active tab found.";
            return;
        }

        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => document.querySelectorAll("form").length
        });

        const count = results[0].result;

        formCount.textContent = `${count} form(s) detected.`;

    } catch (error) {
        formCount.textContent = "Cannot scan this page.";
        console.error(error);
    }
});
