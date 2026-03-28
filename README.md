# Arlo Video Downloader Bookmarklet

A JavaScript bookmarklet that streamlines downloading video clips from the Arlo web admin panel. With a single click, it extracts the video timestamp, generates a properly formatted filename, and downloads the video directly to your computer - much more convenient than navigating through the Arlo Web UI.

## Features

- Automatically detects autoplay videos on Arlo web pages
- Extracts date and time information from the clip details
- Generates organized filenames based on the video timestamp
- Handles 12-hour to 24-hour time conversion
- Downloads videos with a single click

## Filename Format

Videos are saved with the following filename pattern:

```
DD-MM-YYYY HH-MM.mp4
```

### Examples:
- `28-03-2026 14-35.mp4` (March 28, 2026 at 2:35 PM)
- `15-01-2026 09-20.mp4` (January 15, 2026 at 9:20 AM)
- `07-12-2025 23-45.mp4` (December 7, 2025 at 11:45 PM)

## Installation

### For Google Chrome:

1. **Show the bookmarks bar** (if not already visible):
   - Press `Ctrl + Shift + B` or go to `Menu` → `Bookmarks` → `Show bookmarks bar`

2. **Create the bookmarklet**:
   - Right-click on the bookmarks bar and select `Add page...`
   - In the `Name` field, enter: `Download Arlo Video`
   - In the `URL` field, paste the entire contents of `arlo_download.minified.js`
   - Click `Save`

### For Microsoft Edge:

1. **Show the favorites bar** (if not already visible):
   - Press `Ctrl + Shift + B` or go to `Menu (...)` → `Favorites` → `Show favorites bar`

2. **Create the bookmarklet**:
   - Right-click on the favorites bar and select `Add favorite`
   - In the `Name` field, enter: `Download Arlo Video`
   - In the `URL` field, paste the entire contents of `arlo_download.minified.js`
   - Make sure `Folder` is set to `Favorites bar`
   - Click `Save`

### Alternative Method (Both Browsers):

1. Create any bookmark (e.g., bookmark the current page)
2. Right-click the bookmark and select `Edit`
3. Change the name to `Download Arlo Video`
4. Replace the URL with the entire contents of `arlo_download.minified.js`
5. Save the changes

## Usage

1. Navigate to a video clip in the Arlo web admin panel
2. Click the bookmarklet in your bookmarks bar
3. The video will automatically download with a timestamp-based filename

## Files

- `arlo_download.js` - Readable, commented source code
- `arlo_download.minified.js` - Minified bookmarklet code for browser bookmark
