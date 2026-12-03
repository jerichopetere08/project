# GE Lab 2 – GeoJSON Spatial Construction

**Prepared for GitHub Pages deployment**

This project is based on the HTML, CSS, and JavaScript in `ACTIVITY 1-PETERE.pdf`.

## Files
- `index.html` – website entry point
- `style.css` – page and information-panel styling
- `script.js` – Leaflet map, GeoJSON point/line/polygon, popups, coordinate capture, and road-length calculation

## Deploy using GitHub Pages
1. Sign in to GitHub and create a repository, for example `ge-lab-2`.
2. Set the repository to **Public** if you want anyone to access the published site.
3. Choose **Add file → Upload files**.
4. Upload `index.html`, `style.css`, `script.js`, and `README.md` from this folder (upload the files themselves, not an extra enclosing folder).
5. Commit the files to the `main` branch.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, select **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait for GitHub Pages to finish publishing. Open the URL shown in the Pages settings. It usually follows `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Run locally
Open `index.html` in a browser. An internet connection is needed to load Leaflet and OpenStreetMap tiles.

## Notes
- GeoJSON coordinates are stored in `[longitude, latitude]` order.
- The road length is calculated from the supplied coordinate sequence using a spherical haversine distance approximation. It is an estimate, not a surveyed ground distance.
- The polygon owner and zoning values remain as supplied: `Not specified` and `Not verified`.
- Leaflet and OpenStreetMap tiles are external dependencies, so the map needs an internet connection.
- GitHub Pages is static hosting; it does not run a backend server.
