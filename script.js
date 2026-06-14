const container = document.getElementById("fruit-container");
const search = document.getElementById("search");

let currentFilter = "all";

const foods = [
  { name: "Apple", emoji: "🍎", type: ["fruit", "red"], desc: "Crunchy, sweet, and rich in fiber." },
  { name: "Green Apple", emoji: "🍏", type: ["fruit", "green"], desc: "A crisp apple with a tart flavor." },
  { name: "Orange", emoji: "🍊", type: ["fruit", "orange"], desc: "Juicy citrus fruit with vitamin C." },
  { name: "Mandarin", emoji: "🍊", type: ["fruit", "orange"], desc: "Small, sweet, and easy to peel." },
  { name: "Tangerine", emoji: "🍊", type: ["fruit", "orange"], desc: "A sweet citrus fruit." },
  { name: "Clementine", emoji: "🍊", type: ["fruit", "orange"], desc: "Tiny and sweet citrus fruit." },
  { name: "Grapefruit", emoji: "🍊", type: ["fruit", "orange"], desc: "Big citrus fruit with a bold taste." },
  { name: "Pear", emoji: "🍐", type: ["fruit", "green"], desc: "Soft, sweet, and refreshing." },
  { name: "Banana", emoji: "🍌", type: ["fruit", "yellow"], desc: "A natural energy fruit." },
  { name: "Kiwi", emoji: "🥝", type: ["fruit", "green"], desc: "Small fruit with lots of nutrients." },
  { name: "Avocado", emoji: "🥑", type: ["fruit", "green"], desc: "Creamy fruit with healthy fats." },
  { name: "Grape", emoji: "🍇", type: ["fruit", "purple"], desc: "Small fruits that grow in bunches." },
  { name: "Red Grapes", emoji: "🍇", type: ["fruit", "red"], desc: "Sweet grapes with a bright color." },
  { name: "Pineapple", emoji: "🍍", type: ["fruit", "yellow"], desc: "Tropical fruit with a bright flavor." },
  { name: "Mango", emoji: "🥭", type: ["fruit", "orange"], desc: "Sweet tropical fruit." },
  { name: "Papaya", emoji: "🧡", type: ["fruit", "orange"], desc: "Soft tropical fruit with a mellow taste." },
  { name: "Guava", emoji: "🍈", type: ["fruit", "green"], desc: "Fragrant fruit rich in vitamin C." },
  { name: "Watermelon", emoji: "🍉", type: ["fruit", "red"], desc: "Very juicy and refreshing." },
  { name: "Cantaloupe", emoji: "🍈", type: ["fruit", "orange"], desc: "Sweet melon with orange flesh." },
  { name: "Honeydew", emoji: "🍈", type: ["fruit", "green"], desc: "Mild, sweet, and juicy melon." },
  { name: "Lemon", emoji: "🍋", type: ["fruit", "yellow"], desc: "Bright citrus fruit with a sour taste." },
  { name: "Lime", emoji: "🍋", type: ["fruit", "green"], desc: "Small citrus fruit with a sharp taste." },
  { name: "Peach", emoji: "🍑", type: ["fruit", "orange"], desc: "Soft, sweet, and juicy." },
  { name: "Nectarine", emoji: "🍑", type: ["fruit", "orange"], desc: "A smooth-skinned fruit like a peach." },
  { name: "Apricot", emoji: "🍑", type: ["fruit", "orange"], desc: "Small stone fruit with a sweet taste." },
  { name: "Plum", emoji: "🟣", type: ["fruit", "purple"], desc: "Juicy fruit with a smooth skin." },
  { name: "Cherry", emoji: "🍒", type: ["fruit", "red"], desc: "Small and sweet fruit." },
  { name: "Pomegranate", emoji: "❤️", type: ["fruit", "red"], desc: "Fruit with bright, juicy seeds." },
  { name: "Passion Fruit", emoji: "🟡", type: ["fruit", "yellow"], desc: "Tart tropical fruit with a strong aroma." },
  { name: "Dragon Fruit", emoji: "🐉", type: ["fruit"], desc: "Colorful tropical fruit." },
  { name: "Lychee", emoji: "🌸", type: ["fruit", "red"], desc: "Sweet tropical fruit with floral notes." },
  { name: "Rambutan", emoji: "🔴", type: ["fruit", "red"], desc: "Hairy tropical fruit with sweet flesh." },
  { name: "Longan", emoji: "⚪", type: ["fruit"], desc: "Small tropical fruit related to lychee." },
  { name: "Durian", emoji: "🌰", type: ["fruit"], desc: "Strong-smelling tropical fruit." },
  { name: "Jackfruit", emoji: "🌟", type: ["fruit", "yellow"], desc: "Very large tropical fruit." },
  { name: "Fig", emoji: "🟣", type: ["fruit", "purple"], desc: "Soft fruit with tiny seeds inside." },
  { name: "Date", emoji: "🌴", type: ["fruit"], desc: "Sweet fruit often eaten dried." },
  { name: "Persimmon", emoji: "🟠", type: ["fruit", "orange"], desc: "Sweet fruit that becomes soft when ripe." },
  { name: "Quince", emoji: "🍐", type: ["fruit", "yellow"], desc: "Fragrant fruit often cooked before eating." },
  { name: "Starfruit", emoji: "⭐", type: ["fruit", "yellow"], desc: "Fruit shaped like a star when sliced." },
  { name: "Kumquat", emoji: "🍊", type: ["fruit", "orange"], desc: "Tiny citrus fruit eaten with the peel." },
  { name: "Coconut", emoji: "🥥", type: ["fruit"], desc: "Tropical fruit with water and meat inside." },
  { name: "Tamarind", emoji: "🌿", type: ["fruit"], desc: "Tart fruit used in many foods and drinks." },
  { name: "Breadfruit", emoji: "🍞", type: ["fruit"], desc: "Large tropical fruit that can be cooked." },
  { name: "Soursop", emoji: "🌿", type: ["fruit"], desc: "Tropical fruit with a creamy texture." },
  { name: "Cherimoya", emoji: "🍈", type: ["fruit"], desc: "Sweet tropical fruit with creamy flesh." },
  { name: "Custard Apple", emoji: "🍏", type: ["fruit", "green"], desc: "Creamy fruit with a sweet flavor." },
  { name: "Mulberry", emoji: "🫐", type: ["berry", "purple"], desc: "Small berry-like fruit that grows on trees." },
  { name: "Olive", emoji: "🫒", type: ["fruit", "green"], desc: "A fruit often used for oil and snacks." },

  { name: "Strawberry", emoji: "🍓", type: ["berry", "red"], desc: "Sweet berry with vitamin C." },
  { name: "Blueberry", emoji: "🫐", type: ["berry", "blue"], desc: "Tiny berry known for antioxidants." },
  { name: "Blackberry", emoji: "🫐", type: ["berry", "purple"], desc: "Dark berry with a rich taste." },
  { name: "Raspberry", emoji: "🍓", type: ["berry", "red"], desc: "Soft berry with a bright flavor." },
  { name: "Cranberry", emoji: "🍒", type: ["berry", "red"], desc: "Tart berry often used in sauces." },
  { name: "Gooseberry", emoji: "🟢", type: ["berry", "green"], desc: "Small berry that can be tart or sweet." },
  { name: "Elderberry", emoji: "🫐", type: ["berry", "purple"], desc: "Dark berry often used in syrups and jams." },
  { name: "Boysenberry", emoji: "🫐", type: ["berry", "purple"], desc: "Sweet-tart berry with a deep color." },
  { name: "Mulberry Berry", emoji: "🫐", type: ["berry", "purple"], desc: "A berry-like fruit with a soft texture." },
  { name: "Huckleberry", emoji: "🫐", type: ["berry", "blue"], desc: "Small berry similar to blueberries." },
  { name: "Lingonberry", emoji: "🔴", type: ["berry", "red"], desc: "Small tart berry from colder places." },
  { name: "Cloudberry", emoji: "🟠", type: ["berry", "orange"], desc: "Rare berry with a golden color." },
  { name: "Chokeberry", emoji: "🫐", type: ["berry", "purple"], desc: "Tart berry often used in juices." },
  { name: "Serviceberry", emoji: "🫐", type: ["berry", "blue"], desc: "Sweet berry that grows on shrubs." },
  { name: "Salmonberry", emoji: "🟠", type: ["berry", "orange"], desc: "Bright berry with a soft taste." },
  { name: "Dewberry", emoji: "🫐", type: ["berry", "purple"], desc: "Berry similar to blackberry." },
  { name: "Loganberry", emoji: "🍓", type: ["berry", "red"], desc: "A cross between raspberry and blackberry." },
  { name: "Marionberry", emoji: "🫐", type: ["berry", "purple"], desc: "A blackberry relative with a rich taste." },
  { name: "Sea Buckthorn", emoji: "🟠", type: ["berry", "orange"], desc: "Small orange berry rich in nutrients." },
  { name: "Jabuticaba", emoji: "🫐", type: ["berry", "purple"], desc: "Berry-like fruit that grows on the trunk." },
  { name: "Acai Berry", emoji: "🫐", type: ["berry", "purple"], desc: "Dark berry often used in bowls and smoothies." },
  { name: "Currant", emoji: "🔴", type: ["berry", "red"], desc: "Small berry used in jams and baking." },
  { name: "Black Currant", emoji: "⚫", type: ["berry", "purple"], desc: "Dark berry with a strong flavor." },
  { name: "White Currant", emoji: "⚪", type: ["berry"], desc: "Small pale berry." },
  { name: "Red Currant", emoji: "🔴", type: ["berry", "red"], desc: "Tiny tart berry with bright color." },

  { name: "Eggplant", emoji: "🍆", type: ["purple"], desc: "Purple food included in purple foods." }
];

