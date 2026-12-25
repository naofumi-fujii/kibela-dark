// Marks the page as off when the user turned the dark colors off (dark.css reads the mark)
function apply(enabled) {
  if (enabled) {
    delete document.documentElement.dataset.kibelaDark;
  } else {
    document.documentElement.dataset.kibelaDark = "off";
  }
}

chrome.storage.local.get({ enabled: true }).then(({ enabled }) => apply(enabled));

// Follows the switch in background.js, so every open Kibela tab changes at once
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) apply(changes.enabled.newValue);
});
