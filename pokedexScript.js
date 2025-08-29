const nameEl = document.getElementById('pokeName');
const imgEl  = document.getElementById('pokeImg');


function fetchPokemonData(){
let id = Math.floor(Math.random() * 151) + 1;
console.log("Fetching Pokemon Data...");
console.log(`https://pokeapi.co/api/v2/pokemon/${id}`);

fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
.then(res => res.json())
.then(data => {
    console.log(`Fetched data for Pokemon ID: ${id}`);
    console.log(data);
    console.log(`Name: ${data.name}`);
    const rawName = data.name;
const artwork =
  data.sprites?.other?.['official-artwork']?.front_default ||
  data.sprites?.front_default;

nameEl.textContent = rawName[0].toUpperCase() + rawName.slice(1);

if (artwork) {
  imgEl.src = artwork;
  imgEl.alt = `${nameEl.textContent} image`;
  imgEl.hidden = false;           // reveal image
} else {
  imgEl.hidden = true;            // hide if none available
}


})
.catch(err => console.error(err));

}

document.getElementById("fetchButton").addEventListener("click", fetchPokemonData);
