document.addEventListener('DOMContentLoaded', () => {
    // Fetch cake varieties from backend
    fetch('cakes.php')
        .then(res => res.json())
        .then(cakes => {
            const cakeList = document.getElementById('cake-list');
            cakeList.innerHTML = '';
            cakes.forEach(cake => {
                cakeList.innerHTML += `
                    <div class="cake-item">
                      <img src="${cake.image}" alt="${cake.name}">
                      <h3>${cake.name}</h3>
                      <p>${cake.description}</p>
                      <p>Price: $${cake.price}</p>
                      <button onclick="buyNow('${cake.name}', ${cake.price})">Buy Now</button>
                      <button onclick="addToCart('${cake.name}', ${cake.price})">Add to Cart</button>
                    </div>
                `;
            });
        });

    // Custom Cake Preview
    document.getElementById('custom-cake-form').addEventListener('input', function() {
        const flavor = document.getElementById('flavor').value;
        const size = document.getElementById('size').value;
        const shape = document.getElementById('shape').value;
        const color = document.getElementById('color').value;
        const message = document.getElementById('message').value;
        let previewHtml = `<div style="padding:16px;border-radius:12px;background:${color};max-width:350px;margin:auto;text-align:center;">
            <strong>${flavor ? flavor : 'Cake'}</strong> <br>
            <span>${size ? size : ''} ${shape ? shape : ''}</span><br>
            <span style="font-style:italic;">${message}</span>
        </div>`;
        document.getElementById('custom-cake-preview').innerHTML = previewHtml;
    });

    // Custom Cake Form Submission
    document.getElementById('custom-cake-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const flavor = document.getElementById('flavor').value;
        const size = document.getElementById('size').value;
        const shape = document.getElementById('shape').value;
        const color = document.getElementById('color').value;
        const message = document.getElementById('message').value;
        const price = size === "1 lbs" ? 15 : size === "2 lbs" ? 25 : size === "3 lbs" ? 35 : 50;
        const customDetails = { flavor, size, shape, color, message };
        addToCart("Custom Cake", price, customDetails);
        document.getElementById('custom-cake-form').reset();
        document.getElementById('custom-cake-preview').innerHTML = '';
    });
});

// Cart logic
function showCart() {
    document.getElementById('cakes').style.display = 'none';
    document.getElementById('custom').style.display = 'none';
    document.getElementById('cart').style.display = 'block';
    renderCart();
}

document.getElementById('back-to-cakes').onclick = function() {
    document.getElementById('cart').style.display = 'none';
    document.getElementById('cakes').style.display = 'block';
    document.getElementById('custom').style.display = 'block';
    document.getElementById('order-message').innerText = '';
};

function addToCart(cakeName, price, customDetails = null) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (customDetails) {
        cart.push({ name: cakeName, price: price, custom: customDetails });
    } else {
        cart.push({ name: cakeName, price: price });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    showCart();
}

function buyNow(cakeName, price) {
    addToCart(cakeName, price);
}

function renderCart() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        document.getElementById('cart-empty').style.display = 'block';
        document.getElementById('order-complete').style.display = 'none';
        document.getElementById('cart-total').innerText = '';
        return;
    } else {
        document.getElementById('cart-empty').style.display = 'none';
        document.getElementById('order-complete').style.display = 'inline-block';
    }
    cart.forEach((item, idx) => {
        total += Number(item.price);
        let details = '';
        if (item.custom) {
            details = `<div style="font-size:0.95em; color:#6a0572;">
                <em>Custom: ${item.custom.flavor}, ${item.custom.size}, ${item.custom.shape}, "${item.custom.message}"</em>
            </div>`;
        }
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span><strong>${item.name}</strong> - $${item.price}</span>
            ${details}
            <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
        `;
        cartItemsDiv.appendChild(div);
    });
    document.getElementById('cart-total').innerText = "Total: $" + total;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

document.getElementById('order-complete').onclick = function() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    fetch('order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart })
    })
    .then(response => response.text())
    .then(result => {
        document.getElementById('order-message').innerText = result;
        localStorage.removeItem('cart');
        renderCart();
        document.getElementById('order-complete').style.display = 'none';
    });
};