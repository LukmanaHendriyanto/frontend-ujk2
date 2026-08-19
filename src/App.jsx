// import { useState, useEffect } from "react";
// import axios from "axios";
// import TableSiswa from "./components/TableSiswa";
// import FormSiswa from "./components/FormSiswa";

// // Sesuaikan URL dengan port server backend Node.js Anda
// const API_URL = "http://localhost:3000/api/siswa";

// export default function App() {
//   const [siswa, setSiswa] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedSiswa, setSelectedSiswa] = useState(null);

//   // 1. Ambil Semua Data (READ)
//   const fetchSiswa = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(API_URL);
//       setSiswa(response.data);
//     } catch (err) {
//       setError(err.response?.data?.error || "Gagal memuat data dari server");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSiswa();

//   }, []);

//   // 2. Aksi Submit Form (CREATE & UPDATE)
//   const handleFormSubmit = async (formData) => {
//     try {
//       if (selectedSiswa) {
//         // Mode Edit
//         await axios.put(`${API_URL}/${selectedSiswa.id}`, formData);
//       } else {
//         // Mode Tambah Baru
//         await axios.post(API_URL, formData);
//       }
//       fetchSiswa();
//     } catch (err) {
//       alert(err.response?.data?.error || "Gagal menyimpan data");
//     }
//   };

//   // 3. Aksi Hapus (DELETE)
//   const handleHapusSiswa = async (id) => {
//     if (window.confirm("Apakah Anda yakin ingin menghapus data siswa ini?")) {
//       try {
//         await axios.delete(`${API_URL}/${id}`);
//         fetchSiswa();
//       } catch (err) {
//         alert(err.response?.data?.error || "Gagal menghapus data");
//       }
//     }
//   };

//   // Pengendali Modal Tampilan
//   const handleOpenTambahModal = () => {
//     setSelectedSiswa(null);
//     setIsModalOpen(true);
//   };

//   const handleOpenEditModal = (siswaData) => {
//     setSelectedSiswa(siswaData);
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="container mt-5">
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h2 className="fw-bold text-secondary">Manajemen Data Siswa</h2>
//         <button className="btn btn-success" onClick={handleOpenTambahModal}>
//           + Tambah Siswa Baru
//         </button>
//       </div>

//       {error && <div className="alert alert-danger">{error}</div>}

//       {loading ? (
//         <div className="text-center my-5">
//           <div className="spinner-border text-success" role="status"></div>
//           <p className="mt-2 text-muted">Sedang mengambil data...</p>
//         </div>
//       ) : (
//         <TableSiswa
//           data={siswa}
//           onEdit={handleOpenEditModal}
//           onDelete={handleHapusSiswa}
//         />
//       )}

//       <FormSiswa
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onSubmit={handleFormSubmit}
//         currentSiswa={selectedSiswa}
//       />
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import axios from "axios";
import TableSiswa from "./components/TableSiswa";
import FormSiswa from "./components/FormSiswa";

const API_URL = "http://localhost:3000/siswa";

export default function App() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState(null);

  // 1. READ DATA - Gunakan deklarasi fungsi mandiri di dalam useEffect
  useEffect(() => {
    const AmbilDataSiswa = async () => {
      setLoading(true);
      try {
        const response = await axios.get(API_URL);
        setSiswa(response.data);
      } catch (err) {
        setError(err.response?.data?.error || "Gagal memuat data dari server");
      } finally {
        setLoading(false);
      }
    };

    // Eksekusi fungsi internal
    AmbilDataSiswa();
  }, []); // Berjalan aman tanpa memicu cascading render warning

  // Fungsi utilitas penyegar data untuk dipakai aksi CRUD di bawah
  const refreshData = async () => {
    try {
      const response = await axios.get(API_URL);
      setSiswa(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 2. CREATE & UPDATE
  const handleFormSubmit = async (formData) => {
    try {
      if (selectedSiswa) {
        await axios.put(`${API_URL}/${selectedSiswa.id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      refreshData();
    } catch (err) {
      alert(err.response?.data?.error || "Gagal menyimpan data");
    }
  };

  // 3. DELETE
  const handleHapusSiswa = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data siswa ini?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        refreshData();
      } catch (err) {
        alert(err.response?.data?.error || "Gagal menghapus data");
      }
    }
  };

  // Pengendali Modal Tampilan
  const handleOpenTambahModal = () => {
    setSelectedSiswa(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (siswaData) => {
    setSelectedSiswa(siswaData);
    setIsModalOpen(true);
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-secondary">Manajemen Data Siswa</h2>
        <button className="btn btn-success" onClick={handleOpenTambahModal}>
          + Tambah Siswa Baru
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2 text-muted">Sedang mengambil data...</p>
        </div>
      ) : (
        <TableSiswa
          data={siswa}
          onEdit={handleOpenEditModal}
          onDelete={handleHapusSiswa}
        />
      )}

      {isModalOpen && (
        <FormSiswa
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleFormSubmit}
          currentSiswa={selectedSiswa}
        />
      )}
    </div>
  );
}
