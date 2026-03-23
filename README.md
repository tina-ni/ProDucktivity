# ProDucktivity Extension

## What This Project Does
- ProDucktivity is a Chrome Extension that displays a duck character on web pages.
- The duck changes mood/state based on how much the user stays productive

## Main Features
- Popup UI with status text and a toggle button.
- Page injection of a fixed-position duck image.
- Live synchronization between popup actions and page behavior via storage updates.
- Persistence of user preference (`duckVisible`) using `chrome.storage.local`.

## End-to-End Flow
- User opens the extension popup.
- Popup reads `duckVisible` from storage and updates the button/status text.
- User clicks the toggle button.
- Popup flips the value and saves it to storage.
- Content script listens for storage changes and either adds or removes the duck image.
- On page DOM changes, the content script re-ensures the duck appears when visibility is enabled.

## File-by-File Overview
- `manifest.json`
  - Declares extension metadata, popup entry, content script injection, storage permission, and web-accessible image resources.

- `popup/duck.html`
  - Defines the popup markup (title, duck image preview, status paragraph, and toggle button).
  - Loads `popup/popup.js`.

- `popup/style.css`
  - Styles the popup UI.
  - Centers the duck preview and status text.
  - Keeps the status message on one line.
  - Keeps the toggle button compact and slightly wider than the duck preview.

- `popup/popup.js`
  - Controls popup interactions.
  - Reads and writes `duckVisible` in `chrome.storage.local`.
  - Updates popup UI text based on visibility state.

- `scripts/content.js`
  - Runs on matched web pages.
  - Creates/removes the duck overlay element.
  - Applies duck positioning and style.
  - Reacts to `chrome.storage.onChanged` so toggle changes are applied immediately.
  - Uses a `MutationObserver` to restore the duck when page DOM changes.

- `background.js`
  - Currently empty placeholder for future background/service-worker logic.

- `images/`
  - Contains duck image assets used by the popup and content script.
  - Current files include `duck.png`, `duck_0.png`, `duck_30.png`, `duck_50.png`, and `duck_100.png`.

- `.github/copilot-instructions.md`
  - Workspace instructions for Copilot behavior in this project.

- `.gitignore`
  - Git ignore rules for local or generated files.

## Current Behavior Notes
- `duckVisible` defaults to `true` when no saved value exists.
- The popup button text changes between `Hide Duck` and `Show Duck`.
- The popup duck preview and status text are centered.
- The popup status message is rendered on one line.
- The popup toggle button is intentionally compact and only slightly wider than the duck preview.
- The duck is positioned in the bottom-right corner of the page and does not intercept clicks.
- Duck injection waits safely for a valid DOM target on pages where `document.body` is not immediately available.
