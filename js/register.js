// script.js (Tambahkan di bawah fungsi prosesLogin)

async function prosesRegister() {
    const user = document.getElementById('reg-user').value;
    const pass = document.getElementById('reg-pass').value;
    const pesanElemen = document.getElementById('pesan');

    if (!user || !pass) {
        pesanElemen.innerText = "Isi semua kolom!";
        pesanElemen.style.color = "orange";
        return;
    }

    try {
        // MEMANGGIL API REGISTER
        const response = await fetch('http://localhost:3000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: user, password: pass})
        });

        const hasil = await response.json();
        pesanElemen.innerText = hasil.message;
        pesanElemen.style.color = hasil.success ? "green" : "red";

        if(hasil.success) {
            // Pindah ke halaman login setelah 2 detik
            setTimeout(() => { window.location.href = "index.html" }, 2000);
        }
    } catch (error) {
        pesanElemen.innerText = "Server mati!";
        pesanElemen.style.color = "red";
    }
}