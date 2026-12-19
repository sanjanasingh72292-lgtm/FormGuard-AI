
console.log("FormGuard AI: Background service worker started!");

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
    console.log("FormGuard AI installed successfully!");
});
