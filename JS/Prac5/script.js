const gadgets = [
    { name: "Wireless Earbuds", price: 2500, category: "Audio", inStock: true },
    { name: "Smartphone", price: 15000, category: "Mobile", inStock: false },
    { name: "Bluetooth Speaker", price: 1800, category: "Audio", inStock: true },
    { name: "Smart Watch", price: 3200, category: "Wearables", inStock: true },
    { name: "VR Headset", price: 4900, category: "Entertainment", inStock: false },
    { name: "Fitness Tracker", price: 2100, category: "Wearables", inStock: true }
  ];
  
  let cart = [];
  
  function renderGadgetList() {
      const list = document.getElementById('gadget-list');
      list.innerHTML = '';
      gadgets.forEach((gadget, idx) => {
          if (!gadget.inStock) return;
          const li = document.createElement('li');
          li.innerHTML = `
              <span>
                  <strong>${gadget.name}</strong> 
                  (₹${gadget.price}) 
                  <em>${gadget.category}</em>
              </span>
              <button onclick="addToCart(${idx})">Add to Cart</button>
          `;
          list.appendChild(li);
      });
  }
  
  window.addToCart = function(idx) {
      // Find if gadget is already in cart
      const gadget = gadgets[idx];
      let cartItem = cart.find(item => item.name === gadget.name);
      if (cartItem) {
          cartItem.quantity += 1;
      } else {
          cart.push({ ...gadget, quantity: 1 });
      }
      renderCart();
      calculateTotals();
  };
  
  function renderCart() {
      const list = document.getElementById('cart-list');
      list.innerHTML = '';
      cart.forEach((item, idx) => {
          const li = document.createElement('li');
          li.innerHTML = `
              <span>
                  <strong>${item.name}</strong> (₹${item.price}) 
                  <em>${item.category}</em>
                  <span style="margin-left:1em;">
                      <button onclick="changeQuantity(${idx},-1)">–</button>
                      Qty: ${item.quantity}
                      <button onclick="changeQuantity(${idx},1)">+</button>
                  </span>
              </span>
              <button onclick="removeFromCart(${idx})">Remove</button>
          `;
          list.appendChild(li);
      });
  }
  
  window.changeQuantity = function(idx, delta) {
      cart[idx].quantity += delta;
      if (cart[idx].quantity < 1) cart[idx].quantity = 1;
      renderCart();
      calculateTotals();
  };
  
  window.removeFromCart = function(idx) {
      cart.splice(idx, 1);
      renderCart();
      calculateTotals();
  };
  
  document.getElementById('clear-cart').onclick = () => {
      cart = [];
      renderCart();
      calculateTotals();
  };
  
  function calculateTotals() {
      let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      let wearableTotal = cart
          .filter(item => item.category === 'Wearables')
          .reduce((sum, item) => sum + item.price * item.quantity, 0);
      let discount = +(wearableTotal * 0.10).toFixed(2);
      let grandtotal = subtotal - discount;
      document.getElementById('subtotal').textContent = subtotal;
      document.getElementById('discount').textContent = discount;
      document.getElementById('grandtotal').textContent = grandtotal < 0 ? 0 : grandtotal;
  }
  
  window.onload = function() {
      renderGadgetList();
      renderCart();
      calculateTotals();
  };
  