// Default products
const DEFAULT_PRODUCTS = [
    {
        id: 1,
        name: 'Performance T-Shirt',
        description: 'Premium breathable fabric with moisture-wicking technology',
        price: 49.99,
        emoji: '👕',
        image: null
    },
    {
        id: 2,
        name: 'Elite Leggings',
        description: 'High-waist design with seamless construction for comfort',
        price: 79.99,
        emoji: '🩳',
        image: null
    },
    {
        id: 3,
        name: 'Training Shorts',
        description: 'Lightweight mesh design with internal compression shorts',
        price: 59.99,
        emoji: '⚽',
        image: null
    },
    {
        id: 4,
        name: 'Performance Hoodie',
        description: 'Technical fabric blend for warmth and breathability',
        price: 99.99,
        emoji: '🧥',
        image: null
    },
    {
        id: 5,
        name: 'Gym Backpack',
        description: 'Spacious compartments with ergonomic design for gym essentials',
        price: 89.99,
        emoji: '🎒',
        image: null
    },
    {
        id: 6,
        name: 'Sports Socks Set',
        description: 'Pack of 3 - Anti-blister technology with arch support',
        price: 34.99,
        emoji: '🧦',
        image: null
    }
];

// Storage keys
const STORAGE_KEYS = {
    products: 'hfit_products',
    settings: 'hfit_settings',
    whatsapp: 'hfit_whatsapp',
    email: 'hfit_email',
    brandName: 'hfit_brand_name'
};

// Default settings
const DEFAULT_SETTINGS = {
    whatsapp: '+201121676602',
    email: 'hello@hfit.com',
    brandName: 'H FIT'
};

// Initialize storage on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeStorage();
    setupEventListeners();
    loadSettings();
    renderProductsList();
});

// Initialize localStorage with default values if empty
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.products)) {
        localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(DEFAULT_PRODUCTS));
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Navigation menu
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            switchSection(section);
        });
    });

    // Product form
    document.getElementById('addProductBtn').addEventListener('click', openAddForm);
    document.getElementById('cancelBtn').addEventListener('click', closeForm);
    document.getElementById('editProductForm').addEventListener('submit', saveProduct);

    // Image upload handler
    document.getElementById('productImage').addEventListener('change', handleImageUpload);
    document.getElementById('removeImageBtn').addEventListener('click', removeImage);

    // Settings
    document.getElementById('saveWhatsappBtn').addEventListener('click', () => {
        const value = document.getElementById('whatsappNumber').value;
        if (value.trim()) {
            localStorage.setItem(STORAGE_KEYS.whatsapp, value);
            showToast('تم حفظ رقم WhatsApp', 'success');
        }
    });

    document.getElementById('saveEmailBtn').addEventListener('click', () => {
        const value = document.getElementById('email').value;
        if (value.trim()) {
            localStorage.setItem(STORAGE_KEYS.email, value);
            showToast('تم حفظ البريد الإلكتروني', 'success');
        }
    });

    document.getElementById('saveBrandBtn').addEventListener('click', () => {
        const value = document.getElementById('brandName').value;
        if (value.trim()) {
            localStorage.setItem(STORAGE_KEYS.brandName, value);
            showToast('تم حفظ اسم العلامة التجارية', 'success');
        }
    });

    // Backup
    document.getElementById('downloadBtn').addEventListener('click', downloadBackup);
    document.getElementById('uploadBtn').addEventListener('click', () => {
        document.getElementById('backupFile').click();
    });

    document.getElementById('backupFile').addEventListener('change', uploadBackup);
}

// Switch between sections
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all menu links
    document.querySelectorAll('.menu-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
}

// Load settings from storage
function loadSettings() {
    document.getElementById('whatsappNumber').value = localStorage.getItem(STORAGE_KEYS.whatsapp) || DEFAULT_SETTINGS.whatsapp;
    document.getElementById('email').value = localStorage.getItem(STORAGE_KEYS.email) || DEFAULT_SETTINGS.email;
    document.getElementById('brandName').value = localStorage.getItem(STORAGE_KEYS.brandName) || DEFAULT_SETTINGS.brandName;
}

// Get all products
function getProducts() {
    const data = localStorage.getItem(STORAGE_KEYS.products);
    return data ? JSON.parse(data) : DEFAULT_PRODUCTS;
}

// Save products to localStorage
function saveProductsToStorage(products) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
}

// Open add product form
function openAddForm() {
    document.getElementById('productId').value = '';
    document.getElementById('editProductForm').reset();
    document.getElementById('formTitle').textContent = 'إضافة منتج جديد';
    document.getElementById('imagePreview').classList.add('hidden');
    document.getElementById('removeImageBtn').style.display = 'none';
    document.getElementById('productForm').classList.remove('hidden');
}

// Close form
function closeForm() {
    document.getElementById('productForm').classList.add('hidden');
    document.getElementById('editProductForm').reset();
    document.getElementById('imagePreview').classList.add('hidden');
    document.getElementById('removeImageBtn').style.display = 'none';
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        showToast('حجم الصورة كبير جداً (الحد الأقصى: 2MB)', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        const imageData = event.target.result;
        const imagePreview = document.getElementById('imagePreview');
        imagePreview.src = imageData;
        imagePreview.classList.remove('hidden');
        document.getElementById('removeImageBtn').style.display = 'inline-block';
        showToast('تم تحميل الصورة بنجاح', 'success');
    };
    reader.readAsDataURL(file);
}

