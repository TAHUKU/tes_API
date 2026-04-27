// server.js
const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const bcrypt = require('bcrypt'); // Tambahkan ini

const app = express();
const db = new Database('database.sqlite');

app.use(express.json());
app.use(cors());

// Inisialisasi Tabel
db.prepare('CREATE TABLE IF NOT EXISTS users (username TEXT UNIQUE, password TEXT, email TEXT)').run();

// --- API REGISTER (DIBUAT) ---
app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Enkripsi password sebelum disimpan
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Simpan ke database
        const insert = db.prepare('INSERT INTO users (username, password, email) VALUES (?, ?, ?)');
        insert.run(username, hashedPassword);

        res.json({ success: true, message: "Registrasi Berhasil! Silakan Login." });
    } catch (error) {
        // Jika username sudah ada (karena kita pakai UNIQUE)
        res.status(400).json({ success: false, message: "Username sudah terdaftar!" });
    }
});

// --- API LOGIN (DIUBAH SEDIKIT UNTUK BCRYPT) ---
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

    if (user) {
        // Bandingkan password input dengan password terenkripsi di database
        const match = await bcrypt.compare(password, user.password);
        if (match) {
            return res.json({ success: true, message: "Login Berhasil!" });
        }
    }
    res.status(401).json({ success: false, message: "Username atau Password salah!" });
});

app.listen(3000, () => console.log("Server jalan di http://localhost:3000"));