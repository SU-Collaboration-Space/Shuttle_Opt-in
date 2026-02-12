const MENU_ID = 'opt_in_for_shuttle'

// Create the context menu once (on install/update)
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Opt-in for shuttle',
    contexts: ['page'],
    documentUrlPatterns: ['https://su.infotraq.com/servisler*'],
  })
})

// Handle click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID) return
  if (!tab?.id) return

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: 'MAIN', // run in the page context
    func: () => {
      var items = document.querySelectorAll('.switch.btn.off.btn-danger')
      var i = 0
      ;(function loopIt(i) {
        setTimeout(function () {
          items[i].click()
          if (i < items.length - 1) loopIt(i + 1)
        }, 2000)
      })(i)
    },
  })
})
