/* weather.js ----------------------------------------------------------- */
/* Replace these values with your own location (lat/lon) and API key.   */
const LAT = REMOVED_LAT;          // Example: New York City latitude
const LON = REMOVED_LON;         // Example: New York City longitude
REMOVED_API_KEY;

/* Build the request URL – we ask for current + 5‑day daily data.      */
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`;
/* --------------------------------------------------------------
   weather.js – fetches OpenWeather data and paints a gradient
   --- */   
    const CONDITION_MAP = {
  // Sunny / clear
  Clear:        "sunny",

  // Clouds
  Clouds:       "partly_cloudy",   // generic “cloudy” fallback below
  // If you want a stricter split you could add:
  // "Few clouds": "partly_cloudy",
  // "Scattered clouds": "cloudy",
  // "Broken clouds": "cloudy",
  // "Overcast clouds": "cloudy",

  // Fog / mist / haze / smoke / dust / sand / ash
  Fog:          "fog",
  Mist:         "fog",
  Haze:         "fog",
  Smoke:        "fog",
  Dust:         "fog",
  Sand:         "fog",
  Ash:          "fog",

  // Rain / drizzle
  Rain:         "rainy",
  Drizzle:      "rainy",

  // Snow / sleet (OpenWeather groups them under Snow, but you can
  // differentiate by checking the “description” if you wish)
  Snow:         "snow",
  // If you ever get “Sleet” as a description you could map it:
  // "Sleet": "sleet",

  // Thunderstorm – treat as windy (lots of gusts)
  Thunderstorm: "wind",

  // General wind / squall
  Squall:       "wind",
  Tornado:      "wind"
};

/* -------------------------------------------------------------
   2️⃣  Helper – returns the simplified label for a given raw
       condition string. Falls back to a sensible default.
   ------------------------------------------------------------- */
function getSimpleCondition(raw) {

    if (getTimeOfDay() == 'night'){
        return 'moon';
    }
    // Direct lookup
    if (CONDITION_MAP[raw]) return CONDITION_MAP[raw];
  
    // Fallback heuristics (just in case OpenWeather adds a new term)
    const lower = raw.toLowerCase();
    if (lower.includes("cloud")) return "cloudy";
    if (lower.includes("rain")) return "rainy";
    if (lower.includes("snow")) return "snow";
    if (lower.includes("fog") || lower.includes("mist") ||
        lower.includes("haze") || lower.includes("smoke")) return "fog";
    if (lower.includes("wind") || lower.includes("squall") ||
        lower.includes("tornado")) return "wind";
  
    // Default – treat anything unknown as “cloudy”
    return "cloudy";
  }
  /**----------------------------------------------------------- */

/* ==== HELPERS ======================================================= */
function formatDate(ts) {
  const d = new Date(ts * 1000);
  return d.toLocaleDateString(undefined,
    { weekday: "short", month: "short", day: "numeric" });
}

/* ---------- Gradient logic ---------------------------------------- */
function getTimeOfDay(current, sunrise, sunset) {
  const now = current * 1000;
  const sr = sunrise * 1000;
  const ss = sunset * 1000;
  const TWILIGHT = 30 * 60 * 1000; // 30 min in ms

  if (now >= sr && now <= ss) {
    // Daytime, but check for twilight edges
    if (now - sr < TWILIGHT || ss - now < TWILIGHT) return "twilight";
    return "day";
  }
  return "night";
}

/* Map main weather condition → base colours (start, end) */
const CONDITION_GRADIENTS_DAY = {
  Clear:       ["#ffeb7f", "#ffd200"],   // sunny yellow
  Clouds:      ["#cfd9df", "#e2ebf0"],   // light gray‑blue
  Mist:        ["#d7d2cc", "#c0b7a8"],
  Haze:        ["#cbb69d", "#a68b73"],
  Fog:         ["#d7d2cc", "#bfc9d2"],
  Snow:        ["#d7d2cc", "#bfc9d2"],
  Rain:        ["#90caf9", "#42a5f5"],   // blue
  Drizzle:     ["#aedff7", "#64b5f6"],
  Thunderstorm:["#ffa726", "#fb8c00"]    // orange‑red
};
const CONDITION_GRADIENTS_TWILIGHT = {
    Clear:       ["#ffeb7f", "#ffd200"],   // sunny yellow
    Clouds:      ["#cfd9df", "#e2ebf0"],   // light gray‑blue
    Mist:        ["#d7d2cc", "#c0b7a8"],
    Smoke:       ["#a8a8a8", "#777777"],
    Haze:        ["#cbb69d", "#a68b73"],
    Dust:        ["#c2b280", "#8b7355"],
    Fog:         ["#d7d2cc", "#bfc9d2"],
    Sand:        ["#c2b280", "#8b7355"],
    Ash:         ["#999999", "#666666"],
    Squall:      ["#89CFF0", "#4682B4"],
    Tornado:     ["#555555", "#111111"],
    Rain:        ["#90caf9", "#42a5f5"],   // blue
    Drizzle:     ["#aedff7", "#64b5f6"],
    Thunderstorm:["#ffa726", "#fb8c00"]    // orange‑red
  };
  const CONDITION_GRADIENTS_NIGHT = {
    Clear:       ["#ffeb7f", "#ffd200"],   // sunny yellow
    Clouds:      ["#cfd9df", "#e2ebf0"],   // light gray‑blue
    Mist:        ["#d7d2cc", "#c0b7a8"],
    Smoke:       ["#a8a8a8", "#777777"],
    Haze:        ["#cbb69d", "#a68b73"],
    Dust:        ["#c2b280", "#8b7355"],
    Fog:         ["#d7d2cc", "#bfc9d2"],
    Sand:        ["#c2b280", "#8b7355"],
    Ash:         ["#999999", "#666666"],
    Squall:      ["#89CFF0", "#4682B4"],
    Tornado:     ["#555555", "#111111"],
    Rain:        ["#90caf9", "#42a5f5"],   // blue
    Drizzle:     ["#aedff7", "#64b5f6"],
    Thunderstorm:["#ffa726", "#fb8c00"]    // orange‑red
  };
/* Choose a gradient based on condition + time of day */
function pickGradient(condition, timeOfDay) {
    // Choose the right colour table
    let table;
    if (timeOfDay === "twilight") {
      table = CONDITION_GRADIENTS_TWILIGHT;
    } else if (timeOfDay === "night") {
      table = CONDITION_GRADIENTS_NIGHT;
    } else {
      // default = day
      table = CONDITION_GRADIENTS_DAY;
    }
  
    // Grab the pair for the given condition, or fall back to a neutral grey
    const [start, end] = table[condition] || ["#bbbbbb", "#888888"];
  
    // Build the CSS gradient string
    return `linear-gradient(to bottom right, ${start}, ${end})`;
  }
/* Utility: darken/lighten a hex colour by percent (- = darker) */
function shadeColor(col, percent) {
  const num = parseInt(col.replace("#",""),16),
        amt = Math.round(2.55 * percent),
        R = (num >> 16) + amt,
        G = ((num >> 8) & 0x00FF) + amt,
        B = (num & 0x0000FF) + amt;
  return "#" + (
    0x1000000 +
    (R<255?R<0?0:R:255)*0x10000 +
    (G<255?G<0?0:G:255)*0x100 +
    (B<255?B<0?0:B:255)
  ).toString(16).slice(1);
}

/* Utility: blend two hex colours (ratio 0‑1) */
function blend(c1, c2, ratio) {
  const hex = (c) => c.replace("#","").match(/.{2}/g).map(x=>parseInt(x,16));
  const [r1,g1,b1] = hex(c1);
  const [r2,g2,b2] = hex(c2);
  const r = Math.round(r1*(1-ratio) + r2*ratio);
  const g = Math.round(g1*(1-ratio) + g2*ratio);
  const b = Math.round(b1*(1-ratio) + b2*ratio);
  return `#${((1 << 24) + (r<<16) + (g<<8) + b).toString(16).slice(1)}`;
}

