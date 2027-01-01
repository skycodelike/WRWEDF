/* =========================
   1. The Dog API
========================= */
const dogImage = document.getElementById("HCJA9-dogImage");

async function getDog() {
    if (!dogImage) return;
    try {
        const response = await fetch("https://api.thedogapi.com/v1/images/search");
        const data = await response.json();
        dogImage.src = data[0].url;
    } catch (error) {
        console.error("Failed to fetch dog image:", error);
    }
}

getDog();

/* =========================
   2. PokéAPI
========================= */
const image = document.getElementById("HCJA9-pokemonImage");
const info = document.getElementById("pokemonInfo");
const API_URL = "https://pokeapi.co/api/v2/pokemon/";

async function getPokemon() {
    if (!image || !info) return;
    const randomId = Math.floor(Math.random() * 1010) + 1;

    try {
        const response = await fetch(API_URL + randomId);
        const data = await response.json();

        image.src = data.sprites.other["official-artwork"].front_default
            || data.sprites.front_default;

        info.innerHTML = `
            <h3 style="margin-bottom:10px;">${data.name.toUpperCase()} (#${data.id})</h3>
            <p><strong>Type:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
            <p><strong>Height:</strong> ${data.height}</p>
            <p><strong>Weight:</strong> ${data.weight}</p>
            <p><strong>Base Experience:</strong> ${data.base_experience}</p>
        `;
    } catch (error) {
        info.innerHTML = "<p style='color:red;'>Error loading Pokémon</p>";
    }
}

getPokemon();

/* =========================
   3. AniList GraphQL API (Random Anime Character)
========================= */
const HCJA11image = document.getElementById("HCJA11-animeImage");
const HCJA11info = document.getElementById("HCJA11-animeInfo");
const HCJA11API_URL = "https://graphql.anilist.co";

async function getCharacter() {
    if (!HCJA11image || !HCJA11info) return;
    const randomPage = Math.floor(Math.random() * 500) + 1;

    const query = `
        query ($page: Int) {
            Page(page: $page, perPage: 1) {
                characters(sort: FAVOURITES_DESC) {
                    name { full }
                    image { large }
                    favourites
                    description
                }
            }
        }
    `;

    try {
        const response = await fetch(HCJA11API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                query: query,
                variables: { page: randomPage }
            })
        });

        const result = await response.json();
        const character = result.data.Page.characters[0];

        HCJA11image.src = character.image.large;

        const cleanAbout = character.description
            ? character.description.replace(/<[^>]*>/g, "").substring(0, 150) + "..."
            : "No description available";

        HCJA11info.innerHTML = `
            <h3>${character.name.full}</h3>
            <p><strong>Favorites:</strong> ${character.favourites}</p>
            <p><strong>About:</strong> ${cleanAbout}</p>
        `;
    } catch (error) {
        HCJA11info.innerHTML = "<p style='color:red;'>Error loading character</p>";
    }
}

getCharacter();
