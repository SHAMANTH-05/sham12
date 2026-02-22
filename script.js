// JavaScript functionality for grocery store listing

// Function to list items in the grocery store
const groceryItems = [];

function addItem(name, price) {
    const item = { name, price };
    groceryItems.push(item);
}

function listItems() {
    console.log('Grocery Store Items:');
    groceryItems.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - $${item.price}`);
    });
}

// Example Usage
addItem('Apples', 1.25);
addItem('Bananas', 0.75);
listItems();
