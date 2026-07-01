
const menu = [
  { name: "Pizza", category: "Food", price: "$12", img: "image/pizza.jpg" },
  { name: "Hamburger", category: "Food", price: "$10", img: "image/hamburger.jpg" },
  { name: "Steak", category: "Food", price: "$20", img: "image/chicken kabab.jpg" },
  { name: "Chocolate Cake", category: "Dessert", price: "$6", img: "image/cake.jpg" },
  { name: "Fresh Juice", category: "Drinks", price: "$5", img: "image/fresh juice.jpg" },
  { name: "Pasta", category: "Food", price: "$14", img: "image/pasta.jpg" },
  { name: "Salad", category: "Healthy", price: "$8", img: "image/salad.jpg" },
  { name: "Ice Cream", category: "Dessert", price: "$4", img: "image/ice cream1.jpg" },
  { name: "Kabuli Pulao", category: "Food", price: "$14", img: "image/kabuli-pulao.jpg"},
  { name: "Mantu", category: "Food", price: "$16", img:"image/mantu.jpg" },
  { name: "Tomato Egg", category: "Food", price: "$6", img:"image/breakfast.jpg" },
  { name: "Soup", category: "Healthy", price: "$10", img:"image/soup.jpg"}
];

function displayMenu(items) {
  const menuContainer = document.getElementById("menu");
  menuContainer.innerHTML = "";

  items.forEach(item => {
    menuContainer.innerHTML += `
      <div class="card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <p>${item.price}</p>
      </div>
    `;
  });
}

function filterMenu(category) {
  if (category === "All") {
    displayMenu(menu);
  } else {
    const filtered = menu.filter(item => item.category === category);
    displayMenu(filtered);
  }
}

displayMenu(menu);