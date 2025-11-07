// Popup script for Paste Bypass extension

document.addEventListener('DOMContentLoaded', function() {
  const toggleSwitch = document.getElementById('toggleSwitch');
  const toggleLabel = document.getElementById('toggleLabel');

  // Get current tab
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const currentTab = tabs[0];

    // Send message to content script to get status
    chrome.tabs.sendMessage(currentTab.id, { action: 'getStatus' }, function(response) {
      if (chrome.runtime.lastError) {
        // Content script might not be loaded yet
        console.log('Content script not ready');
        return;
      }

      if (response) {
        toggleSwitch.checked = response.enabled;
        updateLabel(response.enabled);
      }
    });
  });

  // Handle toggle switch change
  toggleSwitch.addEventListener('change', function() {
    const isEnabled = toggleSwitch.checked;
    updateLabel(isEnabled);

    // Send message to content script
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'toggle',
        enabled: isEnabled
      }, function(response) {
        if (chrome.runtime.lastError) {
          console.error('Error sending message:', chrome.runtime.lastError);
        }
      });
    });
  });

  function updateLabel(enabled) {
    toggleLabel.textContent = enabled ? 'Enabled' : 'Disabled';
    toggleLabel.style.color = enabled ? '#333' : '#999';
  }
});

