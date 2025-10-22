const poke_container = document.getElementById('poke-container');
const pokemon_count = 150;
const colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
};
const main_types = Object.keys(colors);

// Modal
const modal = document.getElementById('pokemon-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');

const fetchPokemons = async () => {
    for (let i = 1; i <= pokemon_count; i++) {
        await getPokemon(i);
    }
};

const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);
    const data = await res.json();
    createPokemonCard(data);
};

const createPokemonCard = (pokemon) => {
    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon');

    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id.toString().padStart(3, '0');

    const poke_types = pokemon.types.map(type => type.type.name);
    const type = main_types.find(type => poke_types.indexOf(type) > -1);
    const color = colors[type];
    pokemonEl.style.backgroundColor = color;

    pokemonEl.innerHTML = `
      <div class="img-container">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${name}">
      </div>
      <div class="info">
        <span class="number">#${id}</span>
        <h3 class="name">${name}</h3>
        <small class="type">Tipo: <span>${type}</span></small>
      </div>
    `;

    pokemonEl.addEventListener('click', () => showPokemonModal(pokemon));
    poke_container.appendChild(pokemonEl);
};

const showPokemonModal = async (pokemon) => {
    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id.toString().padStart(3, '0');
    const types = pokemon.types.map(t => t.type.name).join(', ');
    const height = pokemon.height / 10;
    const weight = pokemon.weight / 10;
    const abilities = pokemon.abilities.map(a => a.ability.name).join(', ');

    // Fetch de species para descripción en español
    const speciesRes = await fetch(pokemon.species.url);
    const speciesData = await speciesRes.json();
    const flavorEntry = speciesData.flavor_text_entries.find(entry => entry.language.name === "es");
    const description = flavorEntry ? flavorEntry.flavor_text.replace(/\n|\f/g, ' ') : "Sin descripción";

    // Color del modal según tipo
    const primaryType = pokemon.types[0].type.name;
    const color = colors[primaryType] || '#fefefe';
    document.querySelector('.modal-content').style.backgroundColor = color;

    modalBody.innerHTML = `
        <h2>${name} (#${id})</h2>
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png" alt="${name}">
        <p><strong>Tipo:</strong> ${types}</p>
        <p><strong>Altura:</strong> ${height} m</p>
        <p><strong>Peso:</strong> ${weight} kg</p>
        <p><strong>Habilidades:</strong> ${abilities}</p>
        <p><strong>Descripción:</strong> ${description}</p>
    `;

    modal.style.display = 'flex';
};

// Cerrar modal
closeModal.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

fetchPokemons();
