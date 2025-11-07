// Paste Bypass Content Script
// This script intercepts paste events and manually inserts text into input fields

(function() {
  'use strict';

  let isEnabled = true; // Default enabled

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'toggle') {
      isEnabled = request.enabled;
      sendResponse({ success: true });
    } else if (request.action === 'getStatus') {
      sendResponse({ enabled: isEnabled });
    }
    return true;
  });

  // Function to insert text into an element
  function insertText(element, text) {
    if (!element || !text) return;

    const start = element.selectionStart || 0;
    const end = element.selectionEnd || 0;
    const value = element.value || '';

    // Insert text at cursor position
    const newValue = value.substring(0, start) + text + value.substring(end);
    element.value = newValue;

    // Set cursor position after inserted text
    const newPosition = start + text.length;
    element.setSelectionRange(newPosition, newPosition);

    // Trigger input and change events to notify the website
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Handle paste event
  function handlePaste(e) {
    if (!isEnabled) return;

    const target = e.target;
    const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

    if (!isInput) return;

    // Prevent default paste behavior
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    // Get clipboard data
    const clipboardData = e.clipboardData || window.clipboardData;
    if (!clipboardData) {
      // Fallback: try to get from clipboard API
      navigator.clipboard.readText().then(text => {
        if (target.isContentEditable) {
          // For contentEditable elements
          const selection = window.getSelection();
          if (selection.rangeCount > 0) {
            selection.deleteContents();
            const textNode = document.createTextNode(text);
            selection.getRangeAt(0).insertNode(textNode);
            selection.collapseToEnd();
          }
        } else {
          insertText(target, text);
        }
      }).catch(err => {
        console.error('Failed to read clipboard:', err);
      });
      return;
    }

    const pastedText = clipboardData.getData('text/plain');
    if (!pastedText) return;

    if (target.isContentEditable) {
      // For contentEditable elements (like rich text editors)
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        selection.deleteContents();
        const textNode = document.createTextNode(pastedText);
        selection.getRangeAt(0).insertNode(textNode);
        selection.collapseToEnd();
      }
    } else {
      // For regular input and textarea elements
      insertText(target, pastedText);
    }
  }

  // Add paste event listener with capture phase to intercept before website handlers
  document.addEventListener('paste', handlePaste, true);

  // Also handle Ctrl+V / Cmd+V keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if (!isEnabled) return;

    const isPasteShortcut = (e.ctrlKey || e.metaKey) && e.key === 'v';
    if (!isPasteShortcut) return;

    const target = e.target;
    const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

    if (!isInput) return;

    // Let the paste event handler deal with it, but ensure it's not blocked
    // We'll handle it in the paste event
  }, true);

  console.log('Paste Bypass extension loaded and active');
})();

