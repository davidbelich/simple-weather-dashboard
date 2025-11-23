function getSimpleCondition(raw, timeOfDay) {

    if (timeOfDay === 'night') {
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

  function calculateWindDeg(degrees){
    direction_index = Math.floor((degrees + 11.25) / 22.5) % 16
    return DIRECTIONS[direction_index];
  }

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
        // MOVE THIS NEXT LINE
        document.documentElement.className = 'night';
        return "night";
      }

      function formatTimestamp(ts) {
        // Detect whether the input is in seconds (common for many APIs) or milliseconds.
        const ms = ts < 1e12 ? ts * 1000 : ts;   // 1e12 ≈  Sat Sep 09 2001 01:46:40 GMT+0000 (ms)
      
        const date = new Date(ms);
      
        // Get hour in 12‑hour clock and minutes.
        let hours   = date.getHours();    // 0‑23
        const minutes = date.getMinutes();
      
        const ampm = hours >= 12 ? 'pm' : 'am';
        hours = hours % 12;
        hours = hours ? hours : 12;             // the hour “0” should be “12”
      
        // Pad minutes with a leading zero if needed.
        const minuteStr = minutes.toString().padStart(2, '0');
      
        return `${hours}:${minuteStr}${ampm}`;
      }

//       document.addEventListener('click', function (event) {
//   // Check whether the click originated on an element with class "details"
//   if (event.target.closest('.details')) {
//     event.target.closest('.details').classList.toggle('minimized');
//     // Grab every .details element on the page
//    // const allDetails = document.querySelectorAll('.details');

//     // Toggle the hidden class on each of them
//    // allDetails.forEach(el => el.classList.toggle('hidden'));
//   }
// });