// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price, image) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.qty += 1;
        existingItem.totalPrice += price;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1,
            totalPrice: price
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart 🛒");
}

// Display cart items (only runs on cart page)
if (document.getElementById("cart-items")) {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty</p>";
    } else {

        cart.forEach((item, index) => {

            let div = document.createElement("div");
            div.classList.add("cart-item");

            div.innerHTML = `
                <img src="${item.image}" width="80">
                <div>
                    <h3>${item.name}</h3>
                    <p>Qty: ${item.qty}</p>
                    <p>Price: ₹${item.totalPrice}</p>
                </div>
                <button onclick="removeItem(${index})">Remove</button>
            `;

            cartItems.appendChild(div);
            total += item.totalPrice;
        });

        let totalDiv = document.createElement("h2");
        totalDiv.textContent = "Total: ₹" + total;
        cartItems.appendChild(totalDiv);
    }
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Clear cart
function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}

