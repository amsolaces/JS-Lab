let cart = [];

function addItem(name, price, qtyId) {
    const qty = parseInt(document.getElementById(qtyId).value);
    let found = cart.find(item => item.name === name);
    if(found) {
        found.qty += qty;
    } else {
        cart.push({ name, price, qty });
    }
    renderCart();
    calculateBill();
}

function renderCart() {
    const table = document.getElementById('cart-table');
    // Remove previous rows except header
    table.innerHTML = `
        <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Total</th>
            <th>Remove</th>
        </tr>`;
    cart.forEach((item, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.qty}</td>
            <td>${item.price}</td>
            <td>${item.qty * item.price}</td>
            <td><button onclick="removeItem(${idx})" style="background:#ffbaba; color:#c00;">X</button></td>
        `;
        table.appendChild(tr);
    });
}

function calculateBill() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.qty * item.price;
    });
    let gst = +(subtotal * 0.05).toFixed(2);
    let discount = parseFloat(document.getElementById('discount').value) || 0;
    let grandtotal = subtotal + gst - discount;
    document.getElementById('subtotal').innerText = subtotal;
    document.getElementById('gst').innerText = gst;
    document.getElementById('grandtotal').innerText = grandtotal < 0 ? 0 : grandtotal.toFixed(2);
}

function removeItem(idx) {
    cart.splice(idx, 1);
    renderCart();
    calculateBill();
}

function clearCart() {
    cart = [];
    renderCart();
    document.getElementById('discount').value = 0;
    calculateBill();
}

function printBill() {
    window.print();
}

// Initialize
window.onload = function() {
    renderCart();
    calculateBill();
}
