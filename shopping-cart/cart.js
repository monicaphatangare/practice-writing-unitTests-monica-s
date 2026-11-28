
// Add item to cart
function addItem(cart, item, quantity) {
    if (quantity > 0) {
        cart.push({
            name: item,
            quantity: quantity
        });
    }

    return cart;
}


// Remove item from cart
function removeItem(cart, item) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === item) {
            cart.splice(i, 1);
            break;
        }
    }

    return cart;
}


// Get total number of items
function getTotalItems(cart) {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].quantity;
    }

    return total;
}


// Export functions
module.exports = {
    addItem,
    removeItem,
    getTotalItems
};
