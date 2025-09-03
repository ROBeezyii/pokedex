// === DOM refs ===
const nameEl   = document.getElementById('pokeName');
const imgEl    = document.getElementById('pokeImg');
const teamEl   = document.getElementById('team');
const fetchBtn = document.getElementById('fetchButton');
const placeholderEl = document.getElementById('placeholder'); // optional

// === Track drawn Pokémon ===
const drawnIds = new Set();

// === Helpers ===
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);

function renderCard(data) {
  const rawName = data.name;
  const artwork =
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default;
  const name = cap(rawName);

  const typesHTML = (data.types || [])
    .map(t => `<span class="type ${t.type.name}">${t.type.name}</span>`)
    .join("");

  const statsHTML = (data.stats || [])
    .slice(0, 3) // HP, Attack, Defense
    .map(s => `<li>${s.stat.name}: ${s.base_stat}</li>`)
    .join("");

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    ${artwork ? `<img src="${artwork}" alt="${name} image">` : ""}
    <h3 class="name">${name}</h3>
    <div class="types">${typesHTML}</div>
    <ul class="stats">${statsHTML}</ul>
  `;
  return card;
}

// === Fetch logic ===
function fetchPokemonData() {
  if (teamEl.children.length >= 3) {
    fetchBtn.disabled = true;
    return;
  }

  // pick a unique ID (Gen 1)
  let id;
  do {
    id = Math.floor(Math.random() * 151) + 1;
  } while (drawnIds.has(id));

  // optional: show placeholder while loading
  if (placeholderEl) {
    placeholderEl.style.display = 'block';
  }
  if (imgEl) imgEl.hidden = true;
  if (nameEl) nameEl.textContent = "";

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      // mark this id as used only after success
      drawnIds.add(id);

      // Add to team row
      teamEl.appendChild(renderCard(data));

      // Update main screen
      const rawName = data.name;
      const artwork =
        data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.front_default;

      if (nameEl) nameEl.textContent = cap(rawName);
      if (artwork && imgEl) {
        imgEl.src = artwork;
        imgEl.alt = `${cap(rawName)} image`;
        imgEl.hidden = false;
        if (placeholderEl) placeholderEl.style.display = 'none';
      } else {
        if (imgEl) imgEl.hidden = true;
        if (placeholderEl) placeholderEl.style.display = 'block';
      }

      // Disable button if team is full
      if (teamEl.children.length >= 3) fetchBtn.disabled = true;
    })
    .catch(err => {
      console.error(err);
      // keep/restore placeholder on error
      if (imgEl) imgEl.hidden = true;
      if (placeholderEl) placeholderEl.style.display = 'block';
      if (nameEl) nameEl.textContent = "";
    });
}

// === Events ===
fetchBtn.addEventListener("click", fetchPokemonData);

// === Optional: reset team helper ===
// Call resetTeam() (e.g., from a "Reset" button) to start over.
function resetTeam() {
  teamEl.innerHTML = "";
  drawnIds.clear();
  fetchBtn.disabled = false;
  if (imgEl) imgEl.hidden = true;
  if (placeholderEl) placeholderEl.style.display = 'block';
  if (nameEl) nameEl.textContent = "—";
}