// Remove image
function removeImage() {
    document.getElementById('productImage').value = '';
    document.getElementById('imagePreview').classList.add('hidden');
    document.getElementById('removeImageBtn').style.display = 'none';
    showToast('تم حذف الصورة', 'success');
}

function saveProduct(e) {
    e.preventDefault();

    const products = getProducts();
    const productId = document.getElementById('productId').value;
    const imagePreview = document.getElementById('imagePreview');
    
    const newProduct = {
        id: productId || Date.now(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        emoji: document.getElementById('productEmoji').value || '📦',
        image: imagePreview.classList.contains('hidden') ? null : imagePreview.src
    };

    if (productId) {
        // Edit existing product
        const index = products.findIndex(p => p.id == productId);
        if (index !== -1) {
            products[index] = newProduct;
            showToast('تم تحديث المنتج بنجاح', 'success');
        }
    } else {
        // Add new product
        products.push(newProduct);
        showToast('تم إضافة المنتج بنجاح', 'success');
    }

    saveProductsToStorage(products);
    renderProductsList();
    closeForm();
    updateMainSite();
}

// Render products list
function renderProductsList() {
    const products = getProducts();
    const listContainer = document.getElementById('productsList');

    if (products.length === 0) {
        listContainer.innerHTML = '<p class="empty-state">لا توجد منتجات حالياً</p>';
        return;
    }

    listContainer.innerHTML = products.map(product => `
        <div class="product-item">
            <div class="product-header">
                ${product.image ? `<img src="${product.image}" alt="${product.name}" class="product-thumbnail">` : `<div class="product-emoji">${product.emoji}</div>`}
                <button class="btn-secondary btn-small" onclick="deleteProduct(${product.id})" style="background-color: var(--danger); color: white; border-color: var(--danger);">حذف</button>
            </div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-actions">
                <button class="btn-primary btn-small" onclick="editProduct(${product.id})">تعديل</button>
            </div>
        </div>
    `).join('');
}

// Edit product
function editProduct(id) {
    const products = getProducts();
    const product = products.find(p => p.id == id);

    if (product) {
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productEmoji').value = product.emoji || '📦';
        document.getElementById('formTitle').textContent = 'تعديل المنتج';
        
        // Load image if exists
        const imagePreview = document.getElementById('imagePreview');
        if (product.image) {
            imagePreview.src = product.image;
            imagePreview.classList.remove('hidden');
            document.getElementById('removeImageBtn').style.display = 'inline-block';
        } else {
            imagePreview.classList.add('hidden');
            document.getElementById('removeImageBtn').style.display = 'none';
        }
        
        document.getElementById('productForm').classList.remove('hidden');
        document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete product
function deleteProduct(id) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        let products = getProducts();
        products = products.filter(p => p.id != id);
        saveProductsToStorage(products);
        renderProductsList();
        showToast('تم حذف المنتج بنجاح', 'success');
        updateMainSite();
    }
}

// Download backup
function downloadBackup() {
    const products = getProducts();
    const whatsapp = localStorage.getItem(STORAGE_KEYS.whatsapp) || DEFAULT_SETTINGS.whatsapp;
    const email = localStorage.getItem(STORAGE_KEYS.email) || DEFAULT_SETTINGS.email;
    const brandName = localStorage.getItem(STORAGE_KEYS.brandName) || DEFAULT_SETTINGS.brandName;

    const backup = {
        timestamp: new Date().toISOString(),
        products,
        settings: {
            whatsapp,
            email,
            brandName
        }
    };

    const dataStr = JSON.stringify(backup, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hfit-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('تم تحميل النسخة الاحتياطية', 'success');
}

// Upload backup
function uploadBackup(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const backup = JSON.parse(event.target.result);

            if (!backup.products || !Array.isArray(backup.products)) {
                showToast('ملف النسخة الاحتياطية غير صحيح', 'error');
                return;
            }

            // Restore data
            saveProductsToStorage(backup.products);
            if (backup.settings) {
                localStorage.setItem(STORAGE_KEYS.whatsapp, backup.settings.whatsapp || DEFAULT_SETTINGS.whatsapp);
                localStorage.setItem(STORAGE_KEYS.email, backup.settings.email || DEFAULT_SETTINGS.email);
                localStorage.setItem(STORAGE_KEYS.brandName, backup.settings.brandName || DEFAULT_SETTINGS.brandName);
            }

            loadSettings();
            renderProductsList();
            updateMainSite();
            showToast('تم استعادة النسخة الاحتياطية بنجاح', 'success');
        } catch (error) {
            showToast('خطأ في استعادة النسخة الاحتياطية', 'error');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Update main site with new products
function updateMainSite() {
    // This function communicates with the main site to update products
    // It will be called whenever products are modified
    window.dispatchEvent(new CustomEvent('hfit-products-updated', {
        detail: { products: getProducts() }
    }));
}
