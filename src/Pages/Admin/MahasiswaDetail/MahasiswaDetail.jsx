import { useParams } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import SksProgress from "@/Pages/Admin/Components/SksProgress";
import { useMahasiswaDetail } from "@/Utils/Hooks/useMahasiswa";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import {
  sama,
  kelasMahasiswa,
  maxSksMahasiswa,
  sksMahasiswaTerambil,
} from "@/Utils/sks";

const MahasiswaDetail = () => {
  const { nim } = useParams();
  const { data: mahasiswa, isLoading, isError } = useMahasiswaDetail(nim);
  const { data: kelas = [] } = useKelas();
  const { data: mataKuliah = [] } = useMataKuliah();

  if (isLoading) return <p className="text-gray-500">Loading...</p>;
  if (isError) return <p className="text-red-600">Gagal mengambil data.</p>;
  if (!mahasiswa) {
    return <p className="text-red-600">Data mahasiswa tidak ditemukan.</p>;
  }

  const kelasDiambil = kelasMahasiswa(kelas, mahasiswa.id);
  const totalSks = sksMahasiswaTerambil(kelas, mataKuliah, mahasiswa.id);

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Mahasiswa</Heading>
      <table className="table-auto text-sm w-full mb-6">
        <tbody>
          <tr>
            <td className="py-2 px-4 font-medium">NIM</td>
            <td className="py-2 px-4">{mahasiswa.nim}</td>
          </tr>
          <tr>
            <td className="py-2 px-4 font-medium">Nama</td>
            <td className="py-2 px-4">{mahasiswa.nama}</td>
          </tr>
          <tr>
            <td className="py-2 px-4 font-medium">SKS Diambil</td>
            <td className="py-2 px-4">
              <SksProgress used={totalSks} max={maxSksMahasiswa(mahasiswa)} />
            </td>
          </tr>
        </tbody>
      </table>

      <h3 className="font-semibold mb-2">Kelas yang Diambil</h3>
      <table className="w-full text-sm">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-2 px-4 text-left">Kode</th>
            <th className="py-2 px-4 text-left">Mata Kuliah</th>
            <th className="py-2 px-4 text-left">Hari</th>
            <th className="py-2 px-4 text-left">SKS</th>
          </tr>
        </thead>
        <tbody>
          {kelasDiambil.length === 0 ? (
            <tr>
              <td colSpan="4" className="py-4 px-4 text-center text-gray-500">
                Belum mengambil kelas
              </td>
            </tr>
          ) : (
            kelasDiambil.map((k) => {
              const mk = mataKuliah.find((m) => sama(m.id, k.mataKuliahId));
              return (
                <tr key={k.id} className="odd:bg-white even:bg-gray-100">
                  <td className="py-2 px-4">{k.kode}</td>
                  <td className="py-2 px-4">{mk?.nama ?? "-"}</td>
                  <td className="py-2 px-4">{k.hari}</td>
                  <td className="py-2 px-4">{mk?.sks ?? 0}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </Card>
  );
};

export default MahasiswaDetail;