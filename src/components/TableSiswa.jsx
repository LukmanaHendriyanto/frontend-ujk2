export default function TableSiswa({ data, onEdit, onDelete }) {
  if (data.length === 0) {
    return (
      <div className="alert alert-info text-center">Belum ada data siswa.</div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Alamat</th>
            <th>Tanggal Lahir</th>
            <th>Jurusan</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((siswa, index) => (
            <tr key={siswa.id}>
              <td>{index + 1}</td>
              <td>{siswa.nama}</td>
              <td>{siswa.alamat}</td>
              <td>{new Date(siswa.tgl_lahir).toLocaleDateString("id-ID")}</td>
              <td>
                <span className="badge bg-secondary">{siswa.jurusan}</span>
              </td>
              <td className="text-center">
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => onEdit(siswa)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(siswa.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
