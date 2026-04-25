// رقم الواتساب الخاص بالمتجر
const WHATSAPP_NUMBER = '201121676602';

// تحميل المنتجات من التخزين المحلي
let products = JSON.parse(localStorage.getItem('hfitProducts')) || [
    {
        id: 1,
        name: 'قميص كتان فاخر',
        price: 299,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23d4af37;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23a88432;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="300" height="400" fill="url(%23grad1)"/%3E%3Ctext x="150" y="200" font-size="24" fill="white" text-anchor="middle" font-family="Arial" font-weight="bold"%3Eقميص كتان فاخر%3C/text%3E%3C/svg%3E'
    },
    {
        id: 2,
        name: 'بنطال عصري',
        price: 399,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="grad2" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23fbbf24;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23d4af37;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="300" height="400" fill="url(%23grad2)"/%3E%3Ctext x="150" y="200" font-size="24" fill="black" text-anchor="middle" font-family="Arial" font-weight="bold"%3Eبنطال عصري%3C/text%3E%3C/svg%3E'
    },
    {
        id: 3,
        name: 'جاكيت جلد أسود',
        price: 599,
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="grad3" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23333333;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23000000;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="300" height="400" fill="url(%23grad3)"/%3E%3Ctext x="150" y="200" font-size="24" fill="%23fbbf24" text-anchor="middle" font-family="Arial" font-weight="bold"%3Eجاكيت جلد أسود%3C/text%3E%3C/svg%3E'
    }
];

let productIdCounter = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

// دالة لحفظ المنتجات
function saveProducts() {
    localStorage.setItem('hfitProducts', JSON.stringify(products));
}

// دالة لإنشاء رابط الواتساب
function createWhatsappLink(productName) {
    const message = `مرحباً، أود الاستفسار عن منتج: ${productName}`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// دالة لعرض المنتجات
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="relative">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="absolute top-2 right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    جديد
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price} ج.م</p>
                <a href="${createWhatsappLink(product.name)}" target="_blank" rel="noopener noreferrer" class="whatsapp-btn">
                    <span>💬</span>
                    <span>طلب عبر واتساب</span>
                </a>
                <button onclick="deleteProduct(${index})" class="delete-btn">
                    حذف المنتج
                </button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// دالة لحذف المنتج
function deleteProduct(index) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        products.splice(index, 1);
        saveProducts();
        renderProducts();
    }
}

// معالجة نموذج إضافة المنتج
document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const imageInput = document.getElementById('productImage');

    if (!imageInput.files[0]) {
        alert('يرجى اختيار صورة للمنتج');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const newProduct = {
            id: productIdCounter++,
            name: name,
            price: price,
            image: e.target.result
        };

        products.unshift(newProduct);
        saveProducts();
        renderProducts();

        // إعادة تعيين النموذج
        document.getElementById('productForm').reset();
        document.getElementById('imagePreview').style.display = 'none';
        document.getElementById('uploadText').style.display = 'block';

        // تمرير سلس إلى قسم المنتجات
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });

        alert('تم إضافة المنتج بنجاح! ✨');
    };

    reader.readAsDataURL(imageInput.files[0]);
});

// معالجة السحب والإفلات للصور
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('productImage');
const imagePreview = document.getElementById('imagePreview');
const uploadText = document.getElementById('uploadText');

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        handleImageSelection();
    }
});

fileInput.addEventListener('change', handleImageSelection);

function handleImageSelection() {
    if (fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadText.style.display = 'none';
        };
        reader.readAsDataURL(fileInput.files[0]);
    }
}

// زر "تسوق الآن" ينقل إلى المنتجات
document.getElementById('shopBtn').addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

// تحميل المنتجات عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // إضافة تأثيرات الحركة عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// إضافة رسالة ترحيب
console.log('%c🎉 مرحباً بك في H FIT - الملابس الفاخرة', 'color: #fbbf24; font-size: 16px; font-weight: bold;');
console.log('%cللدعم والاستفسارات: واتساب +201121676602', 'color: #25d366; font-size: 14px;');
