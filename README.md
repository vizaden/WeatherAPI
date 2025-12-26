# Weather App

Simple client-side weather app that uses the OpenWeatherMap API to show current weather and a 5-day forecast.

Key facts
- Default city on load: Bugallon
- Files:
  - `index.html` — UI
  - `script.js` — main logic (API calls, default city, theme)
  - `style.css` — styling

How it works
- `script.js` calls OpenWeatherMap's `weather` and `forecast` endpoints using the `API_KEY` constant.
- On load the app calls `getWeather(DEFAULT_CITY)` where `DEFAULT_CITY` is set to `Bugallon`.

Quick start (open locally)
- Option A: Open the file directly
  - Double-click `index.html` in File Explorer to open in your browser.
- Option B: Serve with a simple HTTP server (recommended to avoid some CORS issues)
  - From the project root (`d:\weatherAPI`) run:

```powershell
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Change the default city
- Open `script.js` and edit the `DEFAULT_CITY` constant near the top. Example:

```javascript
const DEFAULT_CITY = "Bugallon";
```

Change the API key
- `script.js` contains the `API_KEY` constant. Replace the current value with your own OpenWeatherMap API key.
- Do not commit your private API keys to public repositories.

Troubleshooting
- If nothing loads, open your browser DevTools Console to see fetch/network errors.
- Common issues:
  - Invalid or missing API key: the API will return an error; check the console.
  - Network/CORS: serving files over HTTP (Option B above) typically avoids CORS-related issues when testing locally.

Notes
- This is a minimal demo. If you'd like, I can add:
  - Basic error handling and user-friendly messages when requests fail.
  - Persisting the last-selected city in localStorage so it remains the default between visits.
  - Unit tests or a small test harness.

License
- Feel free to use or adapt this code.
