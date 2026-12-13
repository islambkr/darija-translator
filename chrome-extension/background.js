// When the extension is installed: add an entry to the context (right-click) menu.
// It is displayed when some text is selected (%s is replaced by the selected text).
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translate",
    title: 'Translate "%s" to Darija',
    contexts: ["selection"]
  });
});

// Click on the icon of the extension: open the side panel
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

// Click on the context menu entry: copy the selected text and open the side panel.
// Then, sidepanel.js pastes the text and translates it.
chrome.contextMenus.onClicked.addListener((info, tab) => {
  chrome.storage.session.set({ selection: info.selectionText });
  chrome.sidePanel.open({ windowId: tab.windowId });
});
