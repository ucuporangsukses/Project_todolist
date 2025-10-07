ToDo List App - Dokumentasi
1. Overview

ToDo List App ini dibuat menggunakan React. Fungsinya untuk:

Menambah todo baru.

Menandai todo sebagai selesai.

Menghapus todo.

Memfilter todo berdasarkan status: All, Active, dan Completed.

Aplikasi sudah responsive, jadi bisa dipake nyaman di desktop maupun layar HP.

2. Struktur Folder
src/
├── App.js          # File utama, mengatur state dan alur data
├── App.css         # Styling global dan responsive
└── Components/
    ├── TodoForm.js    # Form input untuk menambah todo baru
    ├── TodoList.js    # List container untuk menampilkan semua todo
    ├── TodoItem.js    # Item todo, bisa toggle status & hapus
    └── TodoFilter.js  # Filter tombol All / Active / Completed

3. Penjelasan Komponen
3.1 App.js

Mengelola state utama: todos dan filter.

Menyediakan fungsi untuk:

addTodo(text) → menambah todo baru.

toggleTodo(id) → toggle status completed.

deleteTodo(id) → hapus todo.

getFilteredTodos() → menampilkan todo sesuai filter.

Merender seluruh komponen: TodoForm, TodoFilter, dan TodoList.

3.2 TodoForm.js

Komponen input untuk menambahkan todo baru.

Memiliki state lokal text.

Mengirim data ke App.js melalui callback onAdd.

Desain menggunakan flexbox supaya input & tombol rapi.

3.3 TodoFilter.js

Tombol filter All, Active, Completed.

Tombol aktif ditandai dengan warna berbeda dan border.

Callback onFilterChange mengirim filter yang dipilih ke App.js.

3.4 TodoList.js

Container untuk menampilkan list todo.

Mengecek jika array todo kosong → menampilkan pesan “Belum ada todo”.

Memetakan semua todo ke komponen TodoItem.

3.5 TodoItem.js

Komponen untuk setiap item todo.

Bisa:

Toggle status completed dengan klik teks.

Hapus todo dengan tombol.

Styling:

Background putih dengan shadow lembut.

Teks dicoret jika completed.

Tombol hapus merah.

4. Styling & Responsiveness (App.css)

Layout utama menggunakan flexbox dan max-width agar responsive.

Gradient background untuk tampilan segar.

Tombol dan card diberi hover effect dan shadow.

Media queries untuk layar HP:

Font lebih kecil.

Tombol dan input menyesuaikan ukuran.

List item flex direction jadi column supaya muat di layar kecil.

5. Fitur Utama

Tambah todo baru dengan input form.

Toggle todo selesai/belum selesai.

Hapus todo.

Filter todo: All, Active, Completed.

Responsive di desktop dan HP.

UI bersih, modern, dan user-friendly.