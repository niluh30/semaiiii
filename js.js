// KERANJANG DISIMPAN DI LOCAL STORAGE

    const products = [

    // KATEGORI SAYUR
    {
        id: 1,
        name: "Brokoli",
        category: "Sayuran",
        price: 10000,
        image: "images/brokoli.jpeg"
    },
    {
        id: 2,
        name: "jagung Manis",
        category: "Sayuran",
        price: 12000,
        image: "images/jagung.jpeg"
    },
    {
        id: 3,
        name: "Kangkung",
        category: "Sayuran",
        price: 5000,
        image: "images/kangkung.jpeg"
    },
    {
        id: 3,
        name: "Kol",
        category: "Sayuran",
        price: 7000,
        image: "images/kol.jpeg"
    },
    {
        id: 3,
        name: "Pakcoy",
        category: "Sayuran",
        price: 10000,
        image: "images/Pakcoy.jpeg"
    },
    {
        id: 3,
        name: "Sawi Putih",
        category: "Sayuran",
        price: 8000,
        image: "images/sawi putih.jpeg"
    },
{
        id: 3,
        name: "Wortel",
        category: "Sayuran",
        price: 15000,
        image: "images/wortel.jpeg"
    },

// KATEGORI BUAH
{
    id: 4,
    name: "Alpukat",
    category: "Buah",
    price: 30000,
    unit: "kg",
    image: "images/alpukat.jpeg"
},
{
    id: 5,
    name: "Anggur",
    category: "Buah",
    price: 35000,
    unit: "kg",
    image: "images/anggur.jpeg"
},
{
    id: 6,
    name: "Apel",
    category: "Buah",
    price: 25000,
    unit: "kg",
    image: "images/apel.jpeg"
},
{
    id: 6,
    name: "Kiwi",
    category: "Buah",
    price: 30000,
    unit: "kg",
    image: "images/kiwi.jpeg"
},
{
    id: 6,
    name: "Jeruk",
    category: "Buah",
    price: 20000,
    unit: "kg",
    image: "images/jeruk.jpeg"
},
{
    id: 6,
    name: "Strawberi",
    category: "Buah",
    price: 45000,
    unit: "kg",
    image: "images/strawberi.jpeg"
},
{
    id: 6,
    name: "Semangka",
    category: "Buah",
    price: 20000,
    unit: "kg",
    image: "images/semangka.jpeg"
},
{
    id: 6,
    name: "Nanas",
    category: "Buah",
    price: 50000,
    unit: "kg",
    image: "images/nanas.jpeg"
},

// KATEGORI BERAS
{
    id: 7,
    name: "Beras BMW",
    category: "Beras",
    price: 70000,
    unit: "kg",
    image: "images/beras bmw.jpeg"
},
{
    id: 8,
    name: "Beras Fortune",
    category: "Beras",
    price: 50000,
    unit: "kg",
    image: "images/beras fortune.jpeg"
},
{
    id: 8,
    name: "Beras Putri Sejati",
    category: "Beras",
    price: 15000,
    unit: "kg",
    image: "images/beras putri sejati.jpeg"
},
{
    id: 8,
    name: "Beras Raja Premium",
    category: "Beras",
    price: 55000,
    unit: "kg",
    image: "images/beras raja premium.jpeg"
},
{
    id: 8,
    name: "Beras Ramos",
    category: "Beras",
    price: 30000,
    unit: "kg",
    image: "images/beras ramos.jpeg"
},
{
    id: 8,
    name: "Beras Sania",
    category: "Beras",
    price: 20000,
    unit: "kg",
    image: "images/beras sania.jpeg"
},
{
    id: 8,
    name: "Beras SPHP",
    category: "Beras",
    price: 25000,
    unit: "kg",
    image: "images/beras sphp.jpeg"
},

    // KATEGORI ALAT PANEN
    {
        id: 9,
        name: "Sabit",
        category: "Alat Panen",
        price: 45000,
        image: "images/sabit.jpeg"
    },
    {
        id: 10,
        name: "Gunting Rumput",
        category: "Alat Panen",
        price: 45000,
        image: "images/potong rumput.jpeg"
    },
    {
        id: 11,
        name: "Gunting Tanaman",
        category: "Alat Panen",
        price: 150000,
        image: "images/gunting tanaman.jpeg"
    },
    {
        id: 12,
        name: "Traktor",
        category: "Alat Panen",
        price: 50000000,
        image: "images/traktor.jpeg"
    },
     {
        id: 12,
        name: "Panen Padi",
        category: "Alat Panen",
        price: 500000000,
        image: "images/panen padi.jpeg"
    },
 {
        id: 12,
        name: "Skop",
        category: "Alat Panen",
        price: 175000,
        image: "images/skop.jpeg"
    },

    // KATEGORI BIBIT
    {
        id: 13,
        name: "Bibit Rica",
        category: "Bibit",
        price: 10000,
        image: "images/bibit rica.jpeg"
    },
    {
        id: 14,
        name: "Bibit Durian",
        category: "Bibit",
        price: 12000,
        image: "images/bibit durian.jpeg"
    },
     {
        id: 14,
        name: "Bibit Mangga",
        category: "Bibit",
        price: 13000,
        image: "images/bibit Mangga.jpeg"
    },
     {
        id: 14,
        name: "Bibit Coklat",
        category: "Bibit",
        price: 11000,
        image: "images/bibit coklat.jpeg"
    },
     {
        id: 14,
        name: "Bibit Semangka",
        category: "Bibit",
        price: 9000,
        image: "images/bbit semangka.jpeg"
    },
 {
        id: 14,
        name: "Bibit Sawit",
        category: "Bibit",
        price: 12000,
        image: "images/bibit Sawit.jpeg"
    },
    {
        id: 14,
        name: "Bibit Timun",
        category: "Bibit",
        price: 5000,
        image: "images/bibit timun.jpeg"
    },
{
        id: 14,
        name: "Bibit Tomat",
        category: "Bibit",
        price: 2000,
        image: "images/bibit tomat.jpeg"
    },

    // KATEGORI PUPUK
    {
        id: 15,
        name: "Pupuk Mutiara",
        category: "Pupuk",
        price: 500000,
        image: "images/pupuk mutiara.jpeg"
    },
    {
        id: 16,
        name: "Pupuk NPK",
        category: "Pupuk",
        price: 200000,
        image: "images/pupuk npk.jpeg"
    },
    {
        id: 16,
        name: "Pupuk PHONSKA",
        category: "Pupuk",
        price: 100000,
        image: "images/pupuk phoska.jpeg"
    },
    {
        id: 16,
        name: "Pupuk UREA",
        category: "Pupuk",
        price: 90000,
        image: "images/pupuk urea.jpeg"
    }
];

