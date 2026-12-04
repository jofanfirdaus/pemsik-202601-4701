import Button from "@/Pages/Admin/Components/Button";
import SksProgress from "@/Pages/Admin/Components/SksProgress";
import { maxSksMahasiswa, sksMahasiswaTerambil } from "@/Utils/sks";

const MahasiswaTable = ({
  data = [],
  kelas = [],
  mataKuliah = [],
  onEdit,
  onDelete,
  onDetail,
  canManage = false,
}) => {
  return (
    <table className="w-full text-sm text-gray-700">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="py-2 px-4 text-left">NIM</th>
          <th className="py-2 px-4 text-left">Nama</th>
          <th className="py-2 px-4 text-left">SKS Diambil</th>
          <th className="py-2 px-4 text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan="4" className="py-6 px-4 text-center text-gray-500">
              Belum ada data mahasiswa
            </td>
          </tr>
        ) : (
          data.map((mhs, index) => (
            <tr
              key={mhs.id ?? mhs.nim}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}
            >
              <td className="py-2 px-4">{mhs.nim}</td>
              <td className="py-2 px-4">{mhs.nama}</td>
              <td className="py-2 px-4">
                <SksProgress
                  used={sksMahasiswaTerambil(kelas, mataKuliah, mhs.id)}
                  max={maxSksMahasiswa(mhs)}
                />
              </td>
              <td className="py-2 px-4 text-center space-x-2">
                <Button size="sm" onClick={() => onDetail(mhs.nim)}>
                  Detail
                </Button>
                {canManage && (
                  <>
                    <Button size="sm" variant="warning" onClick={() => onEdit(mhs)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => onDelete(mhs.nim)}>
                      Hapus
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default MahasiswaTable;