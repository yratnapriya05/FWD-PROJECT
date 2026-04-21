// User profile (name, phone, address) - stored in localStorage
function getUserProfile() {
    try {
        return JSON.parse(localStorage.getItem('userProfile')) || { name: '', phone: '', address: '', city: '', zipCode: '' };
    } catch (e) {
        return { name: '', phone: '', address: '', city: '', zipCode: '' };
    }
}

function setUserProfile(profile) {
    const current = getUserProfile();
    const merged = { ...current, ...profile };
    localStorage.setItem('userProfile', JSON.stringify(merged));
}

// Catalog data (Restaurants + Foods) stored in localStorage
const CATALOG_VERSION_KEY = 'sof_catalog_version';
const RESTAURANTS_KEY = 'sof_restaurants';
const FOODS_KEY = 'sof_foods';
const CATALOG_VERSION = 'v1-indian';

function getRestaurants() {
    try {
        return JSON.parse(localStorage.getItem(RESTAURANTS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function setRestaurants(restaurants) {
    localStorage.setItem(RESTAURANTS_KEY, JSON.stringify(restaurants));
}

function getFoods() {
    try {
        return JSON.parse(localStorage.getItem(FOODS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function setFoods(foods) {
    localStorage.setItem(FOODS_KEY, JSON.stringify(foods));
}

function ensureCatalogInitialized() {
    const currentVersion = localStorage.getItem(CATALOG_VERSION_KEY);
    const existingRestaurants = getRestaurants();
    const existingFoods = getFoods();

    // If catalog already exists, keep it — but apply small migrations/fixes.
    if (currentVersion === CATALOG_VERSION && existingRestaurants.length && existingFoods.length) {
        // Fix: Vada Pav should have a Vada Pav photo (not generic).
        const foods = existingFoods.map(f => {
            if (normalize(f.name) === 'vada pav') {
                return {
                    ...f,
                    imageUrl: '/Users/priya/.cursor/projects/Users-priya-Desktop-FWD-PROJECT/assets/Image_10-03-26_at_1.10_PM-c23fce73-36c9-4062-9375-4d627b2d888a.png'
                };
            }
            return f;
        });
        setFoods(foods);
        return;
    }
    if (existingRestaurants.length || existingFoods.length) {
        // If user already has a custom catalog, don't overwrite it—just set version marker.
        localStorage.setItem(CATALOG_VERSION_KEY, currentVersion || 'custom');
        return;
    }

    const restaurants = [
        {
            id: '1',
            name: 'Mumbai Spice Kitchen',
            cuisine: 'Indian • Street Food • Maharashtrian',
            rating: '4.7',
            eta: '25-35 min',
            imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=400&fit=crop'
        },
        {
            id: '2',
            name: 'Delhi Tandoor House',
            cuisine: 'Indian • North Indian • Tandoori',
            rating: '4.8',
            eta: '30-40 min',
            imageUrl: 'https://images.unsplash.com/photo-1604908177225-6ddc0d6e30b7?w=800&h=400&fit=crop'
        },
        {
            id: '3',
            name: 'Hyderabad Biryani Hub',
            cuisine: 'Indian • Biryani • Hyderabadi',
            rating: '4.9',
            eta: '35-45 min',
            imageUrl: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&h=400&fit=crop'
        },
        {
            id: '4',
            name: 'Chennai Dosa Corner',
            cuisine: 'Indian • South Indian • Dosa',
            rating: '4.6',
            eta: '20-30 min',
            imageUrl: 'https://images.unsplash.com/photo-1668236543090-7a7f39b8f6e1?w=800&h=400&fit=crop'
        },
        {
            id: '5',
            name: 'Punjab Dhaba Express',
            cuisine: 'Indian • Punjabi • Curry',
            rating: '4.7',
            eta: '30-45 min',
            imageUrl: 'https://images.unsplash.com/photo-1626509653291-05b54c8bcd37?w=800&h=400&fit=crop'
        },
        {
            id: '6',
            name: 'Kolkata Sweets & Snacks',
            cuisine: 'Indian • Bengali • Desserts',
            rating: '4.5',
            eta: '25-40 min',
            imageUrl: 'https://images.unsplash.com/photo-1625944525533-473f1a3b6e0b?w=800&h=400&fit=crop'
        }
    ];

    const foods = [
        // 1 - Mumbai
        {
            id: 'f1',
            restaurantId: '1',
            name: 'Pav Bhaji',
            description: 'Spicy mashed vegetable curry with buttered pav.',
            price: 6.99,
            imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&h=600&fit=crop'
        },
        {
            id: 'f2',
            restaurantId: '1',
            name: 'Vada Pav',
            description: 'Mumbai’s iconic spicy potato fritter burger.',
            price: 3.99,
            imageUrl: '/Users/priya/.cursor/projects/Users-priya-Desktop-FWD-PROJECT/assets/Image_10-03-26_at_1.10_PM-c23fce73-36c9-4062-9375-4d627b2d888a.png'
        },
        {
            id: 'f3',
            restaurantId: '1',
            name: 'Misal Pav',
            description: 'Sprouts curry topped with farsan, served with pav.',
            price: 5.99,
            imageUrl: 'https://images.unsplash.com/photo-1604908554027-5d4fdbe3d5c0?w=800&h=600&fit=crop'
        },

        // 2 - Delhi
        {
            id: 'f4',
            restaurantId: '2',
            name: 'Paneer Tikka',
            description: 'Char-grilled paneer with spices and mint chutney.',
            price: 8.99,
            imageUrl: 'https://images.unsplash.com/photo-1668236542115-35a3317bea8e?w=800&h=600&fit=crop'
        },
        {
            id: 'f5',
            restaurantId: '2',
            name: 'Butter Chicken',
            description: 'Creamy tomato gravy with tender chicken pieces.',
            price: 11.99,
            imageUrl: 'https://images.unsplash.com/photo-1604908177230-6a5f9e8d0a6c?w=800&h=600&fit=crop'
        },
        {
            id: 'f6',
            restaurantId: '2',
            name: 'Garlic Naan',
            description: 'Soft naan brushed with garlic butter.',
            price: 2.99,
            imageUrl: 'https://images.unsplash.com/photo-1604908554145-98b36d996843?w=800&h=600&fit=crop'
        },

        // 3 - Hyderabad
        {
            id: 'f7',
            restaurantId: '3',
            name: 'Hyderabadi Chicken Biryani',
            description: 'Aromatic basmati rice with spiced chicken.',
            price: 10.99,
            imageUrl: 'https://images.unsplash.com/photo-1631515242808-497c3d8f9ebf?w=800&h=600&fit=crop'
        },
        {
            id: 'f8',
            restaurantId: '3',
            name: 'Mutton Biryani',
            description: 'Slow-cooked biryani with tender mutton pieces.',
            price: 12.99,
            imageUrl: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=800&h=600&fit=crop'
        },
        {
            id: 'f9',
            restaurantId: '3',
            name: 'Mirchi Ka Salan',
            description: 'Spicy chili curry, perfect biryani side.',
            price: 4.49,
            imageUrl: 'https://images.unsplash.com/photo-1604908177522-3dce4f2c2af9?w=800&h=600&fit=crop'
        },

        // 4 - Chennai
        {
            id: 'f10',
            restaurantId: '4',
            name: 'Masala Dosa',
            description: 'Crispy dosa stuffed with spiced potato masala.',
            price: 7.49,
            imageUrl: 'https://images.unsplash.com/photo-1668236543090-7a7f39b8f6e1?w=800&h=600&fit=crop'
        },
        {
            id: 'f11',
            restaurantId: '4',
            name: 'Idli Sambhar',
            description: 'Steamed idlis with sambhar and coconut chutney.',
            price: 5.49,
            imageUrl: 'https://images.unsplash.com/photo-1610192244261-3f33de3f86a6?w=800&h=600&fit=crop'
        },
        {
            id: 'f12',
            restaurantId: '4',
            name: 'Medu Vada',
            description: 'Crispy lentil donuts served with sambhar.',
            price: 4.99,
            imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop'
        },

        // 5 - Punjab
        {
            id: 'f13',
            restaurantId: '5',
            name: 'Chole Bhature',
            description: 'Spiced chickpeas with fluffy bhature.',
            price: 8.49,
            imageUrl: 'https://images.unsplash.com/photo-1626509653291-05b54c8bcd37?w=800&h=600&fit=crop'
        },
        {
            id: 'f14',
            restaurantId: '5',
            name: 'Dal Makhani',
            description: 'Creamy slow-cooked black lentils.',
            price: 9.49,
            imageUrl: 'https://images.unsplash.com/photo-1604908177151-4cb5e8b66216?w=800&h=600&fit=crop'
        },
        {
            id: 'f15',
            restaurantId: '5',
            name: 'Tandoori Chicken',
            description: 'Smoky, spicy, roasted chicken (tandoor style).',
            price: 12.49,
            imageUrl: 'https://images.unsplash.com/photo-1604908554156-437baf2dba70?w=800&h=600&fit=crop'
        },

        // 6 - Kolkata
        {
            id: 'f16',
            restaurantId: '6',
            name: 'Samosa (2 pcs)',
            description: 'Crispy pastry stuffed with spicy potato filling.',
            price: 3.49,
            imageUrl: 'https://images.unsplash.com/photo-1604908554206-5b3f4f5a4c2b?w=800&h=600&fit=crop'
        },
        {
            id: 'f17',
            restaurantId: '6',
            name: 'Gulab Jamun (2 pcs)',
            description: 'Soft milk dumplings soaked in sugar syrup.',
            price: 3.99,
            imageUrl: 'https://images.unsplash.com/photo-1625944525533-473f1a3b6e0b?w=800&h=600&fit=crop'
        },
        {
            id: 'f18',
            restaurantId: '6',
            name: 'Rasgulla (2 pcs)',
            description: 'Spongy cottage-cheese balls in light syrup.',
            price: 3.99,
            imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=600&fit=crop'
        }
    ];

    setRestaurants(restaurants);
    setFoods(foods);
    localStorage.setItem(CATALOG_VERSION_KEY, CATALOG_VERSION);
}

function normalize(str) {
    return (str || '').toString().trim().toLowerCase();
}

function searchFoods(query) {
    const q = normalize(query);
    if (!q) return [];
    return getFoods().filter(f => normalize(f.name).includes(q));
}

function addFoodItem(food) {
    const foods = getFoods();
    const id = `f_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    foods.unshift({ id, ...food });
    setFoods(foods);
    return id;
}

function removeFoodItem(foodId) {
    const foods = getFoods().filter(f => f.id !== foodId);
    setFoods(foods);
}

function renderRestaurantCards(containerEl, query) {
    if (!containerEl) return;
    const q = normalize(query);
    const restaurants = getRestaurants().filter(r => {
        if (!q) return true;
        return normalize(r.name).includes(q) || normalize(r.cuisine).includes(q);
    });

    containerEl.innerHTML = restaurants
        .map(
            r => `
            <div class="restaurant-card" onclick="window.location.href='menu.html?restaurant=${r.id}'">
                <img src="${r.imageUrl}" alt="${r.name}" class="restaurant-image">
                <div class="restaurant-info">
                    <div class="restaurant-name">${r.name}</div>
                    <div class="restaurant-cuisine">${r.cuisine}</div>
                    <div class="restaurant-rating">⭐ ${r.rating} • ${r.eta}</div>
                </div>
            </div>
        `
        )
        .join('');
}

function renderFoodCards(containerEl, foods) {
    if (!containerEl) return;
    containerEl.innerHTML = foods
        .map(
            f => `
            <div class="food-card">
                <img src="${f.imageUrl}" alt="${f.name}" class="food-image">
                <div class="food-info">
                    <div class="food-name">${f.name}</div>
                    <div class="food-description">${f.description || ''}</div>
                    <div class="food-footer">
                        <div class="food-price">$${Number(f.price).toFixed(2)}</div>
                        <button class="btn-add-cart" onclick="addToCart('${String(f.name).replace(/'/g, "\\'")}', ${Number(f.price)}, '${f.imageUrl}')">Add to Cart</button>
                    </div>
                </div>
            </div>
        `
        )
        .join('');
}

function renderMenuPage() {
    const grid = document.getElementById('foodGrid');
    if (!grid) return;

    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = urlParams.get('restaurant');
    const restaurants = getRestaurants();
    const restaurant = restaurants.find(r => r.id === restaurantId);

    const titleEl = document.getElementById('restaurantTitle');
    const subtitleEl = document.getElementById('restaurantSubtitle');

    if (restaurant && titleEl) titleEl.textContent = `${restaurant.name} Menu`;
    if (subtitleEl) subtitleEl.textContent = restaurant ? restaurant.cuisine : 'Search and order your favorite food';

    const searchInput = document.getElementById('menuSearchInput');
    const query = searchInput ? searchInput.value : '';

    let foods = getFoods();
    if (restaurantId) foods = foods.filter(f => f.restaurantId === restaurantId);
    if (normalize(query)) foods = foods.filter(f => normalize(f.name).includes(normalize(query)));

    renderFoodCards(grid, foods);
}

function renderAdminPage() {
    const adminRoot = document.getElementById('adminRoot');
    if (!adminRoot) return;

    const restaurants = getRestaurants();
    const foods = getFoods();

    const restaurantOptions = restaurants
        .map(r => `<option value="${r.id}">${r.name}</option>`)
        .join('');

    adminRoot.innerHTML = `
        <div class="admin-panel">
            <h2 style="margin-bottom: 15px;">Admin: Manage Food Items</h2>
            <p style="color:#7f8c8d; margin-bottom: 20px;">Add or remove food items. Changes will appear on Dashboard, Menu, and Tracking.</p>

            <form id="addFoodForm" class="admin-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="adminFoodName">Food Name</label>
                        <input id="adminFoodName" type="text" required placeholder="e.g. Paneer Butter Masala">
                    </div>
                    <div class="form-group">
                        <label for="adminFoodPrice">Price ($)</label>
                        <input id="adminFoodPrice" type="number" step="0.01" min="0" required placeholder="e.g. 9.99">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="adminRestaurant">Restaurant</label>
                        <select id="adminRestaurant" required>${restaurantOptions}</select>
                    </div>
                    <div class="form-group">
                        <label for="adminFoodImage">Image URL</label>
                        <input id="adminFoodImage" type="url" required placeholder="Paste an image link">
                    </div>
                </div>
                <div class="form-group">
                    <label for="adminFoodDesc">Description</label>
                    <input id="adminFoodDesc" type="text" required placeholder="Short description">
                </div>
                <button class="btn-primary" type="submit" style="max-width: 260px;">Add Food Item</button>
            </form>

            <h3 style="margin: 25px 0 10px;">Current Food Items</h3>
            <div class="admin-food-list">
                ${foods
                    .map(f => {
                        const r = restaurants.find(x => x.id === f.restaurantId);
                        return `
                            <div class="admin-food-row">
                                <div class="admin-food-left">
                                    <img src="${f.imageUrl}" alt="${f.name}">
                                    <div>
                                        <div style="font-weight:700;">${f.name}</div>
                                        <div style="color:#7f8c8d; font-size:0.9rem;">${r ? r.name : 'Unknown'} • $${Number(f.price).toFixed(2)}</div>
                                    </div>
                                </div>
                                <button class="remove-btn" type="button" data-remove-id="${f.id}">Remove</button>
                            </div>
                        `;
                    })
                    .join('')}
            </div>
        </div>
    `;

    document.getElementById('addFoodForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('adminFoodName').value.trim();
        const price = Number(document.getElementById('adminFoodPrice').value);
        const restaurantId = document.getElementById('adminRestaurant').value;
        const imageUrl = document.getElementById('adminFoodImage').value.trim();
        const description = document.getElementById('adminFoodDesc').value.trim();

        if (!name || !description || !imageUrl || !restaurantId || Number.isNaN(price)) return;
        addFoodItem({ restaurantId, name, description, price, imageUrl });
        renderAdminPage();
    });

    adminRoot.querySelectorAll('[data-remove-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-remove-id');
            removeFoodItem(id);
            renderAdminPage();
        });
    });
}

// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    ensureCatalogInitialized();

    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (email && password) {
                // Store user session
                sessionStorage.setItem('userEmail', email);
                sessionStorage.setItem('isLoggedIn', 'true');
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // Check if user is logged in for protected pages
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage !== 'index.html' && currentPage !== 'signup.html' && !isLoggedIn) {
        window.location.href = 'index.html';
    }
    
    // Update cart badge
    updateCartBadge();
    
    // Initialize cart if not exists
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }

    // Render pages that are data-driven
    renderMenuPage();
    renderAdminPage();
});

// Cart functionality
function addToCart(foodName, foodPrice, foodImage) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.name === foodName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: foodName,
            price: parseFloat(foodPrice),
            image: foodImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Show notification
    showNotification(`${foodName} added to cart!`);
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Reload cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        location.reload();
    }
}

function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            removeFromCart(index);
            return;
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge();
        
        // Reload cart page if on cart page
        if (window.location.pathname.includes('cart.html')) {
            location.reload();
        }
    }
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function getCartTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
