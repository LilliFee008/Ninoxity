// Background service worker for Article Analyst Pro

chrome.runtime.onInstalled.addListener(() => {
    console.log('Article Analyst Pro extension installed');
});

// Example: Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'ANALYSIS_COMPLETE') {
        console.log('Analysis received:', request.data);
        // Handle the analysis data (e.g., save to storage)
    }
});
