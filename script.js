const products = [
    { name: "Laptop", price: 55000, rating: 4.5, category: "Electronics" },
    { name: "Smartphone", price: 30000, rating: 4.2, category: "Electronics" },
    { name: "Headphones", price: 2000, rating: 4.0, category: "Electronics" },
    { name: "Smart Watch", price: 8000, rating: 4.1, category: "Electronics" },

    { name: "T-Shirt", price: 800, rating: 3.9, category: "Clothing" },
    { name: "Jeans", price: 2000, rating: 4.3, category: "Clothing" },
    { name: "Jacket", price: 3500, rating: 4.4, category: "Clothing" },
    { name: "Shoes", price: 2500, rating: 4.1, category: "Clothing" },

    { name: "Novel", price: 500, rating: 4.6, category: "Books" },
    { name: "Textbook", price: 1200, rating: 4.2, category: "Books" },
    { name: "Comics", price: 300, rating: 4.0, category: "Books" },
    { name: "Magazine", price: 200, rating: 3.8, category: "Books" },

    { name: "Backpack", price: 1800, rating: 4.3, category: "Accessories" },
    { name: "Wallet", price: 700, rating: 4.1, category: "Accessories" },
    { name: "Sunglasses", price: 1500, rating: 4.4, category: "Accessories" },
    { name: "Belt", price: 600, rating: 3.9, category: "Accessories" },

    { name: "Earbuds", price: 2500, rating: 4.2, category: "Electronics" },
    { name: "Hoodie", price: 2200, rating: 4.5, category: "Clothing" },
    { name: "Notebook", price: 150, rating: 3.7, category: "Books" },
    { name: "Cap", price: 400, rating: 4.0, category: "Accessories" }
];

const container = document.getElementById("productContainer");
const sortSelect = document.getElementById("sortSelect");
const categoryFilter = document.getElementById("categoryFilter");

function displayProducts(list) {
    container.innerHTML = "";
    list.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Price: ₹${p.price}</p>
                <p>Rating: ${p.rating}</p>
                <p>Category: ${p.category}</p>
            </div>
        `;
    });
}

function updateProducts() {
    let filtered = [...products];

    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    const sortValue = sortSelect.value;

    if (sortValue === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortValue === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortValue === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sortValue === "name-desc") filtered.sort((a, b) => b.name.localeCompare(a.name));
    if (sortValue === "rating-asc") filtered.sort((a, b) => a.rating - b.rating);
    if (sortValue === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);

    displayProducts(filtered);
}

sortSelect.addEventListener("change", updateProducts);
categoryFilter.addEventListener("change", updateProducts);

displayProducts(products);
