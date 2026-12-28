// ---------------- PERSONAJES SUPER SMASH BROS ULTIMATE ----------------
const smashCharacters = [
    { name: "Mario", franchise: "Mario", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: true, decade: 1981, emoji: "🍄" },
    { name: "Luigi", franchise: "Mario", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Verde", size: "Mediano", hero: "Héroe", gorra: true, decade: 1983, emoji: "👻" },
    { name: "Peach", franchise: "Mario", genre: "Mujer", humano: true, espada: false, vuela: true, armas: false, color: "Rosa", size: "Mediano", hero: "Héroe", gorra: false, decade: 1985, emoji: "👸" },
    { name: "Bowser", franchise: "Mario", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Verde", size: "Gigante", hero: "Villano", gorra: false, decade: 1985, emoji: "🐢" },
    { name: "Yoshi", franchise: "Mario", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 1990, emoji: "🦕" },
    { name: "Rosalina & Luma", franchise: "Mario", genre: "Mujer", humano: true, espada: false, vuela: true, armas: false, color: "Azul", size: "Grande", hero: "Héroe", gorra: false, decade: 2007, emoji: "🌟" },
    { name: "Bowser Jr.", franchise: "Mario", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Amarillo", size: "Pequeño", hero: "Villano", gorra: false, decade: 2002, emoji: "🦔" },
    { name: "Wario", franchise: "Wario", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Amarillo", size: "Grande", hero: "Anti-héroe", gorra: true, decade: 1992, emoji: "💰" },
    { name: "Waluigi", franchise: "Wario", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Morado", size: "Grande", hero: "Anti-héroe", gorra: true, decade: 2000, emoji: "🎾" },
    { name: "Donkey Kong", franchise: "Donkey Kong", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Marrón", size: "Grande", hero: "Héroe", gorra: false, decade: 1981, emoji: "🦍" },
    { name: "Diddy Kong", franchise: "Donkey Kong", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Marrón", size: "Pequeño", hero: "Héroe", gorra: true, decade: 1994, emoji: "🐵" },
    { name: "King K. Rool", franchise: "Donkey Kong", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Verde", size: "Gigante", hero: "Villano", gorra: false, decade: 1994, emoji: "👑" },
    { name: "Link", franchise: "Zelda", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "⚔️" },
    { name: "Zelda", franchise: "Zelda", genre: "Mujer", humano: true, espada: false, vuela: false, armas: false, color: "Morado", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "💎" },
    { name: "Sheik", franchise: "Zelda", genre: "Mujer", humano: true, espada: false, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: true, decade: 1998, emoji: "🥷" },
    { name: "Ganondorf", franchise: "Zelda", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Verde", size: "Grande", hero: "Villano", gorra: false, decade: 1986, emoji: "👹" },
    { name: "Toon Link", franchise: "Zelda", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Verde", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2002, emoji: "🗡️" },
    { name: "Young Link", franchise: "Zelda", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Verde", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2000, emoji: "🧒" },
    { name: "Samus", franchise: "Metroid", genre: "Mujer", humano: true, espada: false, vuela: true, armas: true, color: "Naranja", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "🔫" },
    { name: "Dark Samus", franchise: "Metroid", genre: "Mujer", humano: true, espada: false, vuela: true, armas: true, color: "Azul", size: "Mediano", hero: "Villano", gorra: false, decade: 2002, emoji: "💀" },
    { name: "Pikachu", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Amarillo", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1996, emoji: "⚡" },
    { name: "Charizard", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: true, armas: false, color: "Naranja", size: "Grande", hero: "Héroe", gorra: false, decade: 1996, emoji: "🔥" },
    { name: "Jigglypuff", franchise: "Pokémon", genre: "Mujer", humano: false, espada: false, vuela: false, armas: false, color: "Rosa", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1996, emoji: "🎤" },
    { name: "Mewtwo", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: true, armas: false, color: "Morado", size: "Mediano", hero: "Anti-héroe", gorra: false, decade: 1998, emoji: "🧬" },
    { name: "Lucario", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2006, emoji: "🥊" },
    { name: "Greninja", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2013, emoji: "🐸" },
    { name: "Incineroar", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Rojo", size: "Grande", hero: "Héroe", gorra: false, decade: 2016, emoji: "🐯" },
    { name: "Decidueye", franchise: "Pokémon", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 2016, emoji: "🏹" },
    { name: "Marth", franchise: "Fire Emblem", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 1990, emoji: "⚔️" },
    { name: "Ike", franchise: "Fire Emblem", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Grande", hero: "Héroe", gorra: false, decade: 2005, emoji: "🗡️" },
    { name: "Robin", franchise: "Fire Emblem", genre: "Ambos", humano: true, espada: true, vuela: false, armas: true, color: "Blanco", size: "Mediano", hero: "Héroe", gorra: false, decade: 2012, emoji: "📖" },
    { name: "Lucina", franchise: "Fire Emblem", genre: "Mujer", humano: true, espada: true, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2012, emoji: "🛡️" },
    { name: "Roy", franchise: "Fire Emblem", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2002, emoji: "🔥" },
    { name: "Chrom", franchise: "Fire Emblem", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2012, emoji: "⚔️" },
    { name: "Corrin", franchise: "Fire Emblem", genre: "Ambos", humano: true, espada: true, vuela: false, armas: false, color: "Blanco", size: "Mediano", hero: "Héroe", gorra: false, decade: 2015, emoji: "🐉" },
    { name: "Byleth", franchise: "Fire Emblem", genre: "Ambos", humano: true, espada: true, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2019, emoji: "⚔️" },
    { name: "Kirby", franchise: "Kirby", genre: "Hombre", humano: false, espada: false, vuela: true, armas: false, color: "Rosa", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1992, emoji: "⭐" },
    { name: "Meta Knight", franchise: "Kirby", genre: "Hombre", humano: false, espada: true, vuela: true, armas: false, color: "Morado", size: "Pequeño", hero: "Anti-héroe", gorra: true, decade: 1993, emoji: "🦇" },
    { name: "King Dedede", franchise: "Kirby", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Rojo", size: "Gigante", hero: "Anti-héroe", gorra: true, decade: 1992, emoji: "🔨" },
    { name: "Fox", franchise: "Star Fox", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Naranja", size: "Mediano", hero: "Héroe", gorra: false, decade: 1993, emoji: "🦊" },
    { name: "Falco", franchise: "Star Fox", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 1997, emoji: "🦅" },
    { name: "Wolf", franchise: "Star Fox", genre: "Hombre", humano: false, espada: false, vuela: false, armas: true, color: "Gris", size: "Mediano", hero: "Villano", gorra: false, decade: 2005, emoji: "🐺" },
    { name: "Pit", franchise: "Kid Icarus", genre: "Hombre", humano: true, espada: false, vuela: true, armas: true, color: "Blanco", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "🏹" },
    { name: "Dark Pit", franchise: "Kid Icarus", genre: "Hombre", humano: true, espada: false, vuela: true, armas: true, color: "Negro", size: "Mediano", hero: "Anti-héroe", gorra: false, decade: 2012, emoji: "🖤" },
    { name: "Palutena", franchise: "Kid Icarus", genre: "Mujer", humano: true, espada: false, vuela: true, armas: false, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "👑" },
    { name: "Olimar", franchise: "Pikmin", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Pequeño", hero: "Héroe", gorra: true, decade: 2001, emoji: "🚀" },
    { name: "R.O.B.", franchise: "Nintendo", genre: "Hombre", humano: false, espada: false, vuela: true, armas: true, color: "Gris", size: "Mediano", hero: "Héroe", gorra: false, decade: 1985, emoji: "🤖" },
    { name: "Villager", franchise: "Animal Crossing", genre: "Ambos", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2001, emoji: "🌳" },
    { name: "Isabelle", franchise: "Animal Crossing", genre: "Mujer", humano: false, espada: false, vuela: false, armas: false, color: "Amarillo", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2012, emoji: "🐶" },
    { name: "Shulk", franchise: "Xenoblade", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2010, emoji: "⚔️" },
    { name: "Pyra / Mythra", franchise: "Xenoblade", genre: "Mujer", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2017, emoji: "🔥" },
    { name: "Duck Hunt", franchise: "Duck Hunt", genre: "Ambos", humano: false, espada: false, vuela: false, armas: true, color: "Marrón", size: "Mediano", hero: "Héroe", gorra: false, decade: 1984, emoji: "🦆" },
    { name: "Ryu", franchise: "Street Fighter", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Blanco", size: "Mediano", hero: "Héroe", gorra: false, decade: 1987, emoji: "🥊" },
    { name: "Ken", franchise: "Street Fighter", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 1987, emoji: "👊" },
    { name: "Sonic", franchise: "Sonic", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Azul", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1991, emoji: "💨" },
    { name: "Mega Man", franchise: "Mega Man", genre: "Hombre", humano: true, espada: false, vuela: false, armas: true, color: "Azul", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1987, emoji: "💙" },
    { name: "Pac-Man", franchise: "Pac-Man", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Amarillo", size: "Mediano", hero: "Héroe", gorra: false, decade: 1980, emoji: "🟡" },
    { name: "Snake", franchise: "Metal Gear", genre: "Hombre", humano: true, espada: false, vuela: false, armas: true, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 1998, emoji: "💣" },
    { name: "Simon", franchise: "Castlevania", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Naranja", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "💀" },
    { name: "Richter", franchise: "Castlevania", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 1993, emoji: "💀" },
    { name: "Bayonetta", franchise: "Bayonetta", genre: "Mujer", humano: true, espada: true, vuela: true, armas: true, color: "Negro", size: "Mediano", hero: "Anti-héroe", gorra: false, decade: 2009, emoji: "🕶️" },
    { name: "Little Mac", franchise: "Punch Out", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Negro", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1984, emoji: "🥊" },
    { name: "Wii Fit Trainer", franchise: "Wii Fit", genre: "Ambos", humano: true, espada: false, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2007, emoji: "🧘" },
    { name: "Shovel Knight", franchise: "Shovel Knight", genre: "Hombre", humano: true, espada: false, vuela: false, armas: true, color: "Azul", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2014, emoji: "⛏️" },
    { name: "Banjo & Kazooie", franchise: "Banjo-Kazooie", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Marrón", size: "Mediano", hero: "Héroe", gorra: false, decade: 1998, emoji: "🎸" },
    { name: "Terry", franchise: "Fatal Fury", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 1991, emoji: "👊" },
    { name: "Cloud", franchise: "Final Fantasy", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 1997, emoji: "☁️" },
    { name: "Sephiroth", franchise: "Final Fantasy", genre: "Hombre", humano: true, espada: true, vuela: true, armas: false, color: "Negro", size: "Mediano", hero: "Villano", gorra: false, decade: 1997, emoji: "👿" },
    { name: "Hero", franchise: "Dragon Quest", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 1986, emoji: "🛡️" },
    { name: "Joker", franchise: "Persona", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Rojo", size: "Mediano", hero: "Anti-héroe", gorra: false, decade: 2016, emoji: "🃏" },
    { name: "Min Min", franchise: "ARMS", genre: "Mujer", humano: true, espada: false, vuela: false, armas: true, color: "Naranja", size: "Mediano", hero: "Héroe", gorra: false, decade: 2017, emoji: "🍜" },
    { name: "Steve", franchise: "Minecraft", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Azul", size: "Mediano", hero: "Héroe", gorra: false, decade: 2011, emoji: "⛏️" },
    { name: "Alex", franchise: "Minecraft", genre: "Mujer", humano: true, espada: true, vuela: false, armas: true, color: "Verde", size: "Mediano", hero: "Héroe", gorra: false, decade: 2011, emoji: "🧱" },
    { name: "Zombie", franchise: "Minecraft", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Verde", size: "Mediano", hero: "Villano", gorra: false, decade: 2011, emoji: "🧟" },
    { name: "Enderman", franchise: "Minecraft", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Negro", size: "Grande", hero: "Villano", gorra: false, decade: 2011, emoji: "👾" },
    { name: "Kratos", franchise: "God of War", genre: "Hombre", humano: true, espada: true, vuela: false, armas: true, color: "Rojo", size: "Grande", hero: "Anti-héroe", gorra: false, decade: 2005, emoji: "⚔️" },
    { name: "Sora", franchise: "Kingdom Hearts", genre: "Hombre", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2002, emoji: "🗝️" },
    { name: "Kazuya", franchise: "Tekken", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Morado", size: "Mediano", hero: "Villano", gorra: false, decade: 1994, emoji: "👊" },
    { name: "Pyra", franchise: "Xenoblade", genre: "Mujer", humano: true, espada: true, vuela: false, armas: false, color: "Rojo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2017, emoji: "🔥" },
    { name: "Mythra", franchise: "Xenoblade", genre: "Mujer", humano: true, espada: true, vuela: false, armas: false, color: "Amarillo", size: "Mediano", hero: "Héroe", gorra: false, decade: 2017, emoji: "✨" },
    { name: "Piranha Plant", franchise: "Mario", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Verde", size: "Mediano", hero: "Villano", gorra: false, decade: 1985, emoji: "🌱" },
    { name: "Mii Brawler", franchise: "Nintendo", genre: "Ambos", humano: true, espada: false, vuela: false, armas: false, color: "Negro", size: "Mediano", hero: "Héroe", gorra: true, decade: 2014, emoji: "👊" },
    { name: "Mii Swordfighter", franchise: "Nintendo", genre: "Ambos", humano: true, espada: true, vuela: false, armas: false, color: "Negro", size: "Mediano", hero: "Héroe", gorra: true, decade: 2014, emoji: "⚔️" },
    { name: "Mii Gunner", franchise: "Nintendo", genre: "Ambos", humano: true, espada: false, vuela: false, armas: true, color: "Negro", size: "Mediano", hero: "Héroe", gorra: true, decade: 2014, emoji: "🔫" },
    { name: "Captain Falcon", franchise: "F-Zero", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Azul", size: "Mediano", hero: "Héroe", gorra: true, decade: 1990, emoji: "🏎️" },
    { name: "Ness", franchise: "EarthBound", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Rojo", size: "Pequeño", hero: "Héroe", gorra: true, decade: 1994, emoji: "⭐" },
    { name: "Lucas", franchise: "EarthBound", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Amarillo", size: "Pequeño", hero: "Héroe", gorra: false, decade: 2006, emoji: "⚡" },
    { name: "Ice Climbers", franchise: "Ice Climber", genre: "Ambos", humano: true, espada: false, vuela: false, armas: true, color: "Azul", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1984, emoji: "❄️" },
    { name: "Mr. Game & Watch", franchise: "Nintendo", genre: "Hombre", humano: false, espada: false, vuela: false, armas: false, color: "Negro", size: "Pequeño", hero: "Héroe", gorra: false, decade: 1980, emoji: "📺" },
    { name: "Dr. Mario", franchise: "Mario", genre: "Hombre", humano: true, espada: false, vuela: false, armas: false, color: "Blanco", size: "Mediano", hero: "Héroe", gorra: true, decade: 1990, emoji: "💊" }
];

// ---------------- CATEGORÍAS DE PERSONAJES ----------------
// La web comparte los mismos personajes que la app móvil. La lista "smash" es
// la de arriba; las demás (Anime, Películas, Animales, Comidas, Profesiones,
// Lugares y Vehículos) llegan desde "categories.js" en window.EXTRA_CATEGORIES.
// "characters" es la lista ACTIVA que usa todo el motor del juego: se cambia con
// setCategory() justo antes de empezar la partida (local o sala online).
const CATEGORIES = [
    { id: 'smash', name: 'Videojuegos', emoji: '🎮', desc: 'Smash Bros Ultimate', characters: smashCharacters },
    ...(window.EXTRA_CATEGORIES || []),
];

let currentCategoryId = 'smash';
let characters = smashCharacters;

function categoryById(id) {
    return CATEGORIES.find(c => c.id === id) || CATEGORIES[0];
}

// Cambia la categoría activa (y por tanto la lista de personajes del tablero).
function setCategory(id) {
    const cat = categoryById(id);
    currentCategoryId = cat.id;
    characters = cat.characters;
    return cat;
}

// Pinta los chips de categoría dentro del contenedor indicado.
//   containerId -> id del div contenedor
//   canSelect   -> true si este usuario puede cambiar la categoría
//   onPick      -> callback(id) que se ejecuta al pulsar un chip
function renderCategoryPicker(containerId, canSelect, onPick) {
    const box = $(containerId);
    if (!box) return;
    box.innerHTML = "";
    CATEGORIES.forEach(cat => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "category-chip cat-" + cat.id
            + (cat.id === currentCategoryId ? " active" : "")
            + (canSelect ? "" : " locked");
        chip.innerHTML = `<span class="cat-emoji">${cat.emoji}</span>`
            + `<span class="cat-name">${cat.name}</span>`;
        if (canSelect) {
            chip.onclick = () => onPick && onPick(cat.id);
        } else {
            chip.disabled = true;
        }
        box.appendChild(chip);
    });
}

// Elección de categoría en partida LOCAL (siempre disponible).
function pickCategoryLocal(id) {
    setCategory(id);
    renderCategoryPicker("category-picker-local", true, pickCategoryLocal);
}

// Elección de categoría en la SALA ONLINE (solo el anfitrión). Se guarda en la
// sala para que el resto de jugadores la reciba por tiempo real.
function pickCategoryRoom(id) {
    setCategory(id);
    renderCategoryPicker("category-picker-room", true, pickCategoryRoom);
    if (appState.currentRoom) {
        pb.collection('rooms').update(appState.currentRoom, { category: id }).catch(() => { });
    }
}

// ---------------- BACKEND EN LA NUBE (Supabase) ----------------
// Toda la comunicación con la base de datos, la autenticación y el tiempo real
// pasa por el adaptador "lib/supabase-adapter.js", que expone la misma API que
// usaba PocketBase. Aquí solo creamos el cliente; el adaptador ya conoce la
// URL y la clave del proyecto.
const pb = new PocketBase(window.location.origin);

// Guarda las funciones para cancelar las suscripciones en tiempo real.
let unsubscribers = [];
function clearSubscriptions() {
    unsubscribers.forEach(unsub => { try { unsub(); } catch (e) { } });
    unsubscribers = [];
}

// Helpers de acceso a datos de salas
async function getRoomPlayers(roomId) {
    return await pb.collection('room_players').getFullList({
        filter: `room="${roomId}"`,
        sort: 'slot'
    }, { requestKey: null });
}
async function getRoomByCode(code) {
    return await pb.collection('rooms').getFirstListItem(`code="${code}"`);
}

// ---------------- ESTADO GLOBAL ----------------
const appState = {
    currentUser: null,
    gameMode: '1v1',
    currentRoom: null,
    slotAssignment: 1,   // mi asiento (slot) dentro de la sala
    online: false,       // true = partida online por dispositivos
    myPlayerId: null,    // id de mi registro en room_players
    isHost: false,
    endShown: false,
};

// Estado de la partida en curso (registro de la colección game_states)
let gameData = null;

// Temporizador para guardar en el servidor mi selección de eliminados y que
// mi compañero de equipo (2v2) la vea en su pantalla.
let elimPendingSaveTimer = null;

const gameState = {
    mode: '1v1',
    p1Name: "", p2Name: "", p3Name: "", p4Name: "",
    p1Secret: "", p2Secret: "", p3Secret: "", p4Secret: "",
    p1Board: [], p2Board: [], p3Board: [], p4Board: [],
    currentPlayer: 1,
    round: 1,
    selectionStep: "setup",
    passTarget: null,
    selectedForElimination: [],
    selectionOrder: [],
    selectionIndex: 0
};

// ---------------- UTILIDADES ----------------
function $(id) { return document.getElementById(id); }
function getPlayersList() {
    return gameState.mode === '2v2' ? [1,2,3,4] : [1,2];
}
function getNextPlayerOrder() {
    if (gameState.mode === '2v2') return [1, 3, 2, 4];
    return [1, 2];
}
function getPlayerName(p) {
    return gameState['p' + p + 'Name'];
}
function getPlayerSecret(p) {
    return gameState['p' + p + 'Secret'];
}
function getPlayerBoard(p) {
    return gameState['p' + p + 'Board'];
}
function setPlayerBoard(p, val) {
    gameState['p' + p + 'Board'] = val;
}
function getPlayerTeam(p) {
    if (gameState.mode !== '2v2') return null;
    return (p === 1 || p === 2) ? 'blue' : 'red';
}
function getRivalTeam() {
    const cur = gameState.currentPlayer;
    if (gameState.mode === '2v2') {
        return (cur === 1 || cur === 2) ? [3, 4] : [1, 2];
    }
    return [cur === 1 ? 2 : 1];
}
// ---- Equipos 2v2: el equipo COMPARTE tablero y personaje secreto ----
// Slots que forman mi equipo (en 1v1 soy yo mismo).
function teamSlotsOf(slot) {
    if (gameState.mode !== '2v2') return [slot];
    return slot <= 2 ? [1, 2] : [3, 4];
}
// Slot que representa al equipo dentro de "currentPlayer" (capitán).
function teamCaptainSlot(slot) {
    if (gameState.mode !== '2v2') return slot;
    return slot <= 2 ? 1 : 3;
}
// Orden de turnos: por equipo en 2v2, por jugador en 1v1.
function turnOrder() {
    return gameState.mode === '2v2' ? [1, 3] : [1, 2];
}
// Texto bonito del equipo.
function teamDisplay(team) {
    return team === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO';
}
// ¿Ya confirmaron los DOS compañeros de mi equipo la eliminación? (2v2)
function teamAllConfirmed() {
    return teamSlotsOf(appState.slotAssignment).every(s => gameState['p' + s + 'Confirmed']);
}
function getCurrentName() { return getPlayerName(gameState.currentPlayer); }
function getCurrentBoard() { return getPlayerBoard(gameState.currentPlayer); }
function getCharByName(name) { return characters.find(c => c.name === name); }
function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}
function hideAllScreens() {
    ["auth-screen", "home-screen", "lobby-screen", "waiting-room-screen", "welcome-screen", "pass-screen", "selection-screen", "game-screen", "impostor-screen"].forEach(id => {
        const el = $(id);
        if (el) el.classList.add("hidden");
    });
    const nav = $("app-nav");
    if (nav) nav.classList.add("hidden");
    hideFooter();
}
// Footer global: visible en Inicio, Adivinar y el setup del Impostor.
function showFooter() {
    const f = $("app-footer");
    if (f) f.classList.remove("hidden");
}
function hideFooter() {
    const f = $("app-footer");
    if (f) f.classList.add("hidden");
}
function hideAllPhases() {
    ["eliminate-phase", "guess-phase-entry"].forEach(id => {
        $(id).classList.add("hidden");
    });
}
function hideAllEndChars() {
    $("end-chars-1v1").classList.add("hidden");
    $("end-chars-2v2").classList.add("hidden");
}
function hideAllScoreboards() {
    $("scoreboard-1v1").classList.add("hidden");
    $("scoreboard-2v2").classList.add("hidden");
}
function hideAllTeamSections() {
    $("teams-section-1v1").classList.add("hidden");
    $("teams-section-2v2").classList.add("hidden");
}
function hideAllSetups() {
    $("setup-1v1").classList.add("hidden");
    $("setup-2v2").classList.add("hidden");
}

// ---------------- AUTENTICACIÓN ----------------
// Muestra/oculta el contenido de un campo de contraseña (el "ojito").
function togglePass(inputId, btn) {
    const input = $(inputId);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.textContent = show ? '🙈' : '👁️';
    btn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
}

function switchAuthTab(tab) {
    document.querySelector(".auth-tabs").classList.remove("hidden");
    $("recover-form").classList.add("hidden");
    $("reset-form").classList.add("hidden");
    $("tab-login").classList.toggle("active", tab === 'login');
    $("tab-register").classList.toggle("active", tab === 'register');
    $("login-form").classList.toggle("hidden", tab !== 'login');
    $("register-form").classList.toggle("hidden", tab !== 'register');
    $("auth-message").classList.add("hidden");
    $("reg-message").classList.add("hidden");
}

function showAuthMessage(el, text, type = 'error') {
    el.textContent = text;
    el.className = "auth-message " + type;
    el.classList.remove("hidden");
}

async function doRegister() {
    const username = $("reg-username").value.trim();
    const email = $("reg-email").value.trim();
    const password = $("reg-password").value;
    const password2 = $("reg-password2").value;
    const msg = $("reg-message");

    if (!username || username.length < 3) return showAuthMessage(msg, "❌ El usuario debe tener al menos 3 caracteres");
    if (!email || !email.includes('@')) return showAuthMessage(msg, "❌ Email inválido");
    if (!password || password.length < 8) return showAuthMessage(msg, "❌ La contraseña debe tener al menos 8 caracteres");
    if (password !== password2) return showAuthMessage(msg, "❌ Las contraseñas no coinciden");

    try {
        await pb.collection('users').create({
            username, email, password, passwordConfirm: password2,
            wins: 0, losses: 0, games: 0
        });
        showAuthMessage(msg, "✅ ¡Cuenta creada! Redirigiendo...", "success");
        setTimeout(() => {
            switchAuthTab('login');
            $("login-username").value = email;
        }, 1200);
    } catch (e) {
        const data = e?.response?.data || {};
        if (data.username) return showAuthMessage(msg, "❌ El usuario ya existe");
        if (data.email) return showAuthMessage(msg, "❌ El email ya está registrado");
        showAuthMessage(msg, "❌ " + (e?.response?.message || e.message || "No se pudo crear la cuenta"));
    }
}

async function doLogin() {
    const email = $("login-username").value.trim();
    const password = $("login-password").value;
    const msg = $("auth-message");

    if (!email || !password) return showAuthMessage(msg, "❌ Rellena todos los campos");

    try {
        await pb.collection('users').authWithPassword(email, password);
        appState.currentUser = pb.authStore.record.username || pb.authStore.record.email;
        await enterLobby();
    } catch (e) {
        showAuthMessage(msg, "❌ Email o contraseña incorrectos");
    }
}

function doLogout() {
    if (!confirm("¿Seguro que quieres cerrar sesión?")) return;
    pb.authStore.clear();
    appState.currentUser = null;
    appState.currentRoom = null;
    clearSubscriptions();
    hideAllScreens();
    $("auth-screen").classList.remove("hidden");
    $("login-password").value = "";
}

async function checkExistingSession() {
    if (pb.authStore.isValid && pb.authStore.record) {
        try {
            await pb.collection('users').authRefresh();
            appState.currentUser = pb.authStore.record.username || pb.authStore.record.email;
            await enterLobby();
        } catch (e) {
            pb.authStore.clear();
        }
    }
}

// ---------------- RECUPERAR CONTRASEÑA ----------------
// El enlace del correo vuelve a ESTA página para que el usuario ponga la nueva
// contraseña. Mandamos la URL actual como destino (funciona en local y en Netlify).
const RECOVER_REDIRECT = window.location.origin + window.location.pathname;

function openRecover() {
    $("login-form").classList.add("hidden");
    $("register-form").classList.add("hidden");
    $("reset-form").classList.add("hidden");
    $("recover-form").classList.remove("hidden");
    document.querySelector(".auth-tabs").classList.add("hidden");
    $("recover-message").classList.add("hidden");
}

function closeRecover() {
    switchAuthTab('login');
}

async function doRecoverPassword() {
    const email = $("recover-email").value.trim();
    const msg = $("recover-message");
    if (!email || !email.includes('@')) return showAuthMessage(msg, "❌ Email inválido");

    showAuthMessage(msg, "⏳ Enviando enlace…", "success");
    try {
        // Llama a la Edge Function, que genera el enlace y lo manda con EmailJS.
        const { error } = await window.__sb.functions.invoke('password-reset', {
            body: { email, redirectTo: RECOVER_REDIRECT },
        });
        if (error) throw error;
        showAuthMessage(msg, "✅ Si el correo existe, te enviamos un enlace. Revisa tu bandeja (y spam).", "success");
    } catch (e) {
        showAuthMessage(msg, "❌ No se pudo enviar el correo. Inténtalo más tarde.");
    }
}

// Muestra el formulario para escribir la nueva contraseña (tras abrir el enlace).
function showResetForm() {
    hideAllScreens();
    $("auth-screen").classList.remove("hidden");
    $("login-form").classList.add("hidden");
    $("register-form").classList.add("hidden");
    $("recover-form").classList.add("hidden");
    $("reset-form").classList.remove("hidden");
    document.querySelector(".auth-tabs").classList.add("hidden");
    $("reset-message").classList.add("hidden");
    // Limpia los tokens de la URL para que quede limpia la barra de direcciones.
    try { history.replaceState(null, "", window.location.pathname); } catch (e) { }
}

async function doUpdatePassword() {
    const p1 = $("reset-password").value;
    const p2 = $("reset-password2").value;
    const msg = $("reset-message");
    if (!p1 || p1.length < 8) return showAuthMessage(msg, "❌ La contraseña debe tener al menos 8 caracteres");
    if (p1 !== p2) return showAuthMessage(msg, "❌ Las contraseñas no coinciden");

    showAuthMessage(msg, "⏳ Guardando…", "success");
    try {
        const { error } = await window.__sb.auth.updateUser({ password: p1 });
        if (error) throw error;
        showAuthMessage(msg, "✅ ¡Contraseña actualizada! Ya puedes iniciar sesión.", "success");
        setTimeout(() => {
            window.__sb.auth.signOut().catch(() => { });
            $("reset-password").value = "";
            $("reset-password2").value = "";
            switchAuthTab('login');
        }, 1600);
    } catch (e) {
        showAuthMessage(msg, "❌ No se pudo cambiar la contraseña. El enlace pudo expirar.");
    }
}

// ---------------- NAVBAR ----------------
// Muestra la barra superior y marca la pestaña activa ("home" o "play").
function showNav(active) {
    const nav = $("app-nav");
    if (nav) nav.classList.remove("hidden");
    const home = $("nav-home"), play = $("nav-play"), imp = $("nav-impostor");
    if (home) home.classList.toggle("active", active === "home");
    if (play) play.classList.toggle("active", active === "play");
    if (imp) imp.classList.toggle("active", active === "impostor");
}
// Oculta la barra superior (se usa durante el juego local del Impostor).
function hideNav() {
    const nav = $("app-nav");
    if (nav) nav.classList.add("hidden");
}
function showHome() {
    releaseBackGuard();
    closeExitConfirm();
    hideAllScreens();
    closeProfileMenu();
    showNav("home");
    showFooter();
    refreshUserUI();
    renderHomeCategories();
    $("home-screen").classList.remove("hidden");
    window.scrollTo(0, 0);
}
function showLobby() {
    releaseBackGuard();
    closeExitConfirm();
    hideAllScreens();
    closeProfileMenu();
    showNav("play");
    showFooter();
    $("lobby-screen").classList.remove("hidden");
    window.scrollTo(0, 0);
}
function toggleProfileMenu(e) {
    if (e) e.stopPropagation();
    const m = $("profile-menu");
    if (m) m.classList.toggle("hidden");
}
function closeProfileMenu() {
    const m = $("profile-menu");
    if (m) m.classList.add("hidden");
}

// ---------------- AVATAR / PERFIL ----------------
// "avatar_url" en la base de datos puede ser:
//   - el nombre de archivo de un avatar predefinido (assets/avatars/xxx.png)
//   - una URL    -> foto subida a Supabase Storage
let AVATAR_PRESETS = [];
let avatarPresetsLoaded = false;

// Carga la lista de avatares disponibles desde assets/avatars/manifest.json.
async function loadAvatarPresets() {
    if (avatarPresetsLoaded) return AVATAR_PRESETS;
    try {
        const res = await fetch('assets/avatars/manifest.json', { cache: 'no-cache' });
        if (res.ok) {
            const list = await res.json();
            if (Array.isArray(list)) AVATAR_PRESETS = list;
        }
    } catch (e) { /* sin manifest: se muestra el respaldo */ }
    avatarPresetsLoaded = true;
    return AVATAR_PRESETS;
}

function avatarSrc(val) {
    if (!val || typeof val !== 'string') return null;
    if (/^(https?:|data:|blob:)/.test(val)) return val;
    return 'assets/avatars/' + val;
}

// Coloca el avatar (imagen o emoji de respaldo) dentro de un elemento.
function paintAvatar(el, val) {
    if (!el) return;
    const src = avatarSrc(val);
    if (src) {
        el.innerHTML = '<img src="' + src + '" alt="avatar" onerror="this.parentNode.textContent=\'🎮\'">';
    } else {
        el.textContent = '🎮';
    }
}

// Fotos de perfil de los jugadores (username -> avatar_url) para mostrarlas
// en las salas online. Se cargan de la tabla "profiles" de Supabase.
let profileAvatars = {};

async function loadProfileAvatars() {
    if (!window.__sb) return profileAvatars;
    try {
        const { data, error } = await window.__sb.from('profiles').select('username,avatar_url');
        if (error) throw error;
        (data || []).forEach(p => {
            if (p.username) profileAvatars[p.username] = p.avatar_url || null;
        });
    } catch (e) { /* sin perfiles: se usa el respaldo 🔵/🔴 */ }
    return profileAvatars;
}

// Pinta en la pantalla de espera la foto de perfil del jugador que está
// eligiendo su personaje secreto (mantiene la animación del contenedor).
function paintPassAvatar(slot) {
    const box = $("pass-avatar");
    if (!box) return;
    const av = profileAvatars[getPlayerName(slot)];
    if (av) {
        box.innerHTML = '<img src="' + avatarSrc(av) + '" alt="avatar" onerror="this.parentNode.textContent=\'🎮\'">';
    } else {
        box.textContent = gameState.mode === '2v2'
            ? (slot <= 2 ? '🔵' : '🔴')
            : (slot === 1 ? '🔵' : '🔴');
    }
}

// Refresca navbar (avatar + nombre) y la pantalla de Inicio.
function refreshUserUI() {
    const rec = pb.authStore.record || {};
    const name = appState.currentUser || 'Usuario';
    const disp = $("current-user-display");
    if (disp) disp.textContent = name;
    const navAvatar = document.querySelector('.profile-btn .user-avatar');
    if (navAvatar) paintAvatar(navAvatar, rec.avatar_url);

    const hName = $("home-username");
    if (hName) hName.textContent = name;
    const set = (id, v) => { const el = $(id); if (el) el.textContent = v || 0; };
    set("home-stat-wins", rec.wins);
    set("home-stat-losses", rec.losses);
    set("home-stat-games", rec.games);
}

// Pinta las 8 categorías en la pantalla de Inicio.
function renderHomeCategories() {
    const box = $("home-categories");
    if (!box) return;
    box.innerHTML = CATEGORIES.map(cat => `
        <div class="home-cat">
            <span class="hc-emoji">${cat.emoji}</span>
            <span class="hc-name">${cat.name}</span>
            <span class="hc-desc">${cat.desc || ''}</span>
        </div>`).join('');
}

// ---- Editar perfil ----
const editProfileState = { avatar: null, file: null };

function openEditProfile() {
    closeProfileMenu();
    const rec = pb.authStore.record || {};
    const wrap = $("avatar-presets-wrap");
    if (wrap) wrap.classList.remove("expanded");
    editProfileState.avatar = rec.avatar_url || null;
    editProfileState.file = null;
    $("profile-username").value = rec.username || "";
    $("profile-password-current").value = "";
    $("profile-password").value = "";
    $("profile-password2").value = "";
    $("avatar-file").value = "";
    $("profile-message").classList.add("hidden");
    renderAvatarPresets();
    updateAvatarPreview();
    renderProfileStats();
    $("edit-profile-modal").classList.remove("hidden");
}

// Muestra victorias, derrotas y partidas del usuario, con sus porcentajes.
function renderProfileStats() {
    const rec = pb.authStore.record || {};
    const wins = rec.wins || 0;
    const losses = rec.losses || 0;
    const games = rec.games || 0;
    const pct = (n) => (games > 0 ? Math.round((n / games) * 100) + "%" : "0%");
    const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    set("ps-wins", wins);
    set("ps-losses", losses);
    set("ps-games", games);
    set("ps-wins-pct", pct(wins));
    set("ps-losses-pct", pct(losses));
}

function closeEditProfile() {
    $("edit-profile-modal").classList.add("hidden");
}

async function renderAvatarPresets() {
    const box = $("avatar-presets");
    if (!box) return;
    await loadAvatarPresets();
    if (!AVATAR_PRESETS.length) {
        box.innerHTML = '<p class="avatar-empty">No hay avatares disponibles.</p>';
        return;
    }
    box.innerHTML = AVATAR_PRESETS.map(name => {
        const active = editProfileState.avatar === name ? ' active' : '';
        return `<button type="button" class="avatar-option${active}" title="${name}" onclick="pickAvatarPreset('${name}')">
            <img src="assets/avatars/${name}" alt="${name}" loading="lazy"
                 onerror="this.style.display='none';this.parentNode.querySelector('.avatar-fallback').style.display='flex'">
            <span class="avatar-fallback" style="display:none">🎮</span>
        </button>`;
    }).join('');
    const wrap = $("avatar-presets-wrap");
    const btn = $("avatar-presets-toggle");
    if (btn) {
        const expanded = wrap && wrap.classList.contains("expanded");
        btn.textContent = expanded ? "▲ Ver menos" : "▼ Ver todos los personajes (" + AVATAR_PRESETS.length + ")";
    }
}

// Muestra u oculta la galería completa de avatares.
function toggleAvatarPresets() {
    const wrap = $("avatar-presets-wrap");
    if (!wrap) return;
    const expanded = wrap.classList.toggle("expanded");
    const btn = $("avatar-presets-toggle");
    if (btn) btn.textContent = expanded ? "▲ Ver menos" : "▼ Ver todos los personajes (" + AVATAR_PRESETS.length + ")";
}

function updateAvatarPreview() {
    const el = $("avatar-preview");
    if (!el) return;
    const src = avatarSrc(editProfileState.avatar);
    if (src) el.innerHTML = '<img src="' + src + '" alt="avatar">';
    else el.textContent = '🎮';
}

function pickAvatarPreset(name) {
    editProfileState.avatar = name;
    editProfileState.file = null;
    renderAvatarPresets();
    updateAvatarPreview();
}

function uploadAvatar() {
    const input = $("avatar-file");
    if (input) input.click();
}

function handleAvatarFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    editProfileState.file = file;
    // Vista previa local mientras se guarda.
    const reader = new FileReader();
    reader.onload = (ev) => {
        const el = $("avatar-preview");
        if (el) el.innerHTML = '<img src="' + ev.target.result + '" alt="avatar">';
    };
    reader.readAsDataURL(file);
}

async function saveProfile() {
    const msg = $("profile-message");
    const username = $("profile-username").value.trim();
    const p1 = $("profile-password").value;
    const p2 = $("profile-password2").value;
    const pCur = $("profile-password-current").value;
    const rec = pb.authStore.record;
    if (!rec) return;
    if (!username) return showAuthMessage(msg, "❌ El usuario no puede estar vacío");
    if (p1 && !pCur) return showAuthMessage(msg, "❌ Escribe tu contraseña actual para cambiarla");
    if (p1 && p1.length < 8) return showAuthMessage(msg, "❌ La contraseña debe tener al menos 8 caracteres");
    if (p1 !== p2) return showAuthMessage(msg, "❌ Las contraseñas no coinciden");

    showAuthMessage(msg, "⏳ Guardando…", "success");
    try {
        let avatarUrl = editProfileState.avatar;
        // Si eligió un archivo, lo sube a Supabase Storage (bucket "avatars").
        if (editProfileState.file) {
            const file = editProfileState.file;
            const ext = (file.name.split('.').pop() || 'png').toLowerCase();
            const path = rec.id + '/avatar-' + Date.now() + '.' + ext;
            const up = await window.__sb.storage.from('avatars').upload(path, file, { upsert: true });
            if (up.error) throw up.error;
            const pub = window.__sb.storage.from('avatars').getPublicUrl(path);
            avatarUrl = pub.data.publicUrl;
            editProfileState.file = null;
        }
        // Actualiza nombre + avatar en la tabla profiles.
        const upd = await window.__sb.from('profiles').update({ username, avatar_url: avatarUrl || null }).eq('id', rec.id);
        if (upd.error) throw upd.error;
        // Cambia la contraseña (solo si escribió una nueva).
        if (p1) {
            // Verifica la contraseña actual antes de permitir el cambio.
            const check = await window.__sb.auth.signInWithPassword({ email: rec.email, password: pCur });
            if (check.error) return showAuthMessage(msg, "❌ Tu contraseña actual no es correcta");
            const au = await window.__sb.auth.updateUser({ password: p1 });
            if (au.error) throw au.error;
        }
        // Refleja los cambios en el estado local y la interfaz.
        rec.username = username;
        rec.avatar_url = avatarUrl;
        profileAvatars[username] = avatarUrl || null;
        appState.currentUser = username;
        refreshUserUI();
        showAuthMessage(msg, "✅ ¡Perfil actualizado!", "success");
        setTimeout(closeEditProfile, 900);
    } catch (e) {
        showAuthMessage(msg, "❌ No se pudo guardar: " + (e.message || 'error'));
    }
}
// Cierra el menú de perfil al hacer clic fuera de él.
document.addEventListener("click", (e) => {
    if (!e.target.closest || !e.target.closest(".nav-profile")) closeProfileMenu();
});

// ---------------- LOBBY ----------------
// target: "home" (por defecto tras iniciar sesión) o "play" (salas).
async function enterLobby(target = "home") {
    refreshUserUI();
    renderHomeCategories();
    const rec = pb.authStore.record;
    $("stat-wins").textContent = rec?.wins || 0;
    $("stat-losses").textContent = rec?.losses || 0;
    $("stat-games").textContent = rec?.games || 0;
    await subscribeLobby();
    await renderRoomsList();
    if (target === "play") showLobby(); else showHome();
}

function selectMode(mode) {
    appState.gameMode = mode;
    gameState.mode = mode;
    hideAllScreens();
    $("welcome-screen").classList.remove("hidden");
    hideAllSetups();
    if (mode === '1v1') {
        $("setup-1v1").classList.remove("hidden");
        $("current-mode-tag").textContent = "⚔️ MODO 1v1";
    } else {
        $("setup-2v2").classList.remove("hidden");
        $("current-mode-tag").textContent = "🛡️⚔️🛡️ MODO 2v2";
    }
    const p1 = mode === '1v1' ? $("setup1v1-p1") : $("setup2v2-p1");
    if (appState.currentUser && p1) p1.value = appState.currentUser;
    // Selector de categoría (temática del tablero) para la partida local.
    renderCategoryPicker("category-picker-local", true, pickCategoryLocal);
}

function goToLobby() {
    $("end-modal").classList.add("hidden");
    // Modo online: cierra la sala en la base de datos antes de volver al lobby.
    if (appState.online) { onlineGoToLobby(); return; }
    enterLobby("play");
}

// ---------------- SALAS ----------------
// Escucha cambios en salas/jugadores y refresca la lista del lobby en tiempo real.
async function subscribeLobby() {
    clearSubscriptions();
    try {
        const unsubRooms = await pb.collection('rooms').subscribe('*', () => renderRoomsList());
        const unsubPlayers = await pb.collection('room_players').subscribe('*', () => renderRoomsList());
        unsubscribers.push(unsubRooms, unsubPlayers);
    } catch (e) { /* sin conexión realtime */ }
}

// Filtro activo en la lista de salas: 'all' | 'public' | 'private'.
let roomFilter = 'all';

function setRoomFilter(f) {
    roomFilter = f;
    document.querySelectorAll('.filter-chip').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === f);
    });
    renderRoomsList();
}

async function renderRoomsList() {
    const list = $("rooms-list");
    if (!list) return;
    try {
        // requestKey: null desactiva la auto-cancelación del SDK (varias recargas
        // por realtime no deben abortarse entre sí). @rowid = orden de creación.
        const rooms = await pb.collection('rooms').getFullList({ filter: 'status="waiting"', sort: '-@rowid' }, { requestKey: null });

        // El buscador por nombre y el filtro públicas/privadas se aplican aquí.
        const q = (($("room-search") && $("room-search").value) || '').trim().toLowerCase();
        const filtered = rooms.filter(r => {
            if (roomFilter === 'public' && r.password) return false;
            if (roomFilter === 'private' && !r.password) return false;
            if (q && String(r.name || '').toLowerCase().indexOf(q) === -1) return false;
            return true;
        });

        if (filtered.length === 0) {
            list.innerHTML = '<div class="rooms-empty">'
                + ((q || roomFilter !== 'all')
                    ? 'No hay salas que coincidan con tu búsqueda.'
                    : 'No hay salas disponibles. ¡Crea una!')
                + '</div>';
            return;
        }

        const players = await pb.collection('room_players').getFullList(undefined, { requestKey: null });
        list.innerHTML = filtered.map(r => {
            const maxPlayers = r.mode === '1v1' ? 2 : 4;
            const count = players.filter(p => p.room === r.id).length;
            return `
        <div class="room-item">
            <div class="room-info">
                <span class="room-lock">${r.password ? '🔒' : '🔓'}</span>
                <span class="room-name">${r.name}</span>
                <span class="room-mode-badge mode-${r.mode}">${r.mode.toUpperCase()}</span>
                <span class="room-host">Creador: ${r.hostName}</span>
            </div>
            <div class="room-meta">
                <span class="room-players">👥 ${count}/${maxPlayers}</span>
                <button class="btn btn-primary btn-small" onclick="tryJoinRoom('${r.code}')">UNIRSE</button>
            </div>
        </div>`;
        }).join('');
    } catch (e) {
        list.innerHTML = '<div class="rooms-empty">Error al cargar salas</div>';
    }
}

function openCreateRoomModal() {
    $("room-name").value = appState.currentUser ? `Sala de ${appState.currentUser}` : '';
    $("room-mode").value = appState.gameMode || '1v1';
    $("room-password").value = '';
    $("create-room-modal").classList.remove("hidden");
}
function closeCreateRoomModal() { $("create-room-modal").classList.add("hidden"); }

async function createRoom() {
    const name = $("room-name").value.trim() || "Sala Sin Nombre";
    const mode = $("room-mode").value;
    const password = $("room-password").value;

    try {
        // Genera un código único (reintenta si ya existe)
        let code;
        for (let i = 0; i < 20; i++) {
            code = generateRoomCode();
            try {
                await pb.collection('rooms').getFirstListItem(`code="${code}"`);
            } catch (e) {
                break; // el código no existe -> disponible
            }
        }

        const user = pb.authStore.record;
        const room = await pb.collection('rooms').create({
            code, name, mode, password,
            hostId: user.id, hostName: user.username, status: 'waiting',
            category: currentCategoryId
        });
        await pb.collection('room_players').create({
            room: room.id, user: user.id, username: user.username,
            slot: 1, team: 'blue', isHost: true
        });

        appState.currentRoom = room.id;
        appState.slotAssignment = 1;
        closeCreateRoomModal();
        await enterWaitingRoom(room);
    } catch (e) {
        alert("No se pudo crear la sala: " + (e?.response?.message || e.message));
    }
}

async function tryJoinRoom(code) {
    let room;
    try { room = await getRoomByCode(code); }
    catch (e) { return alert("Sala no encontrada"); }

    const players = await getRoomPlayers(room.id);
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    if (players.length >= maxPlayers) return alert("La sala está llena");

    if (room.password) {
        $("join-room-name").textContent = `Sala: ${room.name}`;
        $("join-room-password").value = '';
        $("join-room-message").classList.add("hidden");
        $("join-room-modal").dataset.code = code;
        $("join-room-modal").classList.remove("hidden");
    } else {
        await joinRoom(code);
    }
}

function closeJoinRoomModal() { $("join-room-modal").classList.add("hidden"); }

async function confirmJoinRoom() {
    const code = $("join-room-modal").dataset.code;
    const password = $("join-room-password").value;
    let room;
    try { room = await getRoomByCode(code); } catch (e) { return; }
    if (room.password !== password) {
        return showAuthMessage($("join-room-message"), "❌ Contraseña incorrecta");
    }
    closeJoinRoomModal();
    await joinRoom(code);
}

async function joinRoom(code) {
    let room;
    try { room = await getRoomByCode(code); } catch (e) { return; }

    const players = await getRoomPlayers(room.id);
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    const user = pb.authStore.record;

    let me = players.find(p => p.user === user.id);
    if (!me) {
        if (players.length >= maxPlayers) return alert("La sala está llena");
        const takenSlots = players.map(p => p.slot);
        let newSlot = 1;
        for (let i = 1; i <= maxPlayers; i++) {
            if (!takenSlots.includes(i)) { newSlot = i; break; }
        }
        const team = room.mode === '2v2' ? (newSlot <= 2 ? 'blue' : 'red') : (newSlot === 1 ? 'blue' : 'red');
        me = await pb.collection('room_players').create({
            room: room.id, user: user.id, username: user.username,
            slot: newSlot, team, isHost: false
        });
    }

    appState.currentRoom = room.id;
    appState.slotAssignment = me.slot;
    await enterWaitingRoom(room);
}

async function enterWaitingRoom(room) {
    hideAllScreens();
    $("waiting-room-screen").classList.remove("hidden");
    armBackGuard();   // intercepta el botón "atrás" del teléfono mientras estás en la sala
    hideAllTeamSections();
    appState.gameMode = room.mode;
    gameState.mode = room.mode;
    // La categoría viene de la sala (la fija el anfitrión y la comparten todos).
    setCategory(room.category || 'smash');

    if (room.mode === '1v1') $("teams-section-1v1").classList.remove("hidden");
    else $("teams-section-2v2").classList.remove("hidden");

    $("waiting-room-title").textContent = `🏰 ${room.name}`;
    $("room-code-display").textContent = room.code;

    await subscribeWaitingRoom(room.id);
    await renderWaitingSlots();
}

// Escucha en tiempo real los cambios de jugadores/sala de la sala actual.
async function subscribeWaitingRoom(roomId) {
    clearSubscriptions();
    try {
        const unsubPlayers = await pb.collection('room_players').subscribe('*', () => renderWaitingSlots(), { filter: `room="${roomId}"` });
        const unsubRoom = await pb.collection('rooms').subscribe('*', (e) => {
            if (e.record.id !== roomId) return;
            if (e.action === 'delete') {
                appState.currentRoom = null;
                alert("La sala fue cerrada");
                enterLobby();
            } else if (e.record.status === 'playing') {
                onRoomStarted(e.record);
            } else if (e.record.category && e.record.category !== currentCategoryId) {
                // El anfitrión cambió la categoría: la aplicamos y repintamos.
                setCategory(e.record.category);
                renderWaitingSlots();
            }
        }, { filter: `id="${roomId}"` });
        unsubscribers.push(unsubPlayers, unsubRoom);
    } catch (e) { /* sin conexión realtime */ }
}

async function renderWaitingSlots() {
    const roomId = appState.currentRoom;
    if (!roomId) return;
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(roomId);
        players = await getRoomPlayers(roomId);
    } catch (e) { return; }

    const maxSlots = room.mode === '1v1' ? 2 : 4;
    const prefix = room.mode === '1v1' ? 'w1v1' : 'w2v2';
    for (let i = 1; i <= maxSlots; i++) {
        const slot = $(prefix + "-slot-" + i);
        if (!slot) continue;
        const player = players.find(p => p.slot === i);
        if (player) {
            slot.className = "player-slot filled" + (player.isHost ? " host" : "");
            slot.innerHTML = `
                <span class="slot-player-name">${player.username}</span>
                ${player.isHost ? '<span class="slot-player-tag">👑 ANFITRIÓN</span>' : ''}
            `;
        } else {
            slot.className = "player-slot empty";
            slot.innerHTML = '<span class="slot-empty-text">Esperando...</span>';
        }
    }

    const total = players.length;
    $("waiting-players-count").textContent = `Jugadores: ${total} / ${maxSlots}`;

    // Solo el anfitrión puede empezar. La comprobación de que estén todos los
    // jugadores la hace startRoomGame con datos frescos, para no depender
    // únicamente del realtime (que puede tardar o fallar en algunos navegadores).
    const me = players.find(p => p.user === pb.authStore.record?.id);
    const isHost = !!me?.isHost;
    const startBtn = $("btn-start-game");
    startBtn.disabled = !isHost;
    startBtn.textContent = isHost ? "🚀 EMPEZAR PARTIDA" : "⏳ ESPERANDO AL ANFITRIÓN";
    $("btn-swap-team").style.display = room.mode === '2v2' ? 'inline-block' : 'none';

    // Categoría de la sala: la fija el anfitrión y el resto la ve bloqueada.
    if (room.category && room.category !== currentCategoryId) setCategory(room.category);
    renderCategoryPicker("category-picker-room", isHost, pickCategoryRoom);
    $("category-room-hint").textContent = isHost
        ? "🎲 Eres el anfitrión: eliges la categoría para todos los jugadores."
        : "🎲 El anfitrión define la categoría. Se sincroniza automáticamente.";
}

function copyRoomCode() {
    const code = $("room-code-display").textContent;
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.querySelector('.btn-copy');
        const orig = btn.textContent;
        btn.textContent = '✅';
        setTimeout(() => btn.textContent = orig, 1500);
    }).catch(() => alert("Código: " + code));
}

async function swapTeam() {
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(appState.currentRoom);
        players = await getRoomPlayers(appState.currentRoom);
    } catch (e) { return; }
    if (room.mode !== '2v2') return;

    const me = players.find(p => p.user === pb.authStore.record.id);
    if (!me) return;

    const map = { 1: 3, 2: 4, 3: 1, 4: 2 };
    const targetSlot = map[me.slot];
    const teamFor = (slot) => slot <= 2 ? 'blue' : 'red';
    const other = players.find(p => p.slot === targetSlot);

    try {
        if (other) await pb.collection('room_players').update(other.id, { slot: me.slot, team: teamFor(me.slot) });
        await pb.collection('room_players').update(me.id, { slot: targetSlot, team: teamFor(targetSlot) });
        appState.slotAssignment = targetSlot;
    } catch (e) {
        alert("No se pudo cambiar de equipo");
    }
}

// ---------------- CONFIRMAR SALIDA (botón atrás del teléfono) ----------------
// Acción que se ejecuta si el usuario confirma "Salir" en el modal.
let exitConfirmAction = null;
// Evita empujar varias veces el estado "guardián" en el historial.
let backGuardArmed = false;

// Guarda un estado extra en el historial para poder interceptar el botón "atrás".
function armBackGuard() {
    if (backGuardArmed) return;
    backGuardArmed = true;
    try { history.pushState({ backGuard: true }, ""); } catch (e) { }
}
function releaseBackGuard() {
    backGuardArmed = false;
}

// ¿Estamos en una pantalla donde salir debe pedir confirmación?
function backGuardAction() {
    const wr = $("waiting-room-screen");
    if (wr && !wr.classList.contains("hidden")) return doLeaveWaitingRoom;

    const imp = $("impostor-screen");
    if (imp && !imp.classList.contains("hidden")) return exitImpostorGame;

    // Partida de "Adivina Quién" (local u online): el tablero en juego.
    const gs = $("game-screen");
    if (gs && !gs.classList.contains("hidden")) return exitGameToLobby;

    return null;
}

function openExitConfirm(action) {
    exitConfirmAction = action || null;
    const m = $("exit-confirm-modal");
    if (m) m.classList.remove("hidden");
}

function closeExitConfirm() {
    const m = $("exit-confirm-modal");
    if (m) m.classList.add("hidden");
    exitConfirmAction = null;
}

// Botón "Salir": ejecuta la acción guardada.
function exitConfirmLeave() {
    const action = exitConfirmAction;
    closeExitConfirm();
    if (typeof action === "function") action();
}

// Botón "Cancelar": cierra el modal sin salir.
function exitConfirmCancel() {
    closeExitConfirm();
}

// Salir del juego del Impostor (vuelve al inicio, igual que su botón "Salir").
function exitImpostorGame() {
    releaseBackGuard();
    showHome();
}

// Salir de una partida de "Adivina Quién" (local u online): vuelve al lobby.
function exitGameToLobby() {
    releaseBackGuard();
    goToLobby();
}

// Botón "atrás" del teléfono/navegador: si estamos en una sala o en el juego
// del Impostor, NO salimos; mostramos la confirmación.
window.addEventListener("popstate", function () {
    const action = backGuardAction();
    if (!action) return;
    backGuardArmed = false;   // vuelve a armar el guardián para la próxima pulsación
    armBackGuard();
    openExitConfirm(action);
});

async function leaveWaitingRoom() {
    openExitConfirm(doLeaveWaitingRoom);
}

async function doLeaveWaitingRoom() {
    releaseBackGuard();
    const roomId = appState.currentRoom;
    clearSubscriptions();  // deja de escuchar la sala antes de modificarla
    try {
        const players = await getRoomPlayers(roomId);
        const me = players.find(p => p.user === pb.authStore.record.id);
        // Si el anfitrión sale, se cierra la sala para todos (cascade elimina
        // jugadores y estado de partida).
        if (me && me.isHost) {
            await pb.collection('rooms').delete(roomId);
        } else {
            if (me) await pb.collection('room_players').delete(me.id);
            const remaining = players.filter(p => p.id !== (me && me.id));
            if (remaining.length === 0) {
                await pb.collection('rooms').delete(roomId);
            } else if (!remaining.some(p => p.isHost)) {
                await pb.collection('room_players').update(remaining[0].id, { isHost: true });
            }
        }
    } catch (e) { }
    appState.currentRoom = null;
    await enterLobby();
}

async function startRoomGame() {
    let room, players;
    try {
        room = await pb.collection('rooms').getOne(appState.currentRoom);
        players = await getRoomPlayers(appState.currentRoom);
    } catch (e) { return; }

    const me = players.find(p => p.user === pb.authStore.record.id);
    if (!me || !me.isHost) return alert("Solo el anfitrión puede empezar");
    const maxPlayers = room.mode === '1v1' ? 2 : 4;
    if (players.length < maxPlayers) return alert("Faltan jugadores");

    // Al cambiar el estado, todos los clientes (incluido el anfitrión) reciben el evento realtime.
    await pb.collection('rooms').update(room.id, { status: 'playing' });
}

// ================================================================
// MOTOR DE JUEGO ONLINE (cada jugador desde su propio dispositivo)
// ----------------------------------------------------------------
// Los secretos y tableros de cada jugador se guardan en "room_players".
// El turno, la ronda y la fase se guardan en "game_states".
// Todos los cambios se propagan por realtime a los demás dispositivos.
// ================================================================

// Se ejecuta en CADA dispositivo cuando la sala pasa a "playing".
async function onRoomStarted(room) {
    const players = await getRoomPlayers(room.id);
    const me = players.find(p => p.user === pb.authStore.record.id);
    if (!me) return alert("No estás en esta sala");

    appState.online = true;
    appState.myPlayerId = me.id;
    appState.slotAssignment = me.slot;
    appState.isHost = me.isHost;
    appState.endShown = false;

    // La categoría elegida en la sala se aplica antes de dibujar el tablero.
    setCategory(room.category || 'smash');

    clearSubscriptions();
    await subscribeGame(room.id);

    // El anfitrión crea el estado inicial de la partida (una sola vez).
    if (me.isHost) {
        const exists = await fetchGameState();
        if (!exists) {
            try {
                await pb.collection('game_states').create({
                    room: room.id, currentPlayer: 1, round: 1, phase: 'selectSecret', winnerSlot: 0
                });
            } catch (e) { }
        }
    }

    // Fotos de perfil de los jugadores (para la pantalla de espera).
    await loadProfileAvatars();

    // Espera/recupera el estado y dibuja la pantalla que corresponda.
    refreshGameState(15);
}

// Suscribe a los cambios de la partida (estado + jugadores + sala).
async function subscribeGame(roomId) {
    try {
        const unsubState = await pb.collection('game_states').subscribe('*', (e) => {
            if (e.record.room !== roomId) return;
            gameData = e.record;
            renderGameByState();
        }, { filter: `room="${roomId}"` });
        const unsubPlayers = await pb.collection('room_players').subscribe('*', (e) => {
            if (e.record.room !== roomId) return;
            renderGameByState();
        }, { filter: `room="${roomId}"` });
        // Si el anfitrión cierra la sala, todos los demás vuelven al lobby.
        const unsubRoom = await pb.collection('rooms').subscribe('*', (e) => {
            if (e.record.id !== roomId || e.action !== 'delete') return;
            appState.online = false;
            appState.currentRoom = null;
            appState.myPlayerId = null;
            appState.isHost = false;
            appState.endShown = false;
            gameData = null;
            clearSubscriptions();
            alert("El anfitrión cerró la sala");
            enterLobby();
        }, { filter: `id="${roomId}"` });
        unsubscribers.push(unsubState, unsubPlayers, unsubRoom);
    } catch (e) { /* sin conexión realtime */ }
}

// Trae el estado actual de la partida desde la base de datos.
async function fetchGameState() {
    try {
        const list = await pb.collection('game_states').getFullList({ filter: `room="${appState.currentRoom}"` });
        if (list.length) { gameData = list[0]; return true; }
    } catch (e) { }
    return false;
}

// Reintenta obtener el estado (por si el anfitrión tarda en crearlo).
async function refreshGameState(retries) {
    const ok = await fetchGameState();
    if (ok) { renderGameByState(); return; }
    if (retries > 0) setTimeout(() => refreshGameState(retries - 1), 500);
}

// Copia los datos de los jugadores de la sala al estado local de render.
function syncPlayers(players) {
    getPlayersList().forEach(slot => {
        const p = players.find(x => x.slot === slot);
        gameState['p' + slot + 'Name'] = p ? p.username : ('Jugador ' + slot);
        gameState['p' + slot + 'Secret'] = p ? (p.secret || '') : '';
        gameState['p' + slot + 'Board'] = p ? (p.board || []) : [];
        // Confirmación de eliminación por jugador (2v2: los dos deben confirmar).
        gameState['p' + slot + 'Confirmed'] = p ? !!p.elimConfirmed : false;
        gameState['p' + slot + 'Pending'] = p ? (p.elimPending || []) : [];
    });
}

// Pantalla que debe ver MI dispositivo según el estado de la partida.
async function renderGameByState() {
    if (!appState.online || !gameData) return;
    const players = await getRoomPlayers(appState.currentRoom);
    syncPlayers(players);

    if (gameData.phase !== 'finished') {
        appState.endShown = false;
        $("end-modal").classList.add("hidden");
    }

    if (gameData.phase === 'finished') {
        showOnlineEnd(gameData);
        return;
    }

    gameState.round = gameData.round;
    // En 2v2 es "mi turno" si es el turno de MI equipo (compartido).
    const myTurn = teamSlotsOf(appState.slotAssignment).includes(gameData.currentPlayer);

    if (!myTurn) {
        // Mientras juega el rival: durante la elección de secretos ocultamos el
        // tablero (privacidad); en el resto de fases ambos ven su propio tablero.
        if (gameData.phase === 'selectSecret') {
            showOnlineSecretWaiting(gameData.currentPlayer);
        } else {
            showOnlineWaiting(gameData.currentPlayer);
        }
        return;
    }

    // Es MI turno en MI dispositivo
    gameState.currentPlayer = appState.slotAssignment;

    if (gameData.phase === 'selectSecret') {
        gameState.selectedForElimination = [];
        openOnlineSecretSelection();
    } else if (gameData.phase === 'eliminate') {
        // Solo reinicio mi selección al empezar un turno de eliminación NUEVO: así,
        // un evento realtime del compañero no me borra lo que ya marqué.
        const elimKey = gameData.currentPlayer + '-' + gameData.round;
        if (appState.elimKey !== elimKey) {
            appState.elimKey = elimKey;
            gameState.selectedForElimination = [];
        }
        hideResponseMessage();
        startTurnEliminatePhase();
        // En 2v2: si ya confirmé pero mi compañero todavía no, muestro el aviso de espera.
        if (gameState.mode === '2v2' && gameState['p' + appState.slotAssignment + 'Confirmed'] && !teamAllConfirmed()) {
            showResponseMessage("⏳ Ya confirmaste. Esperando que tu compañero también confirme…");
        }
    } else if (gameData.phase === 'guess') {
        gameState.selectedForElimination = [];
        hideResponseMessage();
        startTurnGuessPhase();
    }
}

// Pantalla de espera mientras juega otro jugador: mostramos MI tablero en modo
// solo lectura para poder seguir la partida (sin botones ni clics).
function showOnlineWaiting(slot) {
    gameState.currentPlayer = appState.slotAssignment;
    gameState.selectedForElimination = [];

    hideAllScreens();
    $("game-screen").classList.remove("hidden");
    armBackGuard();                                         // el botón "atrás" pedirá confirmación
    hideAllPhases();                                        // sin acciones interactivas
    renderHeader();
    renderCornerCharacter();
    renderBoardForPlayer(appState.slotAssignment, false);   // sin modo eliminación => sin clics

    // La cabecera indica de quién es el turno real (el rival / su equipo).
    const team = getPlayerTeam(slot);
    const who = gameState.mode === '2v2' ? teamDisplay(team) : getPlayerName(slot);
    $("turn-label").textContent = `TURNO DE ${who}`;
    $("turn-label").className = "turn-label " + (team || (slot === 1 ? 'team-blue' : 'team-red'));

    showResponseMessage(`⏳ Turno de ${who}. Espera a que juegue…`);
}

// Pantalla de espera durante la elección de personajes secretos (sin tablero).
function showOnlineSecretWaiting(slot) {
    paintPassAvatar(slot);
    $("pass-title").textContent = `⏳ ${getPlayerName(slot)} elige su personaje secreto`;
    $("pass-subtitle").textContent = "Espera tu turno…";

    const hint = $("pass-hint");
    if (hint) { hint.textContent = "🎮 Cada jugador juega desde su propio dispositivo"; hint.classList.remove("hidden"); }
    const btn = $("pass-continue-btn");
    if (btn) btn.style.display = "none";

    hideAllScreens();
    $("pass-screen").classList.remove("hidden");
}

// Fase de elección de personaje secreto (en mi dispositivo).
function openOnlineSecretSelection() {
    const mySlot = appState.slotAssignment;
    const myPick = gameState['p' + mySlot + 'Secret'] || '';

    if (gameState.mode === '2v2') {
        // En 2v2 el equipo comparte secreto: los DOS deben elegir el MISMO personaje.
        const partner = teamSlotsOf(mySlot).find(s => s !== mySlot);
        const partnerPick = gameState['p' + partner + 'Secret'] || '';
        $("sel-title").textContent = `🎯 ${teamDisplay(getPlayerTeam(mySlot))} - Elijan juntos su PERSONAJE SECRETO`;
        let info = `Los dos deben hacer clic en el MISMO personaje. ${getPlayerName(partner)} eligió: ${partnerPick || '— (aún no)'}.`;
        if (myPick) info += ` Tú elegiste: ${myPick}. Nadie más debe ver tu pantalla 👀`;
        $("sel-info").textContent = info;
    } else {
        $("sel-title").textContent = `🎯 ${getPlayerName(mySlot)} - Elige tu PERSONAJE SECRETO`;
        $("sel-info").textContent = "Haz clic en TU personaje. Nadie más debe ver tu pantalla 👀";
    }

    const grid = $("selection-grid");
    grid.innerHTML = "";
    $("sel-count").textContent = characters.length;
    characters.forEach(c => {
        const card = createCardElement(c, false);
        card.onclick = () => confirmMySecret(c.name);
        grid.appendChild(card);
    });

    hideAllScreens();
    $("selection-screen").classList.remove("hidden");
}

async function confirmMySecret(name) {
    try {
        const data = { secret: name };
        // En 1v1 cada quien tiene su propio tablero; en 2v2 el tablero del equipo
        // se fija cuando los dos coinciden (ver advanceSecretSelection).
        if (gameState.mode !== '2v2') data.board = characters.map(c => c.name);
        await pb.collection('room_players').update(appState.myPlayerId, data);
        await advanceSecretSelection();
    } catch (e) {
        alert("No se pudo guardar tu personaje secreto");
    }
}

// Pasa la elección al siguiente equipo/jugador; si ya eligieron todos, empieza el juego.
async function advanceSecretSelection() {
    const players = await getRoomPlayers(appState.currentRoom);

    if (gameState.mode === '2v2') {
        const teams = [[1, 2], [3, 4]];
        // El equipo tiene secreto cuando sus DOS jugadores eligieron lo MISMO.
        const agreed = (t) => {
            const a = (players.find(p => p.slot === t[0])?.secret) || '';
            const b = (players.find(p => p.slot === t[1])?.secret) || '';
            return (a && b && a === b) ? a : null;
        };
        const missing = teams.find(t => !agreed(t));
        if (missing) {
            // Algún equipo aún no coincide: mantenemos la fase en ese equipo.
            await pb.collection('game_states').update(gameData.id, { phase: 'selectSecret', currentPlayer: missing[0] });
            return;
        }
        // Todos coincidieron: fijamos el secreto compartido y el tablero del equipo.
        const board = characters.map(c => c.name);
        for (const t of teams) {
            const secret = agreed(t);
            await Promise.all(players.filter(p => t.includes(p.slot))
                .map(p => pb.collection('room_players').update(p.id, { secret, board })));
        }
        await pb.collection('game_states').update(gameData.id, { phase: 'eliminate', currentPlayer: 1, round: 1 });
        return;
    }

    // 1v1: cada jugador elige su propio secreto.
    const next = getPlayersList().find(slot => {
        const p = players.find(x => x.slot === slot);
        return !p || !p.secret;
    });
    if (next) {
        await pb.collection('game_states').update(gameData.id, { phase: 'selectSecret', currentPlayer: next });
    } else {
        await pb.collection('game_states').update(gameData.id, { phase: 'eliminate', currentPlayer: 1, round: 1 });
    }
}

// Devuelve los slots del equipo rival.
function rivalSlots(slot) {
    if (gameState.mode === '2v2') return slot <= 2 ? [3, 4] : [1, 2];
    return [slot === 1 ? 2 : 1];
}

// Termina el turno de mi equipo/jugador y pasa al siguiente.
async function onlineFinishTurn() {
    const order = turnOrder();                                 // 2v2: [1,3] | 1v1: [1,2]
    const myCap = teamCaptainSlot(appState.slotAssignment);
    const curIdx = order.indexOf(myCap);
    const next = order[(curIdx + 1) % order.length];
    let round = gameData.round;
    if (next === 1) round++;                                   // vuelve a empezar el equipo azul -> nueva ronda
    await pb.collection('game_states').update(gameData.id, {
        currentPlayer: next, round, phase: 'eliminate'
    });
}

// Intento de adivinanza (online).
async function onlineMakeGuess(guessedChar) {
    const players = await getRoomPlayers(appState.currentRoom);
    const rivals = rivalSlots(appState.slotAssignment);
    const rivalSecrets = players.filter(p => rivals.includes(p.slot)).map(p => p.secret);
    const hit = rivalSecrets.includes(guessedChar);

    if (hit) {
        await pb.collection('game_states').update(gameData.id, {
            phase: 'finished', winnerSlot: appState.slotAssignment
        });
    } else {
        showResponseMessage(`❌ ¡Fallaste! El personaje del rival NO era ${guessedChar}. Sigue intentando.`);
        setTimeout(() => { hideResponseMessage(); onlineFinishTurn(); }, 2200);
    }
}

// Pantalla final compartida por todos los dispositivos.
async function showOnlineEnd(gs) {
    if (appState.endShown) { $("end-modal").classList.remove("hidden"); return; }
    appState.endShown = true;

    const winnerSlot = gs.winnerSlot;
    const winnerName = gameState['p' + winnerSlot + 'Name'] || '—';
    const winTeam = getPlayerTeam(winnerSlot);

    hideAllEndChars();
    if (gameState.mode === '2v2') {
        $("end-chars-2v2").classList.remove("hidden");
        $("end-title").textContent = `🏆 ¡GANADORES: ${winTeam === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO'}!`;
        $("end-subtitle").textContent = `${winnerName} adivinó el personaje secreto del equipo rival.`;
        ["p1", "p2", "p3", "p4"].forEach(pref => {
            const char = getCharByName(gameState[pref + 'Secret']);
            if (char) {
                $("e2v2-" + pref + "-char").innerHTML = createCardHTML(char, false);
                $("e2v2-" + pref + "-name").textContent = `${gameState[pref + 'Secret']} — ${gameState[pref + 'Name']}`;
            }
        });
    } else {
        $("end-chars-1v1").classList.remove("hidden");
        $("end-title").textContent = `🏆 ¡GANADOR: ${winnerName}!`;
        $("end-subtitle").textContent = `${winnerName} adivinó el personaje secreto del rival.`;
        const p1Char = getCharByName(gameState.p1Secret);
        const p2Char = getCharByName(gameState.p2Secret);
        if (p1Char) $("e1v1-p1-char").innerHTML = createCardHTML(p1Char, false);
        if (p2Char) $("e1v1-p2-char").innerHTML = createCardHTML(p2Char, false);
        $("e1v1-p1-name").textContent = `${gameState.p1Secret} — ${gameState.p1Name}`;
        $("e1v1-p2-name").textContent = `${gameState.p2Secret} — ${gameState.p2Name}`;
    }

    $("end-icon").textContent = "🏆";

    // Estadísticas del jugador logueado
    const iWon = gameState.mode === '2v2'
        ? (getPlayerTeam(appState.slotAssignment) === winTeam)
        : (appState.slotAssignment === winnerSlot);
    const rec = pb.authStore.record;
    if (rec) {
        const stats = { wins: rec.wins || 0, losses: rec.losses || 0, games: (rec.games || 0) + 1 };
        if (iWon) stats.wins++; else stats.losses++;
        try {
            const updated = await pb.collection('users').update(rec.id, stats);
            pb.authStore.save(pb.authStore.token, updated);
        } catch (e) { }
    }

    let statsHTML = `<div class="stat-row"><span>🌀 Rondas totales:</span><strong>${gs.round}</strong></div>`;
    getPlayersList().forEach(slot => {
        const icon = gameState.mode === '2v2' ? (getPlayerTeam(slot) === 'blue' ? '🔵' : '🔴') : (slot === 1 ? '🔵' : '🔴');
        statsHTML += `<div class="stat-row"><span>${icon} ${gameState['p' + slot + 'Name']} le quedaban:</span><strong>${(gameState['p' + slot + 'Board'] || []).length} personajes</strong></div>`;
    });
    $("end-stats").innerHTML = statsHTML;

    $("end-modal").classList.remove("hidden");
}

// Reinicia la partida online (solo el anfitrión).
async function onlineRematch() {
    if (!appState.isHost) return alert("Solo el anfitrión puede iniciar la revancha");
    try {
        const players = await getRoomPlayers(appState.currentRoom);
        await Promise.all(players.map(p =>
            pb.collection('room_players').update(p.id, { secret: '', board: [] })
        ));
        await pb.collection('game_states').update(gameData.id, {
            currentPlayer: 1, round: 1, phase: 'selectSecret', winnerSlot: 0
        });
    } catch (e) { }
}

// Salir de la partida online y volver al lobby.
async function onlineGoToLobby() {
    const roomId = appState.currentRoom;
    appState.online = false;
    appState.currentRoom = null;
    appState.myPlayerId = null;
    appState.isHost = false;
    appState.endShown = false;
    gameData = null;
    clearSubscriptions();
    if (roomId) { try { await pb.collection('rooms').delete(roomId); } catch (e) { } }
    await enterLobby("play");
}

// ---------------- INICIO CONFIGURACIÓN ----------------
function startSetup() {
    if (gameState.mode === '1v1') {
        let p1 = $("setup1v1-p1").value.trim() || "Jugador 1";
        let p2 = $("setup1v1-p2").value.trim() || "Jugador 2";
        gameState.p1Name = p1;
        gameState.p2Name = p2;
    } else {
        let p1 = $("setup2v2-p1").value.trim() || "Jugador 1";
        let p2 = $("setup2v2-p2").value.trim() || "Jugador 2";
        let p3 = $("setup2v2-p3").value.trim() || "Jugador 3";
        let p4 = $("setup2v2-p4").value.trim() || "Jugador 4";
        gameState.p1Name = p1;
        gameState.p2Name = p2;
        gameState.p3Name = p3;
        gameState.p4Name = p4;
    }
    startSetupCommon();
}

function startSetupCommon() {
    const players = getPlayersList();
    players.forEach(p => {
        setPlayerBoard(p, characters.map(c => c.name));
    });
    gameState.round = 1;
    gameState.selectionOrder = players;
    gameState.selectionIndex = 0;

    const first = gameState.selectionOrder[0];
    openPassScreen(first, { action: "selectSecret", player: first });
}

// ---------------- PANTALLA DE PRIVACIDAD ----------------
function openPassScreen(playerNumber, target) {
    gameState.passTarget = target;
    const team = getPlayerTeam(playerNumber);
    let avatar, color;
    if (gameState.mode === '2v2') {
        avatar = team === 'blue' ? '🔵' : '🔴';
        color = team;
    } else {
        avatar = playerNumber === 1 ? '🔵' : '🔴';
        color = playerNumber === 1 ? 'team-blue' : 'team-red';
    }
    $("pass-avatar").textContent = avatar;
    $("pass-title").textContent = `Turno de ${getPlayerName(playerNumber)}`;
    $("pass-subtitle").textContent = `Pasa la computadora a ${getPlayerName(playerNumber)}`;
    hideAllScreens();
    $("pass-screen").classList.remove("hidden");
}

function dismissPass() {
    const target = gameState.passTarget;
    if (!target) return;
    gameState.passTarget = null;

    switch (target.action) {
        case "selectSecret":
            openSelection(target.player, "secret");
            break;
        case "startMyTurn":
            gameState.currentPlayer = target.player;
            gameState.selectedForElimination = [];
            startTurnEliminatePhase();
            break;
    }
}

// ---------------- SELECCIÓN DE PERSONAJE SECRETO ----------------
function openSelection(player, type) {
    const team = getPlayerTeam(player);
    const teamStr = gameState.mode === '2v2' ? ` (${team === 'blue' ? '🔵 Equipo Azul' : '🔴 Equipo Rojo'})` : '';
    gameState.selectionStep = type;
    $("sel-title").textContent = `🎯 ${getPlayerName(player)}${teamStr} - Elige tu PERSONAJE SECRETO`;
    $("sel-info").textContent = "Haz clic en TU personaje. Los demás NO deben mirar 👀";

    const grid = $("selection-grid");
    grid.innerHTML = "";
    const chars = characters;
    $("sel-count").textContent = chars.length;

    chars.forEach(c => {
        const card = createCardElement(c, false);
        card.onclick = () => selectSecretChar(c.name, card, player);
        grid.appendChild(card);
    });

    hideAllScreens();
    $("selection-screen").classList.remove("hidden");
}

function selectSecretChar(name, card, player) {
    gameState['p' + player + 'Secret'] = name;

    gameState.selectionIndex++;
    if (gameState.selectionIndex < gameState.selectionOrder.length) {
        const next = gameState.selectionOrder[gameState.selectionIndex];
        openPassScreen(next, { action: "selectSecret", player: next });
    } else {
        const firstTurn = gameState.mode === '2v2' ? 1 : 1;
        openPassScreen(firstTurn, { action: "startMyTurn", player: firstTurn });
    }
}

// ============ EL IMPOSTOR (LOCAL / PASAR EL DISPOSITIVO) ============
// Juego local para 2 a 14 personas en un mismo dispositivo. A cada uno se le
// muestra en privado una carta: la mayoría ve la palabra secreta (un personaje
// de la categoría elegida) y los impostores no la conocen. Después se dan
// pistas por turnos, se hace UNA votación (se expulsa a un jugador) y se repite
// el bucle hasta que caiga un impostor o solo queden 2 jugadores (impostor escapa).
const impState = {
    players: 4,
    impostors: 1,
    index: 0,         // índice de reparto actual (0-based)
    word: "",         // palabra secreta (personaje)
    impostorSet: [],  // índices de los impostores
    alive: [],        // índices de los jugadores que siguen en juego
    lastElim: null,   // { idx, wasImpostor, endReason } última expulsión
};

let impCategoryId = 'smash';

// Máximo de impostores permitido (siempre debe quedar al menos 1 con la palabra).
function impMaxImpostors() {
    return Math.max(1, impState.players - 1);
}

function impShowPanel(name) {
    ["setup", "pass", "card", "clues", "vote", "voteresult", "result"].forEach(p => {
        const el = $("imp-panel-" + p);
        if (el) el.classList.add("hidden");
    });
    const el = $("imp-panel-" + name);
    if (el) el.classList.remove("hidden");
}

function renderImpCategoryPicker() {
    const box = $("category-picker-impostor");
    if (!box) return;
    box.innerHTML = "";
    CATEGORIES.forEach(cat => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "category-chip cat-" + cat.id + (cat.id === impCategoryId ? " active" : "");
        chip.innerHTML = `<span class="cat-emoji">${cat.emoji}</span><span class="cat-name">${cat.name}</span>`;
        chip.onclick = () => { impCategoryId = cat.id; renderImpCategoryPicker(); };
        box.appendChild(chip);
    });
}

function updateImpSetupHint() {
    const max = impMaxImpostors();
    if (impState.impostors > max) impState.impostors = max;
    $("imp-players-count").textContent = impState.players;
    $("imp-impostors-count").textContent = impState.impostors;
    $("imp-setup-hint").textContent = `Máximo de impostores: ${max}`;
}

function impChangePlayers(delta) {
    impState.players = Math.min(14, Math.max(2, impState.players + delta));
    updateImpSetupHint();
}

function impChangeImpostors(delta) {
    impState.impostors = Math.min(impMaxImpostors(), Math.max(1, impState.impostors + delta));
    updateImpSetupHint();
}

function openImpostor() {
    hideAllScreens();
    closeProfileMenu();
    showNav("impostor");
    showFooter();
    impState.players = 4;
    impState.impostors = 1;
    updateImpSetupHint();
    renderImpCategoryPicker();
    impShowPanel("setup");
    $("impostor-screen").classList.remove("hidden");
    window.scrollTo(0, 0);
}

function impStart() {
    const cat = categoryById(impCategoryId);
    const pool = cat.characters || [];
    if (!pool.length) { alert("Esa categoría no tiene palabras disponibles."); return; }

    // A partir de aquí empieza el juego: ocultamos la barra superior y el footer.
    hideNav();
    hideFooter();
    armBackGuard();   // el botón "atrás" del teléfono pedirá confirmación durante la partida

    impState.word = pool[Math.floor(Math.random() * pool.length)].name;

    // Asigna los impostores al azar.
    const idx = [...Array(impState.players).keys()];
    for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    impState.impostorSet = idx.slice(0, impState.impostors);
    impState.alive = [...Array(impState.players).keys()];
    impState.lastElim = null;
    impState.index = 0;
    renderImpPass();
}

function renderImpPass() {
    $("imp-pass-title").textContent = `Pásale el dispositivo al Jugador ${impState.index + 1}`;
    $("imp-pass-subtitle").textContent = "Mira tu carta en privado, sin que los demás vean.";
    impShowPanel("pass");
}

function impReveal() {
    const isImp = impState.impostorSet.includes(impState.index);
    $("imp-card-owner").textContent = `Jugador ${impState.index + 1}`;
    if (isImp) {
        $("imp-card-icon").textContent = "🕵️";
        $("imp-card-word").textContent = "IMPOSTOR";
        $("imp-card-msg").textContent = "No conoces la palabra. Escucha las pistas y disimula. 😏";
        $("imp-card").classList.add("is-impostor");
    } else {
        $("imp-card-icon").textContent = "🗝️";
        $("imp-card-word").textContent = impState.word;
        $("imp-card-msg").textContent = "Tu palabra secreta. Da pistas sin decirla.";
        $("imp-card").classList.remove("is-impostor");
    }
    impShowPanel("card");
}

function impNext() {
    impState.index++;
    if (impState.index < impState.players) {
        renderImpPass();
    } else {
        renderImpClues();
    }
}

function renderImpClues() {
    const box = $("imp-order");
    box.innerHTML = "";
    impState.alive.forEach((idx, i) => {
        const row = document.createElement("div");
        row.className = "imp-order-row";
        row.innerHTML = `<span class="imp-order-num">${i + 1}</span> Jugador ${idx + 1}`;
        box.appendChild(row);
    });
    impShowPanel("clues");
}

function impGoVote() {
    renderImpVote();
}

// Una sola votación: el grupo expulsa al jugador elegido.
function renderImpVote() {
    $("imp-vote-title").textContent = "Votación";
    $("imp-vote-subtitle").textContent = `Quedan ${impState.alive.length} jugadores. Elijan a quién expulsar.`;
    const list = $("imp-vote-list");
    list.innerHTML = "";
    impState.alive.forEach(idx => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn-secondary btn-full";
        b.textContent = `Jugador ${idx + 1}`;
        b.onclick = () => impCastVote(idx);
        list.appendChild(b);
    });
    impShowPanel("vote");
}

function impCastVote(target) {
    impState.alive = impState.alive.filter(i => i !== target);
    const wasImpostor = impState.impostorSet.includes(target);
    const impostorsLeft = impState.impostorSet.filter(i => impState.alive.includes(i));
    let endReason = null;
    if (wasImpostor && impostorsLeft.length === 0) endReason = "caught";
    else if (!wasImpostor && impState.alive.length <= 2) endReason = "escaped";
    impState.lastElim = { idx: target, wasImpostor, endReason };
    renderImpVoteResult();
}

// Resumen breve tras la votación: si era o no impostor y qué sigue.
function renderImpVoteResult() {
    const e = impState.lastElim;
    $("imp-vr-owner").textContent = `Jugador ${e.idx + 1} fue expulsado`;
    $("imp-vr-icon").textContent = e.wasImpostor ? "🕵️" : "😇";
    $("imp-vr-title").textContent = e.wasImpostor ? "¡Era un impostor!" : "No era el impostor…";
    if (e.wasImpostor) {
        $("imp-vr-msg").textContent = e.endReason === "caught"
            ? "¡Cayó el último impostor! El grupo ganó. 🎉"
            : "Todavía quedan impostores entre ustedes. 😏";
    } else {
        $("imp-vr-msg").textContent = e.endReason === "escaped"
            ? "Solo quedan 2 jugadores… ya no se puede descubrir al impostor."
            : "El impostor sigue camuflado. ¡Sigan dando pistas y discutan!";
    }
    const btn = $("imp-vr-btn");
    if (e.endReason) {
        btn.textContent = "👀 VER RESULTADO";
        btn.onclick = () => renderImpResult();
    } else {
        btn.textContent = "🗣️ SEGUIR JUGANDO";
        btn.onclick = () => renderImpClues();
    }
    impShowPanel("voteresult");
}

function renderImpResult() {
    const caught = impState.lastElim && impState.lastElim.endReason === "caught";
    const impNames = impState.impostorSet.map(i => `Jugador ${i + 1}`).join(", ");
    $("imp-result-icon").textContent = caught ? "🏆" : "🕵️";
    $("imp-result-title").textContent = caught ? "¡Atrapaste al impostor!" : "El impostor escapó…";
    $("imp-result-sub").textContent = caught
        ? "El grupo descubrió a todos los impostores. ¡Gana el grupo! 🎉"
        : "Solo quedaron 2 jugadores y el impostor nunca fue descubierto. ¡Victoria del impostor! 😈";
    $("imp-result-impostors").innerHTML =
        `<div>🕵️ Impostor${impState.impostorSet.length > 1 ? "es" : ""}: ${impNames}</div>`
        + `<div>🗝️ La palabra era: <strong>${impState.word}</strong></div>`;
    impShowPanel("result");
}

function cancelAndBack() {
    if (confirm("¿Seguro que quieres cancelar y volver?")) {
        if (appState.currentRoom) {
            pb.collection('rooms').getOne(appState.currentRoom)
                .then(room => enterWaitingRoom(room))
                .catch(() => { appState.currentRoom = null; enterLobby(); });
        } else {
            goToLobby();
        }
    }
}

// ---------------- FASE: ELIMINAR PERSONAJES ----------------
function startTurnEliminatePhase() {
    hideAllScreens();
    $("game-screen").classList.remove("hidden");
    armBackGuard();   // el botón "atrás" del teléfono pedirá confirmación durante la partida
    hideAllPhases();
    $("eliminate-phase").classList.remove("hidden");
    // La leyenda de colores solo aplica en 2v2 online (compañero compartiendo tablero).
    const legend = $("elim-legend");
    if (legend) legend.classList.toggle("hidden", !(gameState.mode === '2v2' && appState.online));
    renderHeader();
    renderCornerCharacter();
    renderBoardForPlayer(gameState.currentPlayer, true);
    updateElimCount();
}

function renderHeader() {
    const p = gameState.currentPlayer;
    const team = getPlayerTeam(p);
    const name = getPlayerName(p);

    $("turn-label").textContent = (gameState.mode === '2v2' && appState.online)
        ? `TURNO ${teamDisplay(team)}`
        : `TURNO DE ${name}`;
    $("turn-label").className = "turn-label " + (team || (p === 1 ? 'team-blue' : 'team-red'));
    $("round-label").textContent = `Ronda ${gameState.round}`;
    $("board-owner").textContent = name;

    hideAllScoreboards();
    if (gameState.mode === '1v1') {
        $("scoreboard-1v1").classList.remove("hidden");
        $("sb1v1-p1-label").textContent = gameState.p1Name.slice(0, 8);
        $("sb1v1-p2-label").textContent = gameState.p2Name.slice(0, 8);
        $("sb1v1-p1-remaining").textContent = gameState.p1Board.length;
        $("sb1v1-p2-remaining").textContent = gameState.p2Board.length;
    } else {
        $("scoreboard-2v2").classList.remove("hidden");
        ["p1","p2","p3","p4"].forEach(pref => {
            $("sb2v2-" + pref + "-label").textContent = gameState[pref + "Name"].slice(0, 8);
            $("sb2v2-" + pref + "-remaining").textContent = gameState[pref + "Board"].length;
        });
    }
}

function renderCornerCharacter() {
    const p = gameState.currentPlayer;
    const secret = getPlayerSecret(p);
    const char = getCharByName(secret);
    const corner = $("secret-char-corner");
    const cardEl = $("corner-card");
    const nameEl = $("corner-name");

    if (char) {
        const colorMap = {
            "Rojo": "bg-red", "Azul": "bg-blue", "Verde": "bg-green", "Amarillo": "bg-yellow",
            "Morado": "bg-purple", "Naranja": "bg-orange", "Marrón": "bg-brown", "Rosa": "bg-pink",
            "Blanco": "bg-white", "Negro": "bg-black", "Gris": "bg-gray"
        };
        const bg = colorMap[char.color] || "bg-gray";
        cardEl.innerHTML = `
            <div class="card-emoji">${char.emoji}</div>
            <div class="card-name">${char.name}</div>
        `;
        cardEl.className = "corner-card " + bg;
        nameEl.textContent = char.name;
    } else {
        cardEl.innerHTML = '<span class="corner-placeholder">?</span>';
        cardEl.className = "corner-card";
        nameEl.textContent = "—";
    }
}

function renderBoardForPlayer(playerNum, eliminationMode) {
    const board = getPlayerBoard(playerNum);
    const grid = $("cards-grid");
    grid.innerHTML = "";
    grid.className = "grid cards-grid" + (eliminationMode ? " elim-mode" : "");

    // En 2v2 mostramos también lo que mi COMPAÑERO quiere eliminar (otros marcados).
    const partnerSlot = (gameState.mode === '2v2' && eliminationMode)
        ? teamSlotsOf(appState.slotAssignment).find(s => s !== appState.slotAssignment)
        : null;
    const partnerPending = partnerSlot ? (gameState['p' + partnerSlot + 'Pending'] || []) : [];

    characters.forEach(c => {
        const isAlive = board.includes(c.name);
        const card = createCardElement(c, !isAlive);
        if (eliminationMode && isAlive) {
            card.onclick = () => toggleEliminationSelection(c.name, card);
            if (gameState.selectedForElimination.includes(c.name)) {
                card.classList.add("marked-elim");
            }
            if (partnerPending.includes(c.name)) {
                card.classList.add("marked-partner");
            }
        }
        grid.appendChild(card);
    });
}

// Guarda (con retardo) mi selección de eliminados en el servidor para que mi
// compañero de equipo la vea en su pantalla durante el mismo turno.
function scheduleElimPendingSave() {
    if (gameState.mode !== '2v2' || !appState.online || !appState.myPlayerId) return;
    clearTimeout(elimPendingSaveTimer);
    elimPendingSaveTimer = setTimeout(async () => {
        try {
            await pb.collection('room_players').update(appState.myPlayerId, {
                elimPending: [...gameState.selectedForElimination]
            });
        } catch (e) { }
    }, 350);
}

function toggleEliminationSelection(charName, cardEl) {
    const idx = gameState.selectedForElimination.indexOf(charName);
    if (idx > -1) {
        gameState.selectedForElimination.splice(idx, 1);
        cardEl.classList.remove("marked-elim");
    } else {
        gameState.selectedForElimination.push(charName);
        cardEl.classList.add("marked-elim");
    }
    updateElimCount();
    scheduleElimPendingSave();
}

function updateElimCount() {
    $("elim-count").textContent = gameState.selectedForElimination.length;
}

function clearElimSelection() {
    gameState.selectedForElimination = [];
    document.querySelectorAll(".card.marked-elim").forEach(c => c.classList.remove("marked-elim"));
    updateElimCount();
    scheduleElimPendingSave();
}

function confirmElimination() {
    const count = gameState.selectedForElimination.length;
    if (count === 0) {
        if (!confirm("No has seleccionado ningún personaje para eliminar. ¿Continuar sin eliminar a nadie?")) return;
    } else {
        if (!confirm(`¿Seguro que quieres ELIMINAR ${count} personaje(s) de tu tablero?`)) return;
    }

    // Modo online: guardar mi tablero en la base de datos y pasar a adivinar.
    if (appState.online) { confirmOnlineElimination(count); return; }

    const p = gameState.currentPlayer;
    const board = getPlayerBoard(p);
    const newBoard = board.filter(n => !gameState.selectedForElimination.includes(n));
    setPlayerBoard(p, newBoard);

    gameState.selectedForElimination = [];
    showResponseMessage(`✅ Eliminaste ${count} personaje(s). ${count === 0 ? "" : `Quedan ${getCurrentBoard().length} vivos en tu tablero.`}`);

    setTimeout(() => {
        hideResponseMessage();
        startTurnGuessPhase();
    }, 1800);
}

// Actualiza el tablero compartido de todo el equipo (2v2) o del jugador (1v1).
async function updateTeamBoard(slot, board) {
    const players = await getRoomPlayers(appState.currentRoom);
    const slots = teamSlotsOf(slot);
    await Promise.all(players
        .filter(p => slots.includes(p.slot))
        .map(p => pb.collection('room_players').update(p.id, { board })));
}

async function confirmOnlineElimination(count) {
    const mySlot = appState.slotAssignment;
    // Cancelo cualquier guardado pendiente para no pisar la confirmación.
    clearTimeout(elimPendingSaveTimer);

    // 1v1: cada quien tiene su propio tablero -> se aplica directo.
    if (gameState.mode !== '2v2') {
        const board = gameState['p' + mySlot + 'Board'] || [];
        const newBoard = board.filter(n => !gameState.selectedForElimination.includes(n));
        gameState.selectedForElimination = [];
        try {
            await updateTeamBoard(mySlot, newBoard);
            await pb.collection('game_states').update(gameData.id, { phase: 'guess' });
        } catch (e) { }
        return;
    }

    // 2v2: el equipo comparte tablero. NADIE elimina hasta que los DOS compañeros
    // hayan pulsado "CONFIRMAR ELIMINADOS".
    const selected = [...gameState.selectedForElimination];
    try {
        // Guardo mi selección pendiente y marco mi confirmación.
        await pb.collection('room_players').update(appState.myPlayerId, {
            elimPending: selected,
            elimConfirmed: true
        });

        const players = await getRoomPlayers(appState.currentRoom);
        const mates = players.filter(p => teamSlotsOf(mySlot).includes(p.slot));
        const allConfirmed = mates.length >= 2 && mates.every(p => p.elimConfirmed);

        if (!allConfirmed) {
            // Aún falta mi compañero: no se elimina nada todavía.
            showResponseMessage("⏳ Ya confirmaste tus eliminados. Esperando que tu compañero también confirme…");
            return;
        }

        // Ambos confirmaron: unimos lo que marcó cada uno y lo aplicamos al tablero compartido.
        const toEliminate = new Set();
        mates.forEach(p => (p.elimPending || []).forEach(n => toEliminate.add(n)));
        const board = gameState['p' + mySlot + 'Board'] || [];
        const newBoard = board.filter(n => !toEliminate.has(n));

        await updateTeamBoard(mySlot, newBoard);
        // Limpio las confirmaciones del equipo para el próximo turno.
        await Promise.all(mates.map(p => pb.collection('room_players').update(p.id, {
            elimConfirmed: false, elimPending: []
        })));
        gameState.selectedForElimination = [];
        await pb.collection('game_states').update(gameData.id, { phase: 'guess' });
    } catch (e) { }
}

function showResponseMessage(text) {
    $("response-text").textContent = text;
    $("response-message").classList.remove("hidden");
}
function hideResponseMessage() {
    $("response-message").classList.add("hidden");
}

// ---------------- FASE: ADIVINAR O PASAR TURNO ----------------
function startTurnGuessPhase() {
    hideAllPhases();
    $("guess-phase-entry").classList.remove("hidden");
    renderBoardForPlayer(gameState.currentPlayer, false);
}

function getNextTurn() {
    const order = getNextPlayerOrder();
    const curIdx = order.indexOf(gameState.currentPlayer);
    return order[(curIdx + 1) % order.length];
}

function finishMyTurn() {
    // Modo online: el turno se pasa por la base de datos, no en este dispositivo.
    if (appState.online) { onlineFinishTurn(); return; }

    const prev = gameState.currentPlayer;
    const next = getNextTurn();
    gameState.currentPlayer = next;
    if (gameState.mode === '2v2') {
        if (next === 1 || next === 3) gameState.round++;
    } else {
        if (next === 1) gameState.round++;
    }
    openPassScreen(next, { action: "startMyTurn", player: next });
}

// ---------------- ADIVINAR PERSONAJE ----------------
function openGuessModal() {
    const modal = $("guess-modal");
    const grid = $("guess-grid");
    grid.innerHTML = "";
    const board = getCurrentBoard();
    const team = getPlayerTeam(gameState.currentPlayer);
    const rivalStr = gameState.mode === '2v2' ? (team === 'blue' ? 'Equipo Rojo' : 'Equipo Azul') : 'rival';
    $("guess-modal-hint").textContent = `Haz clic en el personaje del ${rivalStr}. ¡Acierta y gana!`;

    characters.forEach(c => {
        const isAlive = board.includes(c.name);
        const card = createCardElement(c, !isAlive);
        if (isAlive) {
            card.onclick = () => makeGuess(c.name);
        }
        grid.appendChild(card);
    });

    modal.classList.remove("hidden");
}

function closeGuessModal() {
    $("guess-modal").classList.add("hidden");
}

function makeGuess(guessedChar) {
    closeGuessModal();
    // Modo online: la comprobación se hace contra los secretos guardados en la base de datos.
    if (appState.online) { onlineMakeGuess(guessedChar); return; }

    const rivals = getRivalTeam();
    const rivalSecrets = rivals.map(r => getPlayerSecret(r));
    const hit = rivalSecrets.includes(guessedChar);

    if (hit) {
        endGame(gameState.currentPlayer);
    } else {
        showResponseMessage(`❌ ¡Fallaste! El personaje del rival NO era ${guessedChar}. Sigue intentando.`);
        setTimeout(() => {
            hideResponseMessage();
            finishMyTurn();
        }, 2200);
    }
}

// ---------------- FINAL DE JUEGO ----------------
async function endGame(winnerNum) {
    const winner = getPlayerName(winnerNum);
    const team = getPlayerTeam(winnerNum);
    const rec = pb.authStore.record;
    const stats = { wins: rec?.wins || 0, losses: rec?.losses || 0, games: rec?.games || 0 };
    stats.games++;

    hideAllEndChars();
    if (gameState.mode === '2v2') {
        $("end-chars-2v2").classList.remove("hidden");
        const winTeam = team === 'blue' ? '🔵 EQUIPO AZUL' : '🔴 EQUIPO ROJO';
        $("end-title").textContent = `🏆 ¡GANADORES: ${winTeam}!`;
        $("end-subtitle").textContent = `${winner} adivinó el personaje secreto del equipo rival.`;

        ["p1","p2","p3","p4"].forEach(pref => {
            const char = getCharByName(gameState[pref + 'Secret']);
            if (char) {
                $("e2v2-" + pref + "-char").innerHTML = createCardHTML(char, false);
                $("e2v2-" + pref + "-name").textContent = `${gameState[pref + 'Secret']} — ${gameState[pref + 'Name']}`;
            }
        });

        const amIWinner = (appState.currentUser === gameState.p1Name || appState.currentUser === gameState.p2Name) ?
            (team === 'blue') : (team === 'red');
        if (amIWinner) stats.wins++; else stats.losses++;
    } else {
        $("end-chars-1v1").classList.remove("hidden");
        $("end-title").textContent = `🏆 ¡GANADOR: ${winner}!`;
        $("end-subtitle").textContent = `${winner} adivinó el personaje secreto del rival.`;

        const p1Char = getCharByName(gameState.p1Secret);
        const p2Char = getCharByName(gameState.p2Secret);
        $("e1v1-p1-char").innerHTML = createCardHTML(p1Char, false);
        $("e1v1-p2-char").innerHTML = createCardHTML(p2Char, false);
        $("e1v1-p1-name").textContent = `${gameState.p1Secret} — ${gameState.p1Name}`;
        $("e1v1-p2-name").textContent = `${gameState.p2Secret} — ${gameState.p2Name}`;

        if (appState.currentUser === winner) stats.wins++;
        else if (appState.currentUser === (winnerNum === 1 ? gameState.p2Name : gameState.p1Name)) stats.losses++;
    }

    $("end-icon").textContent = "🏆";
    // Guarda las estadísticas en la base de datos (colección users)
    if (rec) {
        try {
            const updated = await pb.collection('users').update(rec.id, stats);
            pb.authStore.save(pb.authStore.token, updated);
        } catch (e) { }
    }

    const order = getPlayersList();
    let statsHTML = `<div class="stat-row"><span>🌀 Rondas totales:</span><strong>${gameState.round}</strong></div>`;
    order.forEach(p => {
        const teamStr = gameState.mode === '2v2' ?
            ` (${getPlayerTeam(p) === 'blue' ? '🔵' : '🔴'})` : '';
        statsHTML += `<div class="stat-row"><span>${getPlayerTeam(p) === 'blue' ? '🔵' : (getPlayerTeam(p) === 'red' ? '🔴' : (p === 1 ? '🔵' : '🔴'))} ${getPlayerName(p)} le quedaban:</span><strong>${getPlayerBoard(p).length} personajes</strong></div>`;
    });
    $("end-stats").innerHTML = statsHTML;

    if (appState.currentRoom) {
        const roomId = appState.currentRoom;
        appState.currentRoom = null;
        clearSubscriptions();
        // La partida terminó: se elimina la sala (y sus jugadores por cascada)
        pb.collection('rooms').delete(roomId).catch(() => { });
    }

    $("end-modal").classList.remove("hidden");
}

function rematch() {
    $("end-modal").classList.add("hidden");
    // Modo online: reinicia la partida en la base de datos (solo el anfitrión).
    if (appState.online) { onlineRematch(); return; }

    hideAllScreens();
    $("welcome-screen").classList.remove("hidden");
    hideAllSetups();
    if (gameState.mode === '1v1') {
        $("setup-1v1").classList.remove("hidden");
        $("current-mode-tag").textContent = "⚔️ MODO 1v1";
        $("setup1v1-p1").value = gameState.p1Name;
        $("setup1v1-p2").value = gameState.p2Name;
    } else {
        $("setup-2v2").classList.remove("hidden");
        $("current-mode-tag").textContent = "🛡️⚔️🛡️ MODO 2v2";
        $("setup2v2-p1").value = gameState.p1Name;
        $("setup2v2-p2").value = gameState.p2Name;
        $("setup2v2-p3").value = gameState.p3Name;
        $("setup2v2-p4").value = gameState.p4Name;
    }
    // Permite cambiar de categoría para la revancha.
    renderCategoryPicker("category-picker-local", true, pickCategoryLocal);
}

// ---------------- FABRICA DE CARTAS ----------------
function createCardElement(char, eliminated) {
    const card = document.createElement("div");
    card.className = "card" + (eliminated ? " eliminated" : "");
    card.dataset.name = char.name;
    card.innerHTML = createCardHTML(char, eliminated);
    return card;
}

function createCardHTML(char, eliminated) {
    const colorMap = {
        "Rojo": "bg-red", "Azul": "bg-blue", "Verde": "bg-green", "Amarillo": "bg-yellow",
        "Morado": "bg-purple", "Naranja": "bg-orange", "Marrón": "bg-brown", "Rosa": "bg-pink",
        "Blanco": "bg-white", "Negro": "bg-black", "Gris": "bg-gray"
    };
    const bg = colorMap[char.color] || "bg-gray";

    return `
        <div class="card-inner">
            <div class="card-front ${bg}">
                <div class="card-emoji">${char.emoji}</div>
                <div class="card-name">${char.name}</div>
            </div>
            ${eliminated ? `<div class="elim-badge">✕</div>` : ""}
        </div>
    `;
}

// ---------------- SINCRONIZACIÓN ----------------
// Ya no se usa polling: el lobby y la sala de espera se actualizan
// en tiempo real mediante las suscripciones de PocketBase (realtime).

// ---------------- INICIALIZACIÓN ----------------
// ¿El usuario ha llegado desde el enlace de recuperación del correo?
let RECOVERY_MODE = /type=recovery/.test(window.location.hash) || /type=recovery/.test(window.location.search);

document.addEventListener('DOMContentLoaded', async () => {
    await pb.ready;          // espera a recuperar la sesión guardada (Supabase)

    // Si venía de un enlace de recuperación, pedimos la nueva contraseña.
    if (RECOVERY_MODE) {
        showResetForm();
        return;
    }
    checkExistingSession();
});

// El SDK avisa en cuanto detecta el enlace de recuperación (respaldo del check anterior).
if (window.__sb && window.__sb.auth) {
    window.__sb.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') {
            RECOVERY_MODE = true;
            showResetForm();
        }
    });
}