function render() {
  container.innerHTML = "";
  const text = search.value.toLowerCase().trim();

  foods.forEach((food) => {
    const okFilter = currentFilter === "all" || food.type.includes(currentFilter);
    const okSearch =
      food.name.toLowerCase().includes(text) ||
      food.desc.toLowerCase().includes(text) ||
      food.type.some((t) => t.includes(text));

    if (okFilter && okSearch) {
      container.innerHTML += `
        <div class="card">
          <h3>${food.emoji} ${food.name}</h3>
          <div class="badges">
            ${food.type.map((x) => `<span class="badge ${x}">${x}</span>`).join("")}
          </div>
          <p>${food.desc}</p>
        </div>
      `;
    }
  });
}

search.addEventListener("input", render);

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.onclick = () => {
    document.querySelectorAll(".buttons button").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    render();
  };
});

render();

const favBtn = document.getElementById("favoriteBtn");
const favBox = document.getElementById("favoriteBox");
const favInput = document.getElementById("favoriteInput");
const feedback = document.getElementById("feedback");

favBtn.onclick = () => {
  favBox.style.display = favBox.style.display === "block" ? "none" : "block";
  if (favBox.style.display === "block") favInput.focus();
};

favInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && favInput.value.trim() !== "") {
    feedback.textContent = "Thanks for your feedback!";
    favInput.value = "";
  }
});

const facts = [
  "Apples grow on trees.",
  "Strawberries have seeds on the outside.",
  "Blueberries are known for their color.",
  "Bananas are a quick energy food.",
  "Oranges are citrus fruits.",
  "Kiwi can be green or gold inside.",
  "Cherries usually have a pit.",
  "Pineapple is tropical.",
  "Mango is sweet and juicy.",
  "Watermelon is mostly water."
];

const positions = [
  ["20px", "130px"],
  ["calc(100vw - 115px)", "130px"],
  ["20px", "50%"],
  ["calc(100vw - 115px)", "50%"],
  ["20px", "calc(100vh - 120px)"],
  ["calc(100vw - 115px)", "calc(100vh - 120px)"]
];

positions.forEach((pos) => {
  const card = document.createElement("div");
  card.className = "fact-card";
  card.style.left = pos[0];
  card.style.top = pos[1];

  const fact = facts[Math.floor(Math.random() * facts.length)];

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">CARD</div>
      <div class="card-back">${fact}</div>
    </div>
  `;

  card.onclick = () => {
    card.classList.toggle("flipped");
  };

  document.getElementById("factCards").appendChild(card);
});