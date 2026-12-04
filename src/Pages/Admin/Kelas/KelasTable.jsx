import { sama } from "@/Utils/sks";

const KelasTable = ({ data, mataKuliah, dosen, mahasiswa, onEdit, onDelete, canManage }) => {
  const mk = (id) => mataKuliah.find((m) => sama(m.id, id));
  const namaDosen = (id) => dosen.find((d) => sama(d.id, id))?.nama ?? "-";
  const peserta = (k) =>
    (k.mahasiswaIds ?? [])
      .map((id) => mahasiswa.find((m) => sama(m.id, id)))
      .filter(Boolean);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-blue-800 text-white">
            <th className="px-4 py-3">Kode</th>
            <th className="px-4 py-3">Nama Kelas</th>
            <th className="px-4 py-3">Mata Kuliah</th>
            <th className="px-4 py-3">Dosen</th>
            <th className="px-4 py-3">Hari</th>
            <th className="px-4 py-3">Ruang</th>
            <th className="px-4 py-3 text-center">Mahasiswa</th>
            {canManage && <th className="px-4 py-3 text-center">Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={canManage ? 8 : 7}
                className="px-4 py-6 text-center text-gray-500"
              >
                Belum ada data kelas
              </td>
            </tr>
          ) : (
            data.map((k) => {
              const daftar = peserta(k);
              const m = mk(k.mataKuliahId);
              return (
                <tr key={k.id} className="odd:bg-white even:bg-gray-100">
                  <td className="px-4 py-3">{k.kode}</td>
                  <td className="px-4 py-3">{k.nama}</td>
                  <td className="px-4 py-3">
                    {m ? `${m.nama} (${m.sks} SKS)` : "-"}
                  </td>
                  <td className="px-4 py-3">{namaDosen(k.dosenId)}</td>
                  <td className="px-4 py-3">{k.hari}</td>
                  <td className="px-4 py-3">{k.ruang}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      title={daftar.map((x) => x.nama).join(", ") || "Belum ada peserta"}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold cursor-help"
                    >
                      {daftar.length} orang
                    </span>
                  </td>
                  {canManage && (
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => onEdit(k)}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-3 py-1 rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(k.id)}
                          className="bg-red-700 hover:bg-red-800 text-white text-sm px-3 py-1 rounded"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default KelasTable;