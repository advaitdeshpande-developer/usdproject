// Mock Product Data
const products = [
    {
        id: 1,
        title: "Sony Ultra-Noise Cancelling Over-Ear Headphones",
        brand: "Sony",
        price: 299.99,
        oldPrice: 399.99,
        discount: "25% OFF",
        rating: 4.8,
        reviews: 2450,
        image: "images/product_1.png"
    },
    {
        id: 2,
        title: "Apple Watch Series 9 GPS, 45mm Midnight Aluminum Case",
        brand: "Apple",
        price: 429.00,
        oldPrice: 479.00,
        discount: "10% OFF",
        rating: 4.9,
        reviews: 8320,
        image: "images/product_2.png"
    },
    {
        id: 3,
        title: "Nike Air Max 2024 Running Shoes for Men",
        brand: "Nike",
        price: 130.00,
        oldPrice: 160.00,
        discount: "18% OFF",
        rating: 4.6,
        reviews: 1205,
        image: "images/product_3.png"
    },
    {
        id: 4,
        title: "Samsung 4K Crystal UHD Smart TV 55 Inch",
        brand: "Samsung",
        price: 450.00,
        oldPrice: 600.00,
        discount: "25% OFF",
        rating: 4.7,
        reviews: 3120,
        image: "images/product_4.png"
    }
];

// Utility function to generate rating stars
function generateStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<i class="fa-solid fa-star active"></i>';
        } else {
            starsHtml += '<i class="fa-solid fa-star inactive"></i>';
        }
    }
    return starsHtml;
}

// Function to render products
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${product.discount ? `<div class="discount-badge">${product.discount}</div>` : ''}
            <img src="${product.image}" alt="${product.title}" class="product-img" onerror="this.src='https://placehold.co/400x300/e0e0e0/555555?text=Product+Image'">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span class="reviews-count">(${product.reviews.toLocaleString()})</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="add-to-cart-btn" data-id="${product.id}">
                <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
        `;
        productGrid.appendChild(card);

        // Redirect to product page when clicking on the card
        card.addEventListener('click', () => {
            window.location.href = 'product.html';
        });
    });

    // Add event listeners for the "Add to Cart" buttons
    const btns = document.querySelectorAll('.add-to-cart-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const btnEl = e.currentTarget;
            e.stopPropagation(); // Avoid triggering card click
            const originalText = btnEl.innerHTML;
            btnEl.innerHTML = '<i class="fa-solid fa-check"></i> Added';
            btnEl.style.backgroundColor = '#4caf50';
            btnEl.style.color = 'white';
            btnEl.style.borderColor = '#4caf50';
            
            // Update cart badge mock functionality
            const badge = document.querySelector('.cart-badge');
            if(badge) {
                let count = parseInt(badge.innerText);
                badge.innerText = count + 1;
                // micro animation
                badge.style.transform = 'scale(1.5)';
                setTimeout(() => { badge.style.transform = 'scale(1)'; }, 200);
            }

            // revert button after 2 seconds
            setTimeout(() => {
                btnEl.innerHTML = originalText;
                btnEl.style.backgroundColor = '';
                btnEl.style.color = '';
                btnEl.style.borderColor = '';
            }, 2000);
        });
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
