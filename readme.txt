Solitude Trails - Modern Western Website
========================================

Thank you for using this modernized version of the Solitude Trails website! 🤠

This package includes:
----------------------
- index.html       → Main homepage
- index2.html      → RedM server status page (auto-refreshing)
- bio.html         → Character biographies page
- style.css        → Unified site styling
- script.js        → Image rotation script

---

Upload Instructions
-------------------

1. Log into your hosting control panel (for https://friendly-cow.static.domains/).
2. Navigate to your site's **root directory** (often named `/public`, `/site`, or `/public_html`).
3. Delete or back up your old versions of:
   - index.html
   - index2.html
   - bio.html
   - style.css
   - script.js

4. Upload the new files from this ZIP to that same root directory.

5. Upload all your supporting image files (if not already there):
   - profile.jpg
   - profile2.jpg
   - Gallery1.png
   - Gallery2.png
   - Gallery3.png
   - raw.png
   - wildwest-background.jpg
   - wood-banner.jpg (optional background)

6. Make sure files are readable by the web server:
   - Files → permission 644
   - Folders → permission 755

7. Once uploaded, visit your site:
   https://friendly-cow.static.domains/

   You should see:
   - The modernized Western layout with clean fonts
   - Working navigation links (Home, Server Status, Biography)
   - Rotating profile images
   - Click-to-play background music
   - A centered RedM server status card

---

Optional Customization
----------------------
- To change the server IP for the status card, edit index2.html and modify:
  const SERVER_ID = "69.41.183.109:40120";

- To update Discord invite, edit index.html and replace the Discord URL.

- To add more rotating images, open script.js and expand the 'rotations' object.

---

Troubleshooting
---------------
If your site shows a 403 or 404 error:
- Ensure files are uploaded in the correct directory (not inside a subfolder).
- Ensure permissions allow public access.
- If hosting uses caching, clear it and reload.

---

Credits
-------
Design: Solitude Trails - Modern Western Refresh (2025)
Created with ❤️ by GPT-5
