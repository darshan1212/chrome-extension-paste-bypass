# chrome-extension-paste-bypass

A Chrome extension that allows you to paste text into input fields on websites that have disabled pasting functionality.

## Features

- ✅ Bypasses paste restrictions on any website
- ✅ Works with regular input fields, textareas, and contentEditable elements
- ✅ Simple toggle to enable/disable the extension
- ✅ Works with Ctrl+V (Windows/Linux) and Cmd+V (Mac)
- ✅ Automatically triggers input and change events so websites detect the pasted content

## Installation

### Method 1: Load Unpacked Extension (Recommended for Development)

1. **Download or clone this extension** to your computer

2. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or go to: Menu (three dots) → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Select the `paste-bypass-extension` folder
   - The extension should now appear in your extensions list

5. **Pin the Extension (Optional)**
   - Click the puzzle piece icon in Chrome toolbar
   - Find "Paste Bypass" and click the pin icon to keep it visible

### Method 2: Create Extension Package (For Distribution)

1. Follow steps 1-3 from Method 1
2. Click "Pack extension" button
3. Select the extension directory
4. This will create a `.crx` file that can be distributed

## Usage

1. **Enable the Extension**
   - Click the extension icon in your Chrome toolbar
   - Make sure the toggle switch is "Enabled" (default)

2. **Use as Normal**
   - Navigate to any website with paste restrictions
   - Click on the input field where you want to paste
   - Press Ctrl+V (Windows/Linux) or Cmd+V (Mac)
   - The text will be pasted successfully!

3. **Disable if Needed**
   - Click the extension icon
   - Toggle the switch to "Disabled" if you want to temporarily turn it off

## How It Works

The extension uses a content script that:
- Intercepts paste events before the website can block them
- Manually inserts the clipboard text into the input field
- Triggers the appropriate input/change events so the website recognizes the pasted content
- Works with both regular input fields and rich text editors (contentEditable)

## Files Structure

```
paste-bypass-extension/
├── manifest.json      # Extension configuration
├── content.js         # Main script that handles paste events
├── popup.html         # Extension popup UI
├── popup.css          # Styling for popup
├── popup.js           # Popup functionality
├── icons/             # Extension icons (you'll need to add these)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # This file
```

## Creating Icons

You'll need to create icon files for the extension. You can:
1. Create simple icons using any image editor
2. Use online icon generators
3. Use placeholder images for testing

The icons should be:
- 16x16 pixels (icon16.png)
- 48x48 pixels (icon48.png)
- 128x128 pixels (icon128.png)

## Troubleshooting

**Extension not working?**
- Make sure the extension is enabled (toggle switch is on)
- Refresh the webpage after enabling the extension
- Check if the website uses iframes (the extension should work in iframes too)

**Can't load the extension?**
- Make sure Developer Mode is enabled
- Check that you selected the correct folder (should contain manifest.json)
- Look for error messages in the Extensions page

## Privacy

This extension:
- ✅ Only runs on web pages you visit
- ✅ Does not collect or transmit any data
- ✅ Does not require internet access
- ✅ All processing happens locally in your browser

## License

Free to use and modify as needed.

## Support

If you encounter any issues or have suggestions, feel free to modify the code to suit your needs!

