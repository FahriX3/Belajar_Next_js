"use client"; // Wajib ada karena kita pakai useState (Interaktivitas)
import { useState, useEffect, use } from "react";

export default function Home() {
  // State untuk kontrol popup (true = buka, false = tutup)
  const [isOpen, setIsOpen] = useState(false);


  const [notes, setNotes] = useState([
   

  ]);

  useEffect(() => {
    // Cek localStorage saat komponen pertama kali dimuat
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes)); // Set state dengan data dari localStorage
    }
  }, []);

  useEffect(() => {
    // Simpan data notes ke localStorage setiap kali notes berubah
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  //   const [notes2, setNotes2] = useState([
  //   { id: "", judul: "", deskripsi: "" },     
  // ]);

  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  
  const [idDelete, setIdDelete] = useState(null);

  const handleEdit = (note) => {
    setIsEditing(true);
    setIsOpen(true);
    setJudul(note.title);
    setDeskripsi(note.description);
    setSelectedId(note.id);
  }

  const handleDelete = (id) => {

    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus note ini?");
    if (!confirmDelete) {
      return; // Jika pengguna membatalkan, keluar dari fungsi
    }
    setIdDelete(id);
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes); 
  }

  const [selectedId, setSelectedId] = useState(null);

  const handleReset = () => {
    setIsEditing(false);
    setIsOpen(false);
    setSelectedId(null);
    setJudul("");
    setDeskripsi("");
  }


  const savenote = () => {

    if (!judul || !deskripsi) {
      alert("Judul dan Deskripsi tidak boleh kosong!");
      return;
    }

    if (isEditing) {
      const updatedNotes = notes.map(note => {
        if (note.id === selectedId) {
          return { ...note, title: judul, description: deskripsi };
        }
        return note;
      });
      setNotes(updatedNotes);
      setIsEditing(false);
      setSelectedId(null);
      setIsOpen(false);
      setJudul("");
      setDeskripsi("");

    } else {
      const newNote = {
        id: Date.now(), // ID unik berdasarkan timestamp
        title: judul,
        description: deskripsi,
      };
      setNotes([...notes, newNote]); // Tambahkan note baru ke state
      setIsOpen(false); // Tutup popup setelah simpan
      setJudul(""); // Reset input judul
      setDeskripsi(""); // Reset input deskripsi
    }
    


  }

  return (
    <main className="p-5 bg-black min-h-screen relative">
      
      {/* Header */}
      <div className="bg-black mb-10">
        <h1 className="text-center text-pink-500 text-4xl font-bold">Welcome to Notela</h1>
      </div>

      {/* Konten Kartu */}
      <div className="bg-white/10 p-4 rounded-lg shadow-md mt-5">
        {notes.map((note) => (
          <div key={note.id} className="bg-white/50 p-4 rounded-lg shadow-md mt-4 hover:bg-red-200 transition duration-100">
            <h3 className="font-bold text-black">{note.title}</h3>
            <p className="text-black">{note.description}</p>
            <div className="container flex justify-end gap-3 mt-2">
              <button 
              onClick={() => handleEdit(note)}
              className="bg-green-500 text-white w-14 h-14 text-2xl hover:bg-green-600 transition duration-300 z-40 shadow-xl"
              >Edit
              </button>

              <button 
              onClick={() => handleDelete(note.id)}
              className="bg-red-500 text-white w-18 h-14 text-2xl hover:bg-red-600 transition duration-300 z-40 shadow-xl"
              >Delete
              </button>
            </div>

            
          </div>
        ))}

      </div>

      {/* TOMBOL FLOATING (+) */}
      <button 
        onClick={() => setIsOpen(true)} // Klik buat buka
        className="bg-green-500 text-white w-14 h-14 text-2xl rounded-full fixed bottom-10 right-10 hover:bg-green-600 transition duration-300 z-40 shadow-xl"
      >
        +
      </button>

      {/* POPUP MODAL */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay Gelap (Background belakang popup) */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)} // Klik background buat nutup
          ></div>

          {/* Kotak Form */}
          
          <div className="bg-white rounded-2xl p-8 w-full max-w-md relative z-10 shadow-2xl animate-in fade-in zoom-in duration-300">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              {isEditing ? "Edit Note" : "Tambah Note Baru"}
            </h2>
            
            <div className="space-y-6">
              {/* Input 1 */}
              <div className="relative">
                <input
                  
                  type="text"
                  id="judul"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" " 
                />
                <label htmlFor="judul" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">
                  Judul Notes
                </label>
              </div>

              {/* Input 2 */}
              <div className="relative">
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  id="deskripsi"
                  className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                ></textarea>
                <label htmlFor="deskripsi" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">
                  Deskripsi Singkat
                </label>
              </div>
            </div>

            {/* Tombol Action */}
            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => handleReset(true)} // Klik buat tutup & reset form
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Batal
              </button>
              <button 
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                onClick={() => {
                  savenote();
                  handleReset();
                }}
              >
                {isEditing ? "Update" : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}