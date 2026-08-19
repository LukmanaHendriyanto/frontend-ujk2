// import { useState, useEffect } from "react";

// const initialState = { nama: "", alamat: "", tgl_lahir: "", jurusan: "" };

// export default function FormSiswa({ isOpen, onClose, onSubmit, currentSiswa }) {
//   const [formData, setFormData] = useState(initialState);

//   useEffect(() => {
//     if (currentSiswa) {
//       // Format tanggal ke format YYYY-MM-DD agar bisa dibaca input type="date"
//       const formattedDate = currentSiswa.tgl_lahir
//         ? currentSiswa.tgl_lahir.substring(0, 10)
//         : "";
//       setFormData({ ...currentSiswa, tgl_lahir: formattedDate });
//     } else {
//       setFormData(initialState);
//     }
//   }, [currentSiswa, isOpen]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
//       <div className="modal-dialog">
//         <div className="modal-content">
//           <div className="modal-header">
//             <h5 className="modal-title">
//               {currentSiswa ? "Edit Data Siswa" : "Tambah Siswa Baru"}
//             </h5>
//             <button
//               type="button"
//               className="btn-close"
//               onClick={onClose}
//             ></button>
//           </div>
//           <form onSubmit={handleSubmit}>
//             <div className="modal-body">
//               <div className="mb-3">
//                 <label className="form-label">Nama Lengkap</label>
//                 <input
//                   type="text"
//                   name="nama"
//                   className="form-control"
//                   value={formData.nama}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Alamat</label>
//                 <textarea
//                   name="alamat"
//                   className="form-control"
//                   value={formData.alamat}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Tanggal Lahir</label>
//                 <input
//                   type="date"
//                   name="tgl_lahir"
//                   className="form-control"
//                   value={formData.tgl_lahir}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Jurusan</label>
//                 <input
//                   type="text"
//                   name="jurusan"
//                   className="form-control"
//                   value={formData.jurusan}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button
//                 type="button"
//                 className="btn btn-secondary"
//                 onClick={onClose}
//               >
//                 Batal
//               </button>
//               <button type="submit" className="btn btn-primary">
//                 Simpan
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";

const initialState = { nama: "", alamat: "", tgl_lahir: "", jurusan: "" };

export default function FormSiswa({ isOpen, onClose, onSubmit, currentSiswa }) {
  // 1. Inisialisasi state langsung dari currentSiswa tanpa menggunakan useEffect
  const [formData, setFormData] = useState(() => {
    if (currentSiswa) {
      return {
        ...currentSiswa,
        tgl_lahir: currentSiswa.tgl_lahir
          ? currentSiswa.tgl_lahir.substring(0, 10)
          : "",
      };
    }
    return initialState;
  });

  // 2. Track data sebelumnya untuk mendeteksi perubahan prop tanpa efek samping sinkron
  const [prevSiswa, setPrevSiswa] = useState(currentSiswa);

  if (currentSiswa !== prevSiswa) {
    setPrevSiswa(currentSiswa);
    setFormData(
      currentSiswa
        ? {
            ...currentSiswa,
            tgl_lahir: currentSiswa.tgl_lahir
              ? currentSiswa.tgl_lahir.substring(0, 10)
              : "",
          }
        : initialState,
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {currentSiswa ? "Edit Data Siswa" : "Tambah Siswa Baru"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  className="form-control"
                  value={formData.nama}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Alamat</label>
                <textarea
                  name="alamat"
                  className="form-control"
                  value={formData.alamat}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Tanggal Lahir</label>
                <input
                  type="date"
                  name="tgl_lahir"
                  className="form-control"
                  value={formData.tgl_lahir}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Jurusan</label>
                <input
                  type="text"
                  name="jurusan"
                  className="form-control"
                  value={formData.jurusan}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Simpan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
