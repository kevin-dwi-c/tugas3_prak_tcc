const API_URL = "https://notes-backend-123230110-974788048184.asia-southeast2.run.app/api/v1/notes";

// Menangkap elemen HTML
const noteForm = document.getElementById("noteForm");
const inputId = document.getElementById("noteId");
const inputJudul = document.getElementById("judul");
const inputIsi = document.getElementById("isi");
const notesTableBody = document.getElementById("notesTableBody");
const formTitle = document.getElementById("formTitle");
const btnSubmit = document.getElementById("btnSubmit");
const btnCancel = document.getElementById("btnCancel");

// 1. Fungsi Mengambil Data (GET)
async function fetchNotes() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        // Sesuaikan jika response backend kamu dibungkus dalam properti 'data'
        const notes = result.data || result;

        renderTable(notes);
    } catch (error) {
        console.error("Gagal mengambil data:", error);
        notesTableBody.innerHTML = `<tr><td colspan="3" class="text-center">Gagal memuat server. Pastikan backend menyala.</td></tr>`;
    }
}

// 2. Fungsi Menampilkan Data ke Tabel
function renderTable(notes) {
    notesTableBody.innerHTML = ""; // Kosongkan tabel dulu

    if (notes.length === 0) {
        notesTableBody.innerHTML = `<tr><td colspan="3" class="text-center">Belum ada catatan. Yuk buat catatan pertamamu!</td></tr>`;
        return;
    }

    notes.forEach(note => {
        // Format tanggal jika ada
        const dateStr = note.tanggal_dibuat ? new Date(note.tanggal_dibuat).toLocaleDateString('id-ID') : '';

        // Escape string untuk dikirim via parameter onClick
        const safeJudul = note.judul.replace(/'/g, "\\'");
        const safeIsi = note.isi.replace(/\n/g, '\\n').replace(/'/g, "\\'");

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="note-title">${note.judul}</div>
                <div class="note-date">${dateStr}</div>
            </td>
            <td>
                <div class="note-content">${note.isi}</div>
            </td>
            <td class="text-center">
                <button class="btn-warning" onclick="editNote(${note.id}, '${safeJudul}', '${safeIsi}')">Edit</button>
                <button class="btn-danger" onclick="deleteNote(${note.id})">Hapus</button>
            </td>
        `;
        notesTableBody.appendChild(row);
    });
}

// 3. Fungsi Menangani Form Submit (POST & PUT)
noteForm.addEventListener("submit", async function (e) {
    e.preventDefault(); // Mencegah halaman reload

    const id = inputId.value;
    const judul = inputJudul.value;
    const isi = inputIsi.value;

    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ judul, isi })
        });

        // Reset form dan ambil data terbaru
        cancelEdit();
        fetchNotes();
    } catch (error) {
        console.error("Gagal menyimpan data:", error);
    }
});

// 4. Fungsi Menghapus Data (DELETE)
async function deleteNote(id) {
    if (confirm("Yakin ingin menghapus catatan ini?")) {
        try {
            await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            fetchNotes();
        } catch (error) {
            console.error("Gagal menghapus data:", error);
        }
    }
}

// 5. Fungsi Memasukkan Data ke Form untuk Diedit
function editNote(id, judul, isi) {
    inputId.value = id;
    inputJudul.value = judul;
    inputIsi.value = isi;

    // Ubah tampilan form
    formTitle.innerText = "✏️ Edit Catatan";
    btnSubmit.innerText = "Update Catatan";
    btnSubmit.style.backgroundColor = "#d97706"; // Warna oranye/kuning gelap
    btnCancel.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// 6. Fungsi Membatalkan Edit
function cancelEdit() {
    inputId.value = "";
    inputJudul.value = "";
    inputIsi.value = "";

    // Kembalikan tampilan form
    formTitle.innerText = "✨ Tambah Catatan Baru";
    btnSubmit.innerText = "Simpan Catatan";
    btnSubmit.style.backgroundColor = "#2563eb"; // Kembali ke biru
    btnCancel.classList.add("hidden");
}

// Jalankan fetchNotes saat file pertama kali diload
fetchNotes();