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

      document.addEventListener('click', function (event) {
  // Check whether the click originated on an element with class "details"
  if (event.target.closest('.details')) {
    // Grab every .details element on the page
    const allDetails = document.querySelectorAll('.details');

    // Toggle the hidden class on each of them
    allDetails.forEach(el => el.classList.toggle('hidden'));
  }
});