// script.js

async function prosesLogin() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    const pesanElemen = document.getElementById('pesan');

    // Validasi sederhana sebelum kirim ke API
    if (!user || !pass) {
        pesanElemen.innerText = "Isi username dan password dulu!";
        pesanElemen.style.color = "orange";
        return;
    }

    pesanElemen.innerText = "Sedang memproses...";
    pesanElemen.style.color = "#555";

    try {
        // MEMANGGIL API (Backend)
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: user, password: pass })
        });

        const hasil = await response.json();
        
        // Tampilkan pesan dari server
        pesanElemen.innerText = hasil.message;
        
        if (hasil.success) {
            pesanElemen.style.color = "green";
            // Contoh: Pindah halaman setelah 1 detik jika sukses
            // setTimeout(() => { window.location.href = "dashboard.html" }, 1000);
        } else {
            pesanElemen.style.color = "red";
        }

    } catch (error) {
        console.error("Error API:", error);
        pesanElemen.innerText = "Gagal terhubung ke server! Pastikan Node.js jalan.";
        pesanElemen.style.color = "red";
    }
}