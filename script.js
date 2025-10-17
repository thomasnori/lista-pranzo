javascript
const products = [
  { name: "Pane", quantity: "2 kg", reservedBy: null},
  { name: "Formaggio", quantity: "1 kg", reservedBy: null},
  { name: "Vino", quantity: "3 bottiglie", reservedBy: null},
  { name: "Insalata", quantity: "2 cespi", reservedBy: null}
];

const list = document.getElementById("product-list");

function renderList() {
  list.innerHTML = "";
  products.forEach((product, index) => {
    const item = document.createElement("li");
    item.innerHTML = `
      <strong>${product.name}</strong> - ${product.quantity}
      ${product.reservedBy? `<em>Prenotato da: ${product.reservedBy}</em>`: `
        <input type="text" id="name-${index}" placeholder="Tuo nome">
        <button onclick="reserve(${index})">Prenota</button>
      `}
    `;
    list.appendChild(item);
});
}

function reserve(index) {
  const nameInput = document.getElementById(`name-${index}`);
  const name = nameInput.value.trim();
  if (name === "") {
    alert("Inserisci il tuo nome per prenotare.");
    return;
}
  products[index].reservedBy = name;
  renderList();
}

renderList();
