// Import module bawaan Node.js untuk membuat server dan membaca file
const http = require('http');
const fs = require('fs');
const path = require('path');

// Tentukan PORT (boleh kamu ubah jadi 1234, 8081, 3000, dll)
const PORT = 3000;

// Path file index.html
const filePath = path.join(__dirname, 'index.html');

// Buat server HTTP sederhana
const server = http.createServer((req, res) => {
    // Kalau user akses root (/), tampilkan index.html
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Terjadi kesalahan saat membaca file.');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else {
        // Jika file lain diakses
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Halaman tidak ditemukan.');
    }
});

// Jalankan server di port yang ditentukan
server.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});