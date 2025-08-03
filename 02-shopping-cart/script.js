// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...

// 1. Calculate total price for each item (`price * quantity`).
const itemTotals = cart.map(item => ({
  ...item,
  total: item.price * item.quantity
}));

// 2. Generate a new array of item descriptions (e.g., `"Pen - ₱20"`).
const descriptions = cart.map(item => `${item.name} - ₱${item.price}`);

// 3. Compute the total cart value using `reduce()`.
const totalCartValue = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

// 4. Use ES6 `const`, arrow functions, and template literals throughout.
const descriptionsList = document.getElementById("descriptions");
descriptions.forEach(desc => {
  const li = document.createElement("li");
  li.textContent = desc;
  descriptionsList.appendChild(li);
});

const itemTotalsList = document.getElementById("itemTotals");
itemTotals.forEach(item => {
  const li = document.createElement("li");
  li.textContent = `${item.name} (${item.quantity} pcs) - ₱${item.total}`;
  itemTotalsList.appendChild(li);
});

const totalValueParagraph = document.getElementById("totalValue");
totalValueParagraph.textContent = `₱${totalCartValue}`;
