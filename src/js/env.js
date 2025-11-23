const API_KEY_FALLBACK = "c7720d394a7f1830f44e5e44e17cc14e"; // these remain in local storage, until building prod assets
const API_HOST_FALLBACK = '';

function getApiKey(){
    return localStorage.getItem('API_KEY')??API_KEY_FALLBACK;
}

function getApiHost(){
    return localStorage.getItem('API_HOST')??API_HOST_FALLBACK;
}

function setApiHost(host){
    localStorage.setItem('API_HOST', host);
}

function setApiKey(key){
    localStorage.setItem('API_KEY', key);
}


(() => {
  /* ---------- 1. STYLE ---------- */
  const style = document.createElement('style');
  style.textContent = `
    /* Fixed circular button */
    #lumo-settings-btn {
      position: fixed;
      top: 24px;
      right: 24px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: #0066ff;
      color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,.15);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      transition: background .2s;
    }
    #lumo-settings-btn:hover { background:#0052cc; }

    /* Simple gear SVG (inline) */
    #lumo-settings-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    /* Modal overlay */
    #lumo-settings-modal {
      position: fixed;
      bottom: 96px;               /* appears just above the button */
      right: 24px;
      width: 260px;
      padding: 16px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 8px 20px rgba(0,0,0,.2);
      font-family: Arial, sans-serif;
      font-size: 14px;
      line-height: 1.4;
      z-index: 9999;
      display: none;              /* hidden until button click */
    }
    #lumo-settings-modal h4 {
      margin: 0 0 8px 0;
      font-size: 16px;
      color: #333;
    }
    #lumo-settings-modal label {
      display: block;
      margin-top: 8px;
      color: #555;
    }
    #lumo-settings-modal input {
      width: 100%;
      padding: 6px 8px;
      margin-top: 4px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 13px;
    }
    #lumo-settings-save {
      margin-top: 12px;
      width: 100%;
      padding: 8px;
      background: #0066ff;
      color: #fff;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
    }
    #lumo-settings-save:hover { background:#0052cc; }
  `;
  document.head.appendChild(style);

  /* ---------- 2. BUTTON ---------- */
  const btn = document.createElement('button');
  btn.id = 'lumo-settings-btn';
  btn.innerHTML = `
    <svg viewBox="0 0 24 24">
      <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm7.43-2.5c0-.33.04-.66.04-1s-.04-.67-.04-1l2.54-1.98a.5.5 0 0 0 .12-.65l-2.4-4.15a.5.5 0 0 0-.61-.22l-2.99 1.2a7.03 7.03 0 0 0-1.73-1l-.45-3.18a.5.5 0 0 0-.5-.42h-4.8a.5.5 0 0 0-.5.42l-.45 3.18c-.63.25-1.22.58-1.73 1l-2.99-1.2a.5.5 0 0 0-.61.22l-2.4 4.15a.5.5 0 0 0 .12.65L4.57 11c0 .34.04.67.04 1s-.04.66-.04 1l-2.54 1.98a.5.5 0 0 0-.12.65l2.4 4.15c.14.24.44.33.68.22l2.99-1.2c.51.42 1.1.75 1.73 1l.45 3.18c.05.28.28.48.5.48h4.8c.28 0 .5-.2.55-.48l.45-3.18c.63-.25 1.22-.58 1.73-1l2.99 1.2c.24.1.54.02.68-.22l2.4-4.15a.5.5 0 0 0-.12-.65L19.43 13z"/>
    </svg>`;
  document.body.appendChild(btn);

  /* ---------- 3. MODAL ---------- */
  const modal = document.createElement('div');
  modal.id = 'lumo-settings-modal';
  modal.innerHTML = `
    <h4>API Settings</h4>
    <label for="lumo-api-host">API Host</label>
    <input id="lumo-api-host" type="text" placeholder="https://api.example.com">
    <label for="lumo-api-key">API Key</label>
    <input id="lumo-api-key" type="text" placeholder="Your secret key">
    <button id="lumo-settings-save">Save & Reload</button>
  `;
  document.body.appendChild(modal);

  /* ---------- 4. HELPERS ---------- */
//   const STORAGE_HOST = 'lumo_api_host';
//   const STORAGE_KEY  = 'lumo_api_key';

  // Populate fields from localStorage (if any)
  const hostInput = modal.querySelector('#lumo-api-host');
  const keyInput  = modal.querySelector('#lumo-api-key');
  hostInput.value = getApiHost();
  keyInput.value  = getApiKey();

  // Toggle modal visibility
  btn.addEventListener('click', () => {
    modal.style.display = modal.style.display === 'none' ? 'block' : 'none';
  });

  // Save handler
  modal.querySelector('#lumo-settings-save').addEventListener('click', () => {
    const host = hostInput.value.trim();
    const key  = keyInput.value.trim();

    // Very light validation – you can expand as needed
    if (!host || !key) {
      alert('Both fields are required.');
      return;
    }

    setApiKey(key);
    setApiHost(host);
    // localStorage.setItem(STORAGE_HOST, host);
    // localStorage.setItem(STORAGE_KEY, key);

    // Optional: you could dispatch a custom event instead of reloading
    location.reload();   // refreshes the page so the new values take effect
  });

  // Click outside the modal to close it (optional UX nicety)
  document.addEventListener('click', (e) => {
    if (!modal.contains(e.target) && !btn.contains(e.target)) {
      modal.style.display = 'none';
    }
  });
})();