// KERANJANG DISIMPAN DI LOCAL STORAGE
let cart = JSON.parse(localStorage.getItem("semaiCart")) || [];

// FORMAT RUPIAH
function rupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}


// MENAMPILKAN PRODUK
function renderProducts(list = products) {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    list.forEach(product => {

        const isFruit = product.unit === "kg";

        productList.innerHTML += `
            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/400x250?text=Produk+Semai'">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>
                        ${rupiah(product.price)}
                        ${isFruit ? "/ kg" : ""}
                    </p>

                    ${
                        isFruit ? `
                            <label>Berat pembelian:</label>

                            <select id="weight-${product.id}" class="weight-select">
                                <option value="0.5">0,5 kg</option>
                                <option value="1" selected>1 kg</option>
                                <option value="1.5">1,5 kg</option>
                                <option value="2">2 kg</option>
                                <option value="2.5">2,5 kg</option>
                                <option value="3">3 kg</option>
                                <option value="5">5 kg</option>
                            </select>
                        ` : ""
                    }

                    <button onclick="addToCart(${product.id})">
                        + Keranjang
                    </button>

                </div>
            </div>
        `;
    });
}


// MENAMBAHKAN PRODUK KE KERANJANG
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    alert(product.name + " berhasil ditambahkan!");
}

// SIMPAN KERANJANG
function saveCart() {
    localStorage.setItem("semaiCart", JSON.stringify(cart));
    renderCart();
}

// MENAMPILKAN KERANJANG
function renderCart() {
    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${rupiah(item.price)}</p>
                </div>

                <div>
                    <button class="qty-button"
                    onclick="changeQty(${item.id}, -1)">−</button>

                    ${item.quantity}

                    <button class="qty-button"
                    onclick="changeQty(${item.id}, 1)">+</button>
                </div>

                <button class="delete-button"
                onclick="removeItem(${item.id})">
                    Hapus
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Keranjang masih kosong.</p>";
    }

    document.getElementById("cartTotal").innerText =
        "Total: " + rupiah(total);

    document.getElementById("cartCount").innerText = count;
}

// UBAH JUMLAH PRODUK
function changeQty(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
}

// HAPUS PRODUK
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// MENUJU KERANJANG
function showCart() {
    document.getElementById("cartSection")
    .scrollIntoView({ behavior: "smooth" });
}

// FILTER KATEGORI
function filterCategory(category) {
    const filtered = category === "Semua"
        ? products
        : products.filter(item => item.category === category);

    renderProducts(filtered);

    document.getElementById("produk")
    .scrollIntoView({ behavior: "smooth" });
}