/* Apply the computed gradient to the page */
function applyBackgroundGradient(condition, timeOfDay) {
  const gradient = pickGradient(condition, timeOfDay);
  document.body.style.background = gradient;
}

/* ==== MAIN FETCH ===================================================== */
fetch(url)
  .then(res => {
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  })
  .then(data => {
    const cur = data;//current;
    console.log(cur);
    const sunrise = data.sys.sunrise;
    const sunset  = data.sys.sunset;
    const condition = cur.weather[0].main;   // e.g. "Clear", "Rain"
    const timeOfDay = getTimeOfDay(cur.dt, sunrise, sunset);
    const rawCondition = cur.weather[0].main; // e.g. "Clear", "Rain", "Fog"
    const simpleCondition = getSimpleCondition(rawCondition);
    /* ---- 1️⃣ Set the background gradient -------------------------- */
    applyBackgroundGradient(condition, timeOfDay);

    /* ---- 2️⃣ Render current conditions --------------------------- */
    const curDiv = document.getElementById("current");
    curDiv.innerHTML = `
      <p class="image"><img src="./static/${simpleCondition}.png"></p>
       <p><span class="current-temp">${Math.floor(cur.main.temp)}°F</span><span class="feels-temp"> (feels like ${Math.floor(cur.main.feels_like)} °F)</span></p>
      <p class="details"><span class="block" >Humidity: ${cur.main.humidity}%</span><span class="block" > Wind: ${cur.wind.speed} mph</span>
      <span class"block">${cur.weather[0].description}</span>
      </p>
    `;
    // curDiv.innerHTML = `
    //   <h2>Now (${formatDate(cur.dt)}) – ${condition}</h2>
    //   <p><strong>${cur.weather[0].description}</strong></p>
    //   <p>Temp: ${cur.main.temp} °F (feels like ${cur.main.feels_like} °F)</p>
    //   <p>Humidity: ${cur.main.humidity}% • Wind: ${cur.wind.speed} mph</p>
    // `;
    /* ---- 3️⃣ Render 5‑day forecast ------------------------------- */
    // const forecastDiv = document.getElementById("forecast");
    // const days = data.daily.slice(1, 6); // next 5 days
    // forecastDiv.innerHTML = "<h2>5‑Day Forecast</h2>";
    // days.forEach(day => {
    //   const dayEl = document.createElement("div");
    //   dayEl.className = "day";
    //   dayEl.innerHTML = `
    //     <strong>${formatDate(day.dt)}</strong> –
    //     ${day.weather[0].main} (${day.weather[0].description}),
    //     High ${day.temp.max} °C / Low ${day.temp.min} °C,
    //     Precip ${Math.round(day.pop*100)}%
    //   `;
    //   forecastDiv.appendChild(dayEl);
    // });
  })
  .catch(err => {
    console.error(err);
    document.body.insertAdjacentHTML(
      "beforeend",
      `<p style="color:red;">Failed to load weather data: ${err.message}</p>`
    );
  });