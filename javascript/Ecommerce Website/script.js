
// Product array
let products = [
    {
       
    id: 1,
    name: "T-Shirt",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"

    },
    {
        id: 2,
        name: "Shoes",
        price: 999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 3,
        name: "Watch",
        price: 799,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
    id: 4,
    name: "Bag",
    price: 599,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
}
];

let cart = [];

let productList = document.getElementById("productList");

products.forEach(product => {

    productList.innerHTML += `
        <div class="col-lg-3 col-md-6 col-12">

            <div class="card shadow h-100">
                    <img src="${product.image}"
                    class="card-img-top w-100 object-fit-cover"
                    height="220"
                    alt="${product.name}">

                <div class="card-body text-center">

                    <h5 class="card-title">
                        ${product.name}
                    </h5>

                    <p class="text-success fw-bold">
                        ₹${product.price}
                    </p>

                    <button class="btn btn-primary w-100"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    `;
});


function addToCart(id) {

    let product = products.find(item => item.id === id);

    cart.push(product);

    displayCart();
}


function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty";
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="d-flex justify-content-between
                        align-items-center border-bottom p-3">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <button class="btn btn-danger btn-sm"
                        onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("total").innerText = total;

    document.getElementById("cartCount").innerText =
        cart.length;
}


function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

function clearCart() {

    cart = [];

    displayCart();
}
