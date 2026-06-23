let total = 0.00;

function addItem(button, name, price) {
  let cartItems = document.getElementById("cart-items");
  let emptyCart = document.getElementById("empty-cart"); // your empty cart section

  // Check if item already exists in cart
  let existingItem = document.querySelector(`[data-name="${name}"]`);

  if (!existingItem) {
    // ✅ ADD ITEM
    total += price;

    document.getElementById("totalAmount").innerText =
      "₹ " + total.toFixed(2);

    let newItem = document.createElement("div");
    newItem.classList.add("small-nav-items");
    newItem.setAttribute("data-name", name);

    newItem.innerHTML = `
      <div class="hi">${name}</div>
      <div class="hi">₹${price.toFixed(2)}</div>
    `;

    cartItems.appendChild(newItem);

    button.innerText = "Remove Item (-)";
    button.style.color = "Red";
    button.style.backgroundColor = "rgb(235, 206, 206)";

    // Remove empty cart message if any item is added
    if (emptyCart) {
      emptyCart.style.display = "none";
    }

  } else {
    // ❌ REMOVE ITEM
    total -= price;

    document.getElementById("totalAmount").innerText =
      "₹ " + total.toFixed(2);

    existingItem.remove();
    button.innerText = "Add Item (+)";
    button.style.color = "Black";
    button.style.backgroundColor = "rgb(209, 212, 212)";

    // Show empty cart section if cart is now empty
    if (cartItems.children.length === 0 && emptyCart) {
      
      emptyCart.style.display = "block";
    }
    if (cartItems.children.length !== 0){
      
    }
  }
}

// Initialize EmailJS
(function(){
  emailjs.init("fMbjTNQfFDHQjCBjZ");
})();

function sendEmail(){

  if(total === 0){
    alert("Please add items to cart before booking");
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  let selectedServices = [];

  document.querySelectorAll(".small-nav-items").forEach((item) => {
    selectedServices.push(item.innerText);
  });
  const templateParams = {
    username: name,
    useremail: email,
    phone: phone,
    services: selectedServices.join(", "),
    totalamount: "₹" + total.toFixed(2),
  };

  
      
  emailjs.send("service_kcq9sct","template_ujlqjek",templateParams)
.then(function(response){

    document.getElementById("confirmationMessage").innerText =
    "Thank you for booking the service. We will get back to you soon!";

    // Reset Form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";

    // Reset Cart
    document.getElementById("cart-items").innerHTML = "";

    const emptyCart = document.getElementById("empty-cart");
    if (emptyCart) {
      emptyCart.style.display = "block";
    }

    total = 0;
    document.getElementById("totalAmount").innerText = "₹ 0.00";
})
}








