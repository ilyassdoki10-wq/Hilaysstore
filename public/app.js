// État global
let currentProduct = null;
let cart = [];
let isAuthenticated = false;

// ==================== INITIALISATION ====================
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCategories();
    setupAuthListeners();
    updateCartCount();
    checkAuthStatus();
});

// ==================== AUTHENTIFICATION ====================
function toggleAuth() {
    document.getElementById('authModal').classList.toggle('hidden');
}

function checkAuthStatus() {
    // Vérifier si l'utilisateur est connecté via un appel API
    // Pour cette démo, on suppose qu'il ne l'est pas
    isAuthenticated = false;
}

function setupAuthListeners() {
    // Onglets d'authentification
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            e.target.classList.add('active');
            document.getElementById(e.target.dataset.tab + 'Tab').classList.add('active');
        });
    });

    // Formulaire de connexion
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target[0].value;
        const password = e.target[1].value;

        fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                isAuthenticated = true;
                toggleAuth();
                alert('Connexion réussie!');
            } else {
                alert('Erreur: ' + data.error);
            }
        });
    });

    // Formulaire d'inscription
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = e.target[0].value;
        const email = e.target[1].value;
        const phone = e.target[2].value;
        const password = e.target[3].value;

        fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                isAuthenticated = true;
                toggleAuth();
                alert('Inscription réussie!');
            } else {
                alert('Erreur: ' + data.error);
            }
        });
    });
}

// ==================== PRODUITS ====================
function loadProducts() {
    fetch('/api/products')
        .then(res => res.json())
        .then(products => displayProducts(products));
}

function loadCategories() {
    fetch('/api/categories')
        .then(res => res.json())
        .then(categories => {
            const select = document.getElementById('categoryFilter');
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat.id;
                option.textContent = cat.name;
                select.appendChild(option);
            });
        });
}

function displayProducts(products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">Aucun produit trouvé</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => showProductDetail(product.id);

        const discount = product.old_price ? Math.round((1 - product.price / product.old_price) * 100) : 0;

        card.innerHTML = `
            <div class="product-image">👗</div>
            <div class="product-content">
                <div class="product-category">${product.gender}</div>
                <h3 class="product-name">${product.name}</h3>
                <span class="product-condition">${product.condition}</span>
                <div class="product-pricing">
                    <span class="product-price">${product.price} MAD</span>
                    ${product.old_price ? `
                        <span class="product-old-price">${product.old_price} MAD</span>
                        <span style="color: var(--danger); font-weight: bold;">-${discount}%</span>
                    ` : ''}
                </div>
                <div class="product-info">
                    <p>🏷️ ${product.brand} • 👕 Taille: ${product.size} • 🎨 ${product.color}</p>
                </div>
                <button class="product-card-btn">Voir les détails</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showProductDetail(id) {
    fetch(`/api/products/${id}`)
        .then(res => res.json())
        .then(product => {
            currentProduct = product;
            document.getElementById('productName').textContent = product.name;
            document.getElementById('productImage').textContent = '👗';
            document.getElementById('productPrice').textContent = `${product.price} MAD`;
            document.getElementById('productOldPrice').textContent = product.old_price ? `${product.old_price} MAD` : '';
            document.getElementById('productCondition').textContent = product.condition;
            document.getElementById('productBrand').textContent = product.brand;
            document.getElementById('productSize').textContent = product.size;
            document.getElementById('productColor').textContent = product.color;
            document.getElementById('productDescription').textContent = product.description;
            document.getElementById('quantityInput').value = 1;
            document.getElementById('productModal').classList.remove('hidden');
        });
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function increaseQuantity() {
    document.getElementById('quantityInput').value = parseInt(document.getElementById('quantityInput').value) + 1;
}

function decreaseQuantity() {
    const qty = parseInt(document.getElementById('quantityInput').value);
    if (qty > 1) document.getElementById('quantityInput').value = qty - 1;
}

// ==================== PANIER ====================
function addToCart() {
    if (!isAuthenticated) {
        alert('Veuillez vous connecter d\'abord');
        toggleAuth();
        return;
    }

    const quantity = parseInt(document.getElementById('quantityInput').value);

    fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: currentProduct.id, quantity })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            cart.push({ ...currentProduct, quantity });
            updateCartCount();
            closeProductModal();
            alert('Produit ajouté au panier!');
        }
    });
}

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cart.length;
}

function openCart() {
    document.getElementById('cartDrawer').classList.remove('hidden');
    renderCart();
}

function closeCart() {
    document.getElementById('cartDrawer').classList.add('hidden');
}

function renderCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Votre panier est vide</p>';
        return;
    }

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">👗</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} MAD x ${item.quantity}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Supprimer</button>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
    });

    // Calcul livraison
    let shipping = subtotal >= 500 ? 0 : 35;

    document.getElementById('subtotal').textContent = `${subtotal} MAD`;
    document.getElementById('shipping').textContent = `${shipping} MAD`;
    document.getElementById('total').textContent = `${subtotal + shipping} MAD`;
    document.getElementById('checkoutTotal').textContent = `${subtotal + shipping} MAD`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// ==================== CHECKOUT ====================
function goToCheckout() {
    if (cart.length === 0) {
        alert('Votre panier est vide');
        return;
    }

    closeCart();
    document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.add('hidden');
}

function updateShipping() {
    renderCart();
}

document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {
        delivery_city: formData.get('delivery_city'),
        delivery_address: formData.get('delivery_address'),
        delivery_method: formData.get('delivery_method')
    };

    fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        if (response.success) {
            alert(`Commande #${response.order_id} confirmée! Total: ${response.total} MAD`);
            cart = [];
            updateCartCount();
            closeCheckout();
        }
    });
});

// ==================== FILTRES ====================
function applyFilters() {
    const gender = document.getElementById('genderFilter').value;
    const category = document.getElementById('categoryFilter').value;
    const search = document.getElementById('searchInput').value;
    const sort = document.getElementById('sortFilter').value;

    let url = '/api/products?';
    if (gender) url += `gender=${gender}&`;
    if (category) url += `category=${category}&`;
    if (search) url += `search=${search}&`;
    if (sort) url += `sort=${sort}`;

    fetch(url)
        .then(res => res.json())
        .then(products => displayProducts(products));
}

function resetFilters() {
    document.getElementById('genderFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('sortFilter').value = '';
    loadProducts();
}

// ==================== ÉVÉNEMENTS ====================
document.querySelector('.cart-link')?.addEventListener('click', openCart);