// PENCARIAN PRODUK
document.getElementById("searchInput").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();

    const filtered = products.filter(item =>
        item.name.toLowerCase().includes(keyword)
    );

    renderProducts(filtered);
});

// MENUJU CHECKOUT
function goCheckout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    renderSummary();

    document.getElementById("checkoutSection")
    .scrollIntoView({ behavior: "smooth" });
}

// RINGKASAN PEMBELIAN
function renderSummary() {
    const summary = document.getElementById("checkoutSummary");

    let total = 0;

    summary.innerHTML = "";

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        summary.innerHTML += `
            <p>${item.name} x ${item.quantity}
            = ${rupiah(subtotal)}</p>
        `;
    });

    summary.innerHTML += `
        <h3>Total Pembayaran: ${rupiah(total)}</h3>
    `;
}

// PROSES DAN SIMPAN PESANAN PEMBELI
document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

const buyer = {
    name: document.getElementById("buyerName").value.trim(),
    phone: document.getElementById("buyerPhone").value.trim(),
    address: document.getElementById("buyerAddress").value.trim(),
    note: document.getElementById("buyerNote").value.trim()
};

if (!buyer.name || !buyer.phone || !buyer.address) {
    alert("Mohon lengkapi biodata pembeli!");
    return;
}

    // HITUNG TOTAL PEMBELIAN
    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // BUAT DATA PESANAN
    const order = {
        id: Date.now(),
        buyer: buyer,
        products: cart.map(item => ({...item})),
        total: total,
        date: new Date().toLocaleString("id-ID")
    };

    try {

        // AMBIL PESANAN LAMA
        let orders = JSON.parse(
            localStorage.getItem("semaiOrders") || "[]"
        );

        // TAMBAHKAN PESANAN BARU
        orders.push(order);

        // SIMPAN KE LOCAL STORAGE
        localStorage.setItem(
            "semaiOrders",
            JSON.stringify(orders)
        );

        // PERIKSA APAKAH BERHASIL TERSIMPAN
        const savedOrders = JSON.parse(
            localStorage.getItem("semaiOrders")
        );

        if (!savedOrders ||
            !savedOrders.some(item => item.id === order.id)) {
            throw new Error("Pesanan belum berhasil disimpan.");
        }

        // TAMPILKAN PESAN BERHASIL
        alert("Pesanan berhasil disimpan!");

        document.getElementById("successMessage").innerHTML =
            "Terima kasih, <strong>" + buyer.name +
            "</strong>!<br>Pesanan berhasil dibuat.<br>" +
            "Total: <strong>" + rupiah(total) + "</strong>";

        document.getElementById("checkoutSection").style.display = "none";
        document.getElementById("cartSection").style.display = "none";
        document.getElementById("produk").style.display = "none";
        document.querySelector(".category").style.display = "none";
        document.querySelector(".hero").style.display = "none";

        document.getElementById("successSection").style.display = "block";

        // KOSONGKAN KERANJANG SETELAH BERHASIL
        cart = [];
        saveCart();

        this.reset();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        alert("Gagal menyimpan pesanan: " + error.message);
        console.error(error);
    }

});

// TAMPILKAN PRODUK SAAT WEBSITE DIBUKA
renderProducts();
renderCart();

// MELIHAT DATA PESANAN PEMBELI
function showOrders() {

    const section = document.getElementById("ordersSection");
    const list = document.getElementById("ordersList");

    const orders = JSON.parse(
        localStorage.getItem("semaiOrders")
    ) || [];

    section.style.display = "block";

    if (orders.length === 0) {
        list.innerHTML = "<p>Belum ada pembeli.</p>";
    } else {

        list.innerHTML = "";

        orders.forEach((order, index) => {

            list.innerHTML += `
                <div class="product-card" style="padding:20px;margin-bottom:20px;">

                    <h3>Pesanan ${index + 1}</h3>

                    <p><strong>Nama:</strong> ${order.buyer.name}</p>

                    <p><strong>Nomor HP:</strong> ${order.buyer.phone}</p>

                    <p><strong>Alamat:</strong> ${order.buyer.address}</p>

                    <p><strong>Catatan:</strong> ${order.buyer.note || "-"}</p>

                    <p><strong>Tanggal:</strong> ${order.date}</p>

                    <h4>Produk:</h4>

                    ${order.products.map(item => `
                        <p>${item.name} x ${item.quantity}</p>
                    `).join("")}

                    <h3>Total: ${rupiah(order.total)}</h3>

                </div>
            `;
        });
    }

    section.scrollIntoView({behavior:"smooth"});
}
