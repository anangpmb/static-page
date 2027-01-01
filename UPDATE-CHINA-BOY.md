# Update game China-Boy

Klik dua kali `Update-China-Boy.command` di Finder. File ini mengambil branch `main` terbaru dari repo China-Boy yang privat, menjalankan tes dan build, lalu mengirim hasilnya ke `main` repo ini. GitHub Actions akan menerbitkannya ke GitHub Pages. Jika hasil build tidak berubah, script akan menjalankan ulang workflow secara manual.

Mac memerlukan Git, Node.js dan npm, rsync, serta GitHub CLI (`gh`). Login dengan `gh auth login` menggunakan akun yang bisa membaca repo China-Boy dan push ke repo static-page. Jika Git meminta autentikasi, selesaikan petunjuk di Terminal. Pastikan perubahan lokal di repo static-page sudah di-commit atau disimpan sebelum menjalankan script.

Tunggu sampai Terminal menampilkan tautan status deployment. Halaman baru tersedia setelah workflow selesai: https://anangpmb.github.io/static-page/china-boy/

Script dapat juga dijalankan dari Terminal dengan `./Update-China-Boy.command`.
