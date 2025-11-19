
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
        const num = parseInt(col.replace("#", ""), 16),
          amt = Math.round(2.55 * percent),
          R = (num >> 16) + amt,
          G = ((num >> 8) & 0x00FF) + amt,
          B = (num & 0x0000FF) + amt;
        return "#" + (
          0x1000000 +
          (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 +
          (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 +
          (B < 255 ? B < 0 ? 0 : B : 255)
        ).toString(16).slice(1);
      }
  
      /* Utility: blend two hex colours (ratio 0‑1) */
      function blend(c1, c2, ratio) {
        const hex = (c) => c.replace("#", "").match(/.{2}/g).map(x => parseInt(x, 16));
        const [r1, g1, b1] = hex(c1);
        const [r2, g2, b2] = hex(c2);
        const r = Math.round(r1 * (1 - ratio) + r2 * ratio);
        const g = Math.round(g1 * (1 - ratio) + g2 * ratio);
        const b = Math.round(b1 * (1 - ratio) + b2 * ratio);
        return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
      }
  