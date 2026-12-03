# Perimeter Roofing: Roofs We've Done Near You

Customer-facing map, embedded on the Carrd page (`allow="geolocation"` on the iframe) and also usable on its own.
Live: https://biggerduckman.github.io/job-map/

- `index.html`: the whole app (Leaflet + OpenStreetMap standard tiles, zoom up to 19).
- `data/pins.json`: the ONLY data. Per pin: `lat`, `lng`, `city`, `year`. Nothing else is ever published here.
- `sw.js`: network-first service worker. `robots.txt` + `noindex`: keep it out of search.
- Do not add names, streets, job numbers, companies, carriers or notes to this repo.

## How pins get here
`data/pins.json` is generated from the private-ish `data/jobs.csv` in the **rep-installs** repo by
`scripts/make_public_pins.py` (drops held-back jobs, lien jobs and jobs with no completed date, keeps four fields).
- Automatic: rep-installs Action step "Publish sanitized pins" (needs the `JOBMAP_DEPLOY_TOKEN` secret there).
- Manual: `scripts/publish_pins_to_jobmap.sh` in rep-installs.
