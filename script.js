function lihatProduk(nama, deskripsi, harga, isi, ukuran, gambar) {

    const produk = {
        nama,
        deskripsi,
        harga,
        isi,
        ukuran,
        gambar
    };

    localStorage.setItem(
        "produkDipilih",
        JSON.stringify(produk)
    );

    window.location.href = "detail-produk.html";
}


// Tambah ke keranjang
function tambahKeKeranjang() {

    const produk = JSON.parse(
        localStorage.getItem("produkDipilih")
    );

    let keranjang =
        JSON.parse(localStorage.getItem("keranjang")) || [];

    // cek apakah produk sudah ada
    const indexProduk = keranjang.findIndex(
        item => item.nama === produk.nama
    );

    if (indexProduk !== -1) {

        // kalau sudah ada tambah jumlah
        keranjang[indexProduk].jumlah =
            (keranjang[indexProduk].jumlah || 1) + 1;

    } else {

        // kalau belum ada
        produk.jumlah = 1;
        keranjang.push(produk);
    }

    localStorage.setItem(
        "keranjang",
        JSON.stringify(keranjang)
    );

    alert("Produk masuk ke keranjang!");
}

function updateCartBadge() {

    let keranjang =
    JSON.parse(localStorage.getItem("keranjang")) || [];

    let total = 0;

    keranjang.forEach(item => {
        total += item.jumlah || 1;
    });

    const badge =
    document.getElementById("cart-count");

    if (badge) {

        if (total > 0) {
            badge.style.display = "flex";
            badge.innerText = total;
        } else {
            badge.style.display = "none";
        }
    }
}

document.addEventListener(
"DOMContentLoaded",
updateCartBadge
);