// A static mock dataset of products
const allProducts = [
    {
        id: 1,
        name: "Classic T-Shirt",
        category: "Apparel",
        price: 25.00,
        rating: 4.5,
        imageUrl: "https://placehold.co/600x400/D9E2F7/4A64A2?text=T-Shirt"
    },
    {
        id: 2,
        name: "Noise-Cancelling Headphones",
        category: "Electronics",
        price: 199.99,
        rating: 4.8,
        imageUrl: "https://placehold.co/600x400/C8F0E4/3C8F6A?text=Headphones"
    },
    {
        id: 3,
        name: "Ergonomic Office Chair",
        category: "Home & Office",
        price: 250.00,
        rating: 4.2,
        imageUrl: "https://placehold.co/600x400/F0E4C8/8F6A3C?text=Chair"
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "Footwear",
        price: 85.50,
        rating: 4.7,
        imageUrl: "https://placehold.co/600x400/E4D0F8/8C6AD3?text=Shoes"
    },
    {
        id: 5,
        name: "Smartphone",
        category: "Electronics",
        price: 799.00,
        rating: 4.9,
        imageUrl: "https://placehold.co/600x400/A0E7FD/0D47A1?text=Smartphone"
    },
    {
        id: 6,
        name: "Leather Wallet",
        category: "Accessories",
        price: 45.00,
        rating: 4.0,
        imageUrl: "https://placehold.co/600x400/E9D8D3/A15B4C?text=Wallet"
    },
    {
        id: 7,
        name: "Smart TV",
        category: "Electronics",
        price: 549.99,
        rating: 4.6,
        imageUrl: "https://placehold.co/600x400/CFE8C4/4CAF50?text=TV"
    },
    {
        id: 8,
        name: "Cookbook",
        category: "Books",
        price: 30.00,
        rating: 4.1,
        imageUrl: "https://placehold.co/600x400/FFC999/FF6B00?text=Cookbook"
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 75.00,
        rating: 4.3,
        imageUrl: "https://placehold.co/600x400/B2D8D8/1E90FF?text=Speaker"
    },
    {
        id: 10,
        name: "Yoga Mat",
        category: "Fitness",
        price: 50.00,
        rating: 4.4,
        imageUrl: "https://placehold.co/600x400/FFB6C1/FF1493?text=Yoga+Mat"
    }
];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');
const emptyMessage = document.getElementById('empty-message');

let currentProducts = [...allProducts];
let currentCategory = 'All';
let currentSortBy = 'default';

// Function to render products on the page
function renderProducts(products) {
    productsGrid.innerHTML = ''; // Clear previous products

    if (products.length === 0) {
        emptyMessage.classList.remove('hidden');
    } else {
        emptyMessage.classList.add('hidden');
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                </div>
                <div class="product-content">
                    <div class="product-category">
                        <i class="fa-solid fa-tag"></i>
                        <span>${product.category}</span>
                    </div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-info">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${product.rating.toFixed(1)}</span>
                        </div>
                    </div>
                    <button class="add-to-cart-btn">Add to Cart</button>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });
    }
}

// Function to filter products
function filterProducts() {
    let filtered = allProducts;
    if (currentCategory !== 'All') {
        filtered = allProducts.filter(product => product.category === currentCategory);
    }
    currentProducts = filtered;
    sortProducts();
}

// Function to sort products
function sortProducts() {
    let sorted = [...currentProducts];
    if (currentSortBy === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (currentSortBy === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (currentSortBy === 'rating-desc') {
        sorted.sort((a, b) => b.rating - a.rating);
    }
    renderProducts(sorted);
}

// Event listeners for filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active class for buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        currentCategory = button.dataset.category;
        filterProducts();
    });
});

// Event listener for sort dropdown
sortSelect.addEventListener('change', (event) => {
    currentSortBy = event.target.value;
    sortProducts();
});

// Initial render of all products
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(allProducts);
});
