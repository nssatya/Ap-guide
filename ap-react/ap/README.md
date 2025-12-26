# Andhra Pradesh Districts Map

Interactive map + sidebar for districts. Click a district on the map or select from the sidebar to view top places.

## Features

- Searchable sidebar listing all districts
- Clickable overlay regions on the map
- Keyboard and screen-reader friendly (Enter/Space, ARIA labels)
- Debug toggle to visualize overlay hit areas and names
- Synchronized highlighting between map and sidebar

## Run Locally

Use your preferred static server to serve the folder.

### Option 1: VS Code Five Server / Live Server

1. Open the folder `d:\ap` in VS Code
2. Start Five Server (or Live Server)
3. Navigate to `/index.html`

### Option 2: Python simple server

```powershell
# Windows PowerShell
cd d:\ap
python -m http.server 8000
# Open http://localhost:8000/index.html
```

### Option 3: Node http-server (if installed)

```powershell
cd d:\ap
http-server -p 8000
# Open http://localhost:8000/index.html
```

## Troubleshooting

- Turn on "Show overlay areas" to confirm clickable regions align your map.
- If a district shows "Not Found", the overlay key may not match `districtData`.
- Adjust overlay positions in CSS classes like `.srikakulam`, `.vizianagaram`, etc.
