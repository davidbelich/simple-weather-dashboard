
    /* ==== MAIN FETCH ===================================================== */
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`API error ${res.status}`);
        return res.json();
      })
      .then(data => {
        const cur = data.current;
        console.log(data);
        const sunrise = cur.sunrise;
        const sunset = cur.sunset;
        const condition = cur.weather[0].main;   // e.g. "Clear", "Rain"
        const timeOfDay = getTimeOfDay(cur.dt, sunrise, sunset);
        const simpleCondition = getSimpleCondition(condition, timeOfDay);
        const iconCode = cur.weather[0].icon;   // e.g. "01n"
        document.body.classList.add(condition.toLowerCase());
        document.body.classList.add(timeOfDay);

        // Build the URL – the “4x” suffix gives a 4x‑resolution PNG (good for retina screens)
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
        /* ---- 1️⃣ Set the background gradient -------------------------- */
        //BackgroundGradient(condition, timeOfDay);
        const daily = data.daily[0];
        /* ---- 2️⃣ Render current conditions --------------------------- */
        const curDiv = document.getElementById("current");
        document.getElementById('current-conditions').src=iconUrl;
        document.getElementById('current-temp').innerHTML = `${Math.floor(cur.temp)}°F`;
        document.getElementById('feels-temp').innerHTML = `(${cur.weather[0].main}, feels like ${Math.floor(cur.feels_like)}°F)`;
        document.getElementById('today').innerHTML = `${Math.floor(daily.temp.min)}°F - ${Math.floor(daily.temp.max)}°F`;
        document.getElementById('humidity').innerHTML = `${cur.humidity}%`;
        document.getElementById('wind').innerHTML = `${Math.floor(cur.wind_speed)}mph ${calculateWindDeg(cur.wind_deg)}`;
        document.getElementById('uvi').innerHTML = `${cur.uvi}`;
        document.getElementById('sunrise').innerHTML = `${formatTimestamp(cur.sunrise)}`;
        document.getElementById('sunset').innerHTML = `${formatTimestamp(cur.sunset)}`;

        if (cur.uvi == 0){
          document.getElementById('uvi-wrapper').classList.add('hidden');
        }
        document.getElementById('tomorrow').innerHTML = `${data.daily[1].summary}, ${Math.floor(data.daily[1].temp.min)}°F-${Math.floor(data.daily[1].temp.max)}°F`;

        document.getElementById('raw').innerHTML = JSON.stringify(data, null, 2);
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
