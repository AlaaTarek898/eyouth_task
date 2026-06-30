// const products = [
//     {
//         id: 1,
//         name: "iPhone 16",
//         category: "Electronics",
//         price: 499,
//         stock: 5
//     },
//     {
//         id: 2,
//         name: "Running Shoes",
//         category: "Fashion",
//         price: 120,
//         stock: 80
//     },
//     {
//         id: 3,
//         name: "Headphones",
//         category: "Electronics",
//         price: 89,
//         stock: 8
//     },
//     {
//         id: 4,
//         name: "smart watch",
//         category: "Electronics",
//         price: 199,
//         stock: 3
//     }
// ];
// const category = prompt(
//     "Enter a category (Electronics, Fashion)"
// );

// const filteredProducts = products.filter(product =>
//     product.category.toLowerCase() === category.toLowerCase()
// );

// console.log(filteredProducts);



// let cart = [];

// while (true) {

//     let productName = prompt(
//         "Enter product name to add (or type 'done' to finish):"
//     );

//     if (productName === null) {
//         break;
//     }

//     if (productName.toLowerCase() === "done") {
//         break;
//     }

//     let product = products.find(item =>
//         item.name.toLowerCase() === productName.toLowerCase()
//     );

//     if (product) {
//         cart.push(product);
//         alert(`${product.name} added to cart.`);
//     } else {
//         alert("Product not found!");
//     }
// }

// console.log('cart',cart);

// let subtotal = 0;

// for (let product of cart) {
//     subtotal += product.price;
// }

// let discount = 0;

// if (subtotal >= 1000) {
//     discount = subtotal * 0.20;
// } else if (subtotal >= 500) {
//     discount = subtotal * 0.10;
// }

// let promo = prompt("Enter promo code:");

// if (promo === "SAVE10") {
//     discount += subtotal * 0.10;
// }

// let totalAfterDiscount = subtotal - discount;

// let tax = totalAfterDiscount * 0.14;

// let finalTotal = totalAfterDiscount + tax;

// console.log("========== RECEIPT ==========");

// for (let product of cart) {
//     console.log(`${product.name} - $${product.price}`);
// }

// console.log("----------------------------");

// console.log(`Subtotal : $${subtotal}`);

// console.log(`Discount : $${discount}`);

// console.log(`Tax : $${tax}`);

// console.log("----------------------------");

// // console.log(`Final Total : $${finalTotal}`);

// // console.log('total',subtotal)
// // console.log('totalAfterDiscount',totalAfterDiscount)
// // console.log('tax',tax)
// // console.log('finalTotal',finalTotal)
// let cartCount = 0;

// const cartCounter = document.getElementById("cart-count");

// const buttons = document.querySelectorAll(".add-to-cart");

// buttons.forEach(button => {

//     button.addEventListener("click", () => {

//         cartCount++;

//         cartCounter.textContent = cartCount;

//         alert("Product added successfully!");

//     });

// });