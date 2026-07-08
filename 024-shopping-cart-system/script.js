let total = 0;

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("total");

function addItem(name, price){

    const li = document.createElement("li");

    li.textContent = `${name} - ₹${price}`;

    cartItems.appendChild(li);

    total += price;

    totalPrice.textContent = total;

}

function clearCart(){

    cartItems.innerHTML = "";

    total = 0;

    totalPrice.textContent = total;

}