# Frida Tickets Checker Chrome Extension

A Chrome browser extension that automatically displays remaining ticket count on Frida Cinema purchase pages.

## Features

- 🎫 Automatically detect showtime ID from purchase pages
- 📊 Display remaining ticket count in real-time
- 🎨 Beautiful UI interface
- 🔄 Auto-refresh data
- 🛡️ Secure cross-origin request handling

## Installation

### Developer Mode Installation

1. Download or clone this project to your local machine
2. Open Chrome browser and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked"
5. Select the folder containing this project
6. Extension installation complete!

## Usage

1. After installing the extension, visit a Frida Cinema purchase page
   - Example: `https://thefridacinema.org/purchase/760363/`
2. Once the page loads, remaining ticket count will be displayed automatically
3. The remaining tickets info will appear as a yellow card at the top of the page

## File Structure

```
frida_inventory/
├── manifest.json      # Extension configuration file
├── content.js         # Content script (injected into pages)
├── background.js      # Background script (handles API requests)
└── README.md         # Documentation
```

## Technical Implementation

### Architecture Design

- **Content Script (content.js)**: Runs in the webpage context, responsible for:
  - Extracting showtime ID from the page
  - Sending messages to background script
  - Displaying remaining tickets info on the page

- **Background Script (background.js)**: Runs in the extension's secure context, responsible for:
  - Receiving messages from content script
  - Making cross-origin requests to Frida Cinema API
  - Calculating remaining tickets and returning results

### API Interface

The extension uses Frida Cinema's WordPress API:
```
GET https://thefridacinema.org/wp-json/nj/v1/showtime/{showtimeId}
```

Response data format:
```json
{
  "_initial_qty": "195",
  "_sold_qty": "56", 
  "_reserved_qty": "0"
}
```

### Permissions

- `scripting`: Allows injecting scripts into pages
- `host_permissions`: Allows access to `https://thefridacinema.org/` domain

## Troubleshooting

### Common Issues

1. **Remaining tickets info not displaying**
   - Check if the page URL contains a showtime ID
   - Open developer tools to check console error messages
   - Confirm the extension is properly installed and enabled

2. **Network request failures**
   - Check network connection
   - Verify the target website is accessible
   - Check background script console logs

3. **Extension won't load**
   - Confirm you're using Chrome browser
   - Check if manifest.json file format is correct
   - Reload the extension

### Debugging

1. Open Chrome Developer Tools (F12)
2. Check the Console tab for log messages
3. Click "Inspect views" in the extensions page to view background script logs

## Development

### Local Development

1. After modifying code, click "Reload" in the extensions page
2. Refresh the target webpage to test changes
3. Use developer tools to debug content script

### Publishing Updates

1. Update version number in `manifest.json`
2. Repackage extension files
3. Publish updates to Chrome Web Store

## License

MIT License

## Contributing

Welcome to submit Issues and Pull Requests to improve this extension! 