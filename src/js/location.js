/* --------------------------------------------------------------
   location-widget.js
   Self‑contained widget that shows a location pin SVG.
   On click it obtains the user’s latitude/longitude via the
   Geolocation API and saves them to localStorage under the keys
   "userLat" and "userLon".
   -------------------------------------------------------------- */

(function () {
    // ----- 1️⃣ Create a container for the widget -----
    const container = document.createElement('div');
    // Give it a predictable ID so you can style it later if you wish
    container.id = 'lumo-location-widget';
    // Position it in the lower‑right corner (feel free to change)
    Object.assign(container.style, {
        position: 'fixed',
        top: '10px',
        right: '53px',
       width: '40px',
        height: '40px',
        cursor: 'pointer',
        zIndex: 9999,               // stay on top of most content
        backgroundColor: 'transparent'
    });

    // ----- 2️⃣ Insert a small location‑pin SVG -----
    // The SVG is inline so there are no external assets.
    container.innerHTML = `
        <svg viewBox="0 0 24 24" fill="#fff" xmlns="http://ww.w3.org/2000/svg">
            <g transform="translate(0,0) scale(1.6)">
        <path d="m3 1c-1.108 0-2 0.892-2 2v10c0 1.108 0.892 2 2 2h10c1.108 0 2-0.892 2-2v-10c0-1.108-0.892-2-2-2zm0 1h10c0.554 0 1 0.446 1 1v10c0 0.554-0.446 1-1 1h-10c-0.554 0-1-0.446-1-1v-10c0-0.554 0.446-1 1-1z" fill="#2e3440" stroke-linecap="round" stroke-width="0.1px"/>
</g>
    <g transform="translate(4,4) scale(0.75)">

            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
       </g>
            </svg>
    `;

    // ----- 3️⃣ Append the widget to the document body -----
    document.body.appendChild(container);

    // ----- 4️⃣ Helper: store coordinates in localStorage -----
    function storeLocation(lat, lon) {
        try {
            localStorage.setItem('LAT', lat);
            localStorage.setItem('LON', lon);
            console.info('📍 Location saved to localStorage:', { lat, lon });
        } catch (e) {
            console.error('Failed to write to localStorage:', e);
        }
    }

    // ----- 5️⃣ Click handler: request geolocation -----
    container.addEventListener('click', function () {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser.');
            return;
        }

        // Show a quick visual cue that we’re working
        container.style.opacity = '0.6';

        navigator.geolocation.getCurrentPosition(
            // Success callback
            function (position) {
                const { latitude, longitude } = position.coords;
                storeLocation(latitude, longitude);
                // Reset visual cue
                container.style.opacity = '';
                // Optional: give the user feedback
                alert(`Your location:\nLatitude: ${latitude}\nLongitude: ${longitude}`);
            },
            // Error callback
            function (error) {
                container.style.opacity = '';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert('Permission denied. Unable to retrieve location.');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        alert('Location information is unavailable.');
                        break;
                    case error.TIMEOUT:
                        alert('The request timed out. Try again.');
                        break;
                    default:
                        alert('An unknown error occurred while fetching location.');
                }
                console.warn('Geolocation error:', error);
            },
            // Options (optional)
            {
                enableHighAccuracy: true,
                timeout: 10000,          // 10 seconds
                maximumAge: 0
            }
        );
    });
})();

function getLat(){
    return localStorage.getItem('LAT')??'';
}

function getLon(){
    return localStorage.getItem('LON')??'';
}