// Flips the saved on/off state when the toolbar icon is clicked (content.js applies it to the pages)
chrome.action.onClicked.addListener(async () => {
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  await chrome.storage.local.set({ enabled: !enabled });
});
