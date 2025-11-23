/* weather.js ----------------------------------------------------------- */

    const LOCAL = window.location.protocol == 'file:';

    /* Replace these values with your own location (lat/lon) and API key.   */
    const LAT = REMOVED_LAT;          // Example: New York City latitude
    const LON = REMOVED_LON;         // Example: New York City longitude
    
    if (LOCAL) {
      
    }
    REMOVED_API_KEY;

    /* Build the request URL – we ask for current + 5‑day daily data. weather/onecall      */
    const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`;
    /* --------------------------------------------------------------
       weather.js – fetches OpenWeather data and paints a gradient
       --- */
    const CONDITION_MAP = {
      // Sunny / clear
      Clear: "sunny",

      // Clouds
      Clouds: "partly_cloudy",   // generic “cloudy” fallback below
      // If you want a stricter split you could add:
      // "Few clouds": "partly_cloudy",
      // "Scattered clouds": "cloudy",
      // "Broken clouds": "cloudy",
      // "Overcast clouds": "cloudy",

      // Fog / mist / haze / smoke / dust / sand / ash
      Fog: "fog",
      Mist: "fog",
      Haze: "fog",
      Smoke: "fog",
      Dust: "fog",
      Sand: "fog",
      Ash: "fog",

      // Rain / drizzle
      Rain: "rainy",
      Drizzle: "rainy",

      // Snow / sleet (OpenWeather groups them under Snow, but you can
      // differentiate by checking the “description” if you wish)
      Snow: "snow",
      // If you ever get “Sleet” as a description you could map it:
      // "Sleet": "sleet",

      // Thunderstorm – treat as windy (lots of gusts)
      Thunderstorm: "wind",

      // General wind / squall
      Squall: "wind",
      Tornado: "wind"
    };


    /* Map main weather condition → base colours (start, end) */
    // const CONDITION_GRADIENTS_DAY = {
    //     Clear: ["#ffeb7f", "#ffd200"],   // sunny yellow
    //     Clouds: ["#cfd9df", "#e2ebf0"],   // light gray‑blue
    //     Mist: ["#d7d2cc", "#c0b7a8"],
    //     Haze: ["#cbb69d", "#a68b73"],
    //     Fog: ["#d7d2cc", "#bfc9d2"],
    //     Snow: ["#d7d2cc", "#bfc9d2"],
    //     Rain: ["#90caf9", "#42a5f5"],   // blue
    //     Drizzle: ["#aedff7", "#64b5f6"],
    //     Thunderstorm: ["#ffa726", "#fb8c00"]    // orange‑red
    //   };
    //   const CONDITION_GRADIENTS_TWILIGHT = {
    //     Clear: ["#ffeb7f", "#ffd200"],   // sunny yellow
    //     Clouds: ["#cfd9df", "#e2ebf0"],   // light gray‑blue
    //     Mist: ["#d7d2cc", "#c0b7a8"],
    //     Smoke: ["#a8a8a8", "#777777"],
    //     Haze: ["#cbb69d", "#a68b73"],
    //     Dust: ["#c2b280", "#8b7355"],
    //     Fog: ["#d7d2cc", "#bfc9d2"],
    //     Sand: ["#c2b280", "#8b7355"],
    //     Ash: ["#999999", "#666666"],
    //     Squall: ["#89CFF0", "#4682B4"],
    //     Tornado: ["#555555", "#111111"],
    //     Rain: ["#90caf9", "#42a5f5"],   // blue
    //     Drizzle: ["#aedff7", "#64b5f6"],
    //     Thunderstorm: ["#ffa726", "#fb8c00"]    // orange‑red
    //   };
    //   const CONDITION_GRADIENTS_NIGHT = {
    //     Clear: ["#555555", "#111111"],   // sunny yellow
    //     Clouds: ["#cfd9df", "#e2ebf0"],   // light gray‑blue
    //     Mist: ["#d7d2cc", "#c0b7a8"],
    //     Smoke: ["#a8a8a8", "#777777"],
    //     Haze: ["#cbb69d", "#a68b73"],
    //     Dust: ["#c2b280", "#8b7355"],
    //     Fog: ["#d7d2cc", "#bfc9d2"],
    //     Sand: ["#c2b280", "#8b7355"],
    //     Ash: ["#999999", "#666666"],
    //     Squall: ["#89CFF0", "#4682B4"],
    //     Tornado: ["#555555", "#111111"],
    //     Rain: ["#90caf9", "#42a5f5"],   // blue
    //     Drizzle: ["#aedff7", "#64b5f6"],
    //     Thunderstorm: ["#ffa726", "#fb8c00"]    // orange‑red
    //   };


const DIRECTIONS = ["N","NNE","NE","ENE","E","ESE","SE","SSE",

              "S","SSW","SW","WSW","W","WNW","NW","NNW"]