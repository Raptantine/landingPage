document.addEventListener('DOMContentLoaded', () => {
    let cart = [];
    let selectedProduct = null;

    const sizeModal = document.getElementById('size-modal');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartIcon = document.getElementById('cart-icon');
    const closeCart = document.getElementById('close-cart');
    const closeModal = document.getElementById('close-modal');
    const confirmAddBtn = document.getElementById('confirm-add-cart');
    const productCards = document.querySelectorAll('.product-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productDescriptions = {
        "HOPESFALL BLACK T-SHIRT": "Heavyweight Black Cotton 16s. High-quality plastisol ink. Regular fit. Made for durability and comfort in the pit.",
        "HOPESFALL WHITE T-SHIRT": "Heavyweight White Cotton 16s. High-quality plastisol ink. Breathable fabric, perfect for your daily wear.",
        "HUNTED 44mm PIN BUTTON": "High-quality 44mm glossy finish pin. Stainless steel back. Collectible item.",
        "NOG0DNOM4STER 44mm PIN BUTTON": "High-quality 44mm matte finish pin. Iconic SCOLD logo design. Stainless steel back."
    };

    // filter logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 400);
                }
            });
        });
    });

    //sidebar and overlay logic
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }

    function closeAll() {
        cartSidebar.classList.remove('active');
        sizeModal.style.display = 'none';
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    }

    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });

    closeCart.addEventListener('click', closeAll);
    cartOverlay.addEventListener('click', closeAll);

    // product n modal logic
    productCards.forEach(card => {
        if (!card.classList.contains('sold-out')) {
            card.addEventListener('click', () => {
                const name = card.querySelector('h3').innerText;
                const priceText = card.querySelector('.price').innerText;
                const imgSrc = card.querySelector('img').src;
    
                // Ambil deskripsi dari object di atas, jika tidak ada pakai teks default
                const description = productDescriptions[name] || "Official SCOLD merchandise. Limited release.";
    
                selectedProduct = {
                    name: name,
                    priceText: priceText,
                    price: parseInt(priceText.replace(/[^0-9]/g, '')),
                    imgSrc: imgSrc
                };
    
                // Masukkan data ke Modal
                document.getElementById('modal-img').src = imgSrc;
                document.getElementById('modal-product-name').innerText = name;
                document.getElementById('modal-product-price').innerText = priceText;
                document.getElementById('modal-product-desc').innerText = description; // <--- UPDATE INI
                
                document.querySelectorAll('input[name="size"]').forEach(rad => rad.checked = false);
                
                sizeModal.style.display = 'flex';
                cartOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
    });

    closeModal.addEventListener('click', closeAll);

    // cart
    confirmAddBtn.addEventListener('click', () => {
        const sizeInput = document.querySelector('input[name="size"]:checked');
        if (!sizeInput) { 
            alert("Harap pilih ukuran!"); 
            return; 
        }
        
        cart.push({ ...selectedProduct, size: sizeInput.value });
        updateCartUI();
        
        
        sizeModal.style.display = 'none';
        openCart();
    });

    function updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');

        cartCount.innerText = cart.length;
        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const div = document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML = `
                <div class="cart-item-info">
                    <strong>${item.name}</strong><br>
                    <span>Size: ${item.size}</span><br>
                    <span>IDR ${item.price.toLocaleString()}</span>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">HAPUS</button>
            `;
            cartItemsContainer.appendChild(div);
        });

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">Keranjang kosong.</p>';
        }
        cartTotal.innerText = `IDR ${total.toLocaleString()}`;
    }

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };
});
