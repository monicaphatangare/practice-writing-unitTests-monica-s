
// Import functions
const { addItem, removeItem, getTotalItems } = require("../cart");


// Test addItem
test("Add item to cart", function () {
    const cart = [];

    addItem(cart, "Apple", 2);

    expect(cart).toEqual([
        { name: "Apple", quantity: 2 }
    ]);
});

test("Do not add negative quantity", function () {
    const cart = [];

    addItem(cart, "Apple", -2);

    expect(cart).toEqual([]);
});

test("Do not add zero quantity", function () {
    const cart = [];

    addItem(cart, "Apple", 0);

    expect(cart).toEqual([]);
});


// Test removeItem
test("Remove item from cart", function () {
    const cart = [
        { name: "Apple", quantity: 2 },
        { name: "Banana", quantity: 3 }
    ];

    removeItem(cart, "Apple");

    expect(cart).toEqual([
        { name: "Banana", quantity: 3 }
    ]);
});

test("Do nothing if item is not found", function () {
    const cart = [
        { name: "Apple", quantity: 2 }
    ];

    removeItem(cart, "Orange");

    expect(cart.length).toBe(1);
});

test("Remove last item from cart", function () {
    const cart = [
        { name: "Apple", quantity: 2 }
    ];

    removeItem(cart, "Apple");

    expect(cart.length).toBe(0);
});


// Test getTotalItems
test("Calculate total items", function () {
    const cart = [
        { name: "Apple", quantity: 2 },
        { name: "Banana", quantity: 3 }
    ];

    expect(getTotalItems(cart)).toBe(5);
});

test("Return zero for empty cart", function () {
    const cart = [];

    expect(getTotalItems(cart)).toBe(0);
});

test("Calculate large quantities", function () {
    const cart = [
        { name: "Apple", quantity: 100 },
        { name: "Banana", quantity: 200 }
    ];

    expect(getTotalItems(cart)).toBe(300);
});
