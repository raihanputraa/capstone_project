// ===============================
// VALIDASI FORM PEMESANAN
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    // Jika halaman tidak punya form, hentikan script
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Mencegah reload halaman

        const nama = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const hp = form.querySelectorAll('input[type="text"]')[1].value.trim();
        const produk = form.querySelector("select").value;
        const alamat = form.querySelector("textarea").value.trim();

        // Cek input kosong
        if (nama === "" || email === "" || hp === "" || produk === "" || alamat === "") {
            alert("❌ Mohon lengkapi semua data yang wajib diisi.");
            return;
        }

        // Validasi nomor HP (hanya angka)
        if (!/^[0-9]+$/.test(hp)) {
            alert("❌ Nomor handphone harus berupa angka.");
            return;
        }

        // Validasi email sederhana
        if (!email.includes("@")) {
            alert("❌ Email tidak valid.");
            return;
        }

        // Jika semua valid
        alert(
            "✅ Pesanan berhasil dikirim!\n\n" +
            "Nama: " + nama + "\n" +
            "Produk: " + produk + "\n\n" +
            "Admin akan segera menghubungi Anda."
        );

        // Reset form setelah submit
        form.reset();
    });

});
