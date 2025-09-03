const nameEl = document.getElementById('pokeName'); // single-view (optional)
const imgEl  = document.getElementById('pokeImg');   // single-view (optional)
const teamEl = document.getElementById('team');
const fetchBtn = document.getElementById('fetchButton');

function renderCard(data) {
  const rawName = data.name;
  const artwork =
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default;
  const name = rawName[0].toUpperCase() + rawName.slice(1);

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

function fetchPokemonData() {
  if (teamEl.children.length >= 3) {
    // Optional: stop after 3 and disable the button
    fetchBtn.disabled = true;
    return;
  }

  const id = Math.floor(Math.random() * 151) + 1; // Gen 1
  console.log("Fetching Pokemon Data...");
  console.log(`https://pokeapi.co/api/v2/pokemon/${id}`);

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => res.json())
    .then(data => {
      // Append to team row
      teamEl.appendChild(renderCard(data));

      // (Optional) keep your original single-view updated too
      const rawName = data.name;
      const artwork =
        data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.front_default;

      nameEl.textContent = rawName[0].toUpperCase() + rawName.slice(1);
      if (artwork) {
        imgEl.src = artwork;
        imgEl.alt = `${nameEl.textContent} image`;
        imgEl.hidden = false;
      } else {
        imgEl.hidden = true;
      }

      console.log(`Fetched data for Pokemon ID: ${id}`);
      console.log(data);
      console.log(`Name: ${data.name}`);

      // Optional: auto-disable after exactly 3 cards
      if (teamEl.children.length >= 3) fetchBtn.disabled = true;
    })
    .catch(err => console.error(err));
}

fetchBtn.addEventListener("click", fetchPokemonData);
