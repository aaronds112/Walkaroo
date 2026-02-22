let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContainer = document.getElementById("cart-items");
let total = 0;

if(cart.length === 0){
    cartContainer.innerHTML = "<p style='text-align:center;'>Your cart is empty</p>";
}
else{
    cart.forEach((item,index)=>{
        total += item.price;

        cartContainer.innerHTML += `
            <div class="cart-box">
                <img src="${item.image}" width="100">
                <div class="cart-details">
                    <h4>${item.name}</h4>
                    <p>Price: ₹${item.price}</p>
                </div>
            </div>
        `;
    });

    document.getElementById("total").innerText = "Total Amount: ₹" + total;
}

function continueShopping(){
    window.location.href = "explore.html";
}

function placeOrder(){

    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    let orderDetails = "";

    cart.forEach(item=>{
        orderDetails += `
            <div style="margin-bottom:20px;">
                <img src="${item.image}" width="120" style="border-radius:10px;"><br>
                <strong>${item.name}</strong><br>
                ₹${item.price}
            </div>
        `;
    });

    localStorage.removeItem("cart");

    document.body.innerHTML = `
        <div style="max-width:700px;margin:80px auto;text-align:center;
        background:white;padding:40px;border-radius:15px;
        box-shadow:0 5px 20px rgba(0,0,0,0.1);">
        
            <h2 style="color:green;">Payment Successful ✅</h2>
            <p>Thank you for shopping with Trend Mart</p>
            
            <h3 style="margin-top:30px;">Order Details</h3>
            ${orderDetails}
            
            <h3>Total Paid: ₹${total}</h3>
            
            <br>
            <button onclick="continueShopping()" 
            style="padding:10px 25px;background:#2874f0;color:white;
            border:none;border-radius:25px;cursor:pointer;">
            Continue Shopping
            </button>
        </div>
    `;
}