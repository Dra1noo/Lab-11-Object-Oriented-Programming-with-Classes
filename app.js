/* 
  Inventory Lab — Classes & Inheritance
  vibe: keep it simple, clean-ish, and commented just enough.
*/

// =============== Part 1: Base Class ===============
class Product {
  // name: string, price: number, quantity: number
  constructor(name, price, quantity) {
    // lil sanity (not too strict)
    this.name = String(name);
    this.price = Number(price);
    this.quantity = Number(quantity);
  }

  // total value in stock = price * quantity
  getTotalValue() {
    return this.price * this.quantity;
  }

  // printable summary
  toString() {
    // price to 2 decimals, add $
    const p = this.price.toFixed(2);
    return `Product: ${this.name}, Price: $${p}, Quantity: ${this.quantity}`;
  }

  // =============== Part 3: Static Method ===============
  // applyDiscount(products, discountPercentLike0_15)
  static applyDiscount(products, discount) {
    // reduce each product's price by discount percentage
    // e.g., discount = 0.15 => 15% off
    if (!Array.isArray(products)) return;

    for (const item of products) {
      // only touch objects that look like Product-ish
      if (item && typeof item.price === 'number') {
        const newPrice = item.price * (1 - discount);
        // keep 2 decimal cents vibe (but still store as Number)
        item.price = Number(newPrice.toFixed(2));
      }
    }
  }
}

// =============== Part 2: Subclass ===============
class PerishableProduct extends Product {
  // adds expirationDate: string (e.g., "2026-05-31")
  constructor(name, price, quantity, expirationDate) {
    super(name, price, quantity);
    this.expirationDate = String(expirationDate);
  }

  // include expiry in the string
  toString() {
    const base = super.toString();
    return `${base}, Expiration Date: ${this.expirationDate}`;
  }
}

// =============== Part 4: Store Class ===============
class Store {
  constructor() {
    // hold any Product or PerishableProduct
    this.inventory = [];
  }

  addProduct(product) {
    // not getting fancy — assume it's valid
    this.inventory.push(product);
  }

  // sum of all product values in inventory
  getInventoryValue() {
    return this.inventory.reduce((sum, item) => sum + item.getTotalValue(), 0);
  }

  // find by name (case-insensitive), return object or null
  findProductByName(name) {
    const target = String(name).toLowerCase().trim();
    const found = this.inventory.find(p => p.name.toLowerCase() === target);
    return found ?? null;
  }
}

// =============== Part 5: Testing ===============
// make at least 5 products (2+ perishable)
const p1 = new Product('Keyboard', 39.99, 12);
const p2 = new Product('USB-C Cable', 9.5, 40);
const p3 = new Product('Mouse', 24.0, 20);

const milk = new PerishableProduct('Milk', 1.5, 10, '2026-01-31');
const apples = new PerishableProduct('Apples', 0.8, 50, '2025-11-20');

// store it up
const myStore = new Store();
myStore.addProduct(p1);
myStore.addProduct(p2);
myStore.addProduct(p3);
myStore.addProduct(milk);
myStore.addProduct(apples);

// value before discount
const before = myStore.getInventoryValue();

// apply 15% discount to everything (static method on Product)
Product.applyDiscount(myStore.inventory, 0.15);

// value after discount
const after = myStore.getInventoryValue();

// find a product by name
const foundMilk = myStore.findProductByName('Milk');

// =============== Output (Console + Page) ===============
const out = [];
out.push('--- INVENTORY (before discount) ---');
for (const item of [p1, p2, p3, milk, apples]) {
  out.push(item.toString());
}
out.push(`Total Value (before): $${before.toFixed(2)}`);

out.push('\n--- INVENTORY (after 15% discount) ---');
for (const item of [p1, p2, p3, milk, apples]) {
  out.push(item.toString());
}
out.push(`Total Value (after): $${after.toFixed(2)}`);

out.push('\n--- FIND BY NAME: "Milk" ---');
out.push(foundMilk ? foundMilk.toString() : 'Not found');

console.log(out.join('\n'));

// also print to the page so the marker doesn’t have to open console
document.getElementById('output').textContent = out.join('\n');
