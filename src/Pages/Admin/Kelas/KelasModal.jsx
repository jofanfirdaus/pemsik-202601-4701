import { useState } from "react";
import SksProgress from "@/Pages/Admin/Components/SksProgress";
import {
  sama,
  sksMataKuliah,
  maxSksDosen,
  maxSksMahasiswa,
  sksDosenTerpakai,
  sksMahasiswaTerambil,
  kelasMahasiswa,
  dosenTerkunci,
} from "@/Utils/sks";

const inputClass =
  "w-full border border-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500";

const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const KelasModal = ({
  isOpen,
  isEdit,
  editId,
  form,
  kelas,
  mataKuliah,
  dosen,
  mahasiswa,
  onChange,
  onToggleMahasiswa,
  onClose,
  onSubmit,
}) => {
  const [cari, setCari] = useState("");

  if (!isOpen) return null;

  const sksBaru = sksMataKuliah(mataKuliah, form.mataKuliahId);
  const terkunci = dosenTerkunci(kelas, form.mataKuliahId, editId);
  const dosenDipilih = dosen.find((d) => sama(d.id, form.dosenId));
  const terpakaiDosen = dosenDipilih
    ? sksDosenTerpakai(kelas, mataKuliah, dosenDipilih.id, editId)
    : 0;

  const daftarMahasiswa = mahasiswa.filter((m) =>
    `${m.nim} ${m.nama}`.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white">
          <h3 className="text-lg font-semibold">
            {isEdit ? "Edit Kelas" : "Tambah Kelas"}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-xl">
            ×
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="kode" className="block text-sm font-semibold mb-1">Kode Kelas</label>
              <input id="kode" name="kode" value={form.kode} onChange={onChange}
                placeholder="Masukkan Kode Kelas" className={inputClass} required />
            </div>
            <div>
              <label htmlFor="nama" className="block text-sm font-semibold mb-1">Nama Kelas</label>
              <input id="nama" name="nama" value={form.nama} onChange={onChange}
                placeholder="Masukkan Nama Kelas" className={inputClass} required />
            </div>
          </div>

          <div>
            <label htmlFor="mataKuliahId" className="block text-sm font-semibold mb-1">Mata Kuliah</label>
            <select id="mataKuliahId" name="mataKuliahId" value={form.mataKuliahId}
              onChange={onChange} className={inputClass} required>
              <option value="">-- Pilih Mata Kuliah --</option>
              {mataKuliah.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.kode} - {m.nama} ({m.sks} SKS)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dosenId" className="block text-sm font-semibold mb-1">Dosen Pengampu</label>
            <select id="dosenId" name="dosenId" value={form.dosenId}
              onChange={onChange} className={inputClass} required disabled={!!terkunci}>
              <option value="">-- Pilih Dosen --</option>
              {dosen.map((d) => {
                const terpakai = sksDosenTerpakai(kelas, mataKuliah, d.id, editId);
                const penuh =
                  terpakai + sksBaru > maxSksDosen(d) && !sama(d.id, form.dosenId);
                return (
                  <option key={d.id} value={d.id} disabled={penuh}>
                    {d.nama} ({terpakai}/{maxSksDosen(d)} SKS){penuh ? " - penuh" : ""}
                  </option>
                );
              })}
            </select>

            {terkunci && (
              <p className="text-sm text-amber-700 mt-1">
                Mata kuliah ini sudah diampu dosen tersebut, jadi dosen terkunci
                (1 mata kuliah hanya boleh 1 dosen).
              </p>
            )}

            {dosenDipilih && (
              <div className="mt-2">
                <SksProgress
                  used={terpakaiDosen + sksBaru}
                  max={maxSksDosen(dosenDipilih)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Beban SKS dosen setelah kelas ini disimpan
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="hari" className="block text-sm font-semibold mb-1">Hari</label>
              <select id="hari" name="hari" value={form.hari}
                onChange={onChange} className={inputClass} required>
                <option value="">-- Pilih Hari --</option>
                {hariList.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ruang" className="block text-sm font-semibold mb-1">Ruang</label>
              <input id="ruang" name="ruang" value={form.ruang} onChange={onChange}
                placeholder="Contoh: H.3.2" className={inputClass} required />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm font-semibold">Mahasiswa</p>
              <p className="text-sm text-gray-500">
                {form.mahasiswaIds.length} dipilih
              </p>
            </div>

            <input
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari NIM atau nama..."
              className={`${inputClass} mb-2`}
            />

            {!form.mataKuliahId && (
              <p className="text-sm text-gray-500 mb-2">
                Pilih mata kuliah dulu supaya sisa SKS mahasiswa bisa dihitung.
              </p>
            )}

            <div className="border border-gray-300 rounded-lg max-h-64 overflow-y-auto divide-y">
              {daftarMahasiswa.length === 0 ? (
                <p className="p-4 text-center text-gray-500 text-sm">
                  Mahasiswa tidak ditemukan
                </p>
              ) : (
                daftarMahasiswa.map((m) => {
                  const ambil = sksMahasiswaTerambil(kelas, mataKuliah, m.id, editId);
                  const max = maxSksMahasiswa(m);
                  const checked = form.mahasiswaIds.some((id) => sama(id, m.id));
                  const sudahMk = kelasMahasiswa(kelas, m.id, editId).some((k) =>
                    sama(k.mataKuliahId, form.mataKuliahId)
                  );
                  const melebihi = ambil + sksBaru > max;
                  const blocked =
                    !checked && (!form.mataKuliahId || sudahMk || melebihi);
                  const alasan = !form.mataKuliahId
                    ? ""
                    : sudahMk
                    ? "Sudah ambil MK ini"
                    : melebihi
                    ? "SKS penuh"
                    : "";

                  return (
                    <label
                      key={m.id}
                      className={`flex items-center gap-3 px-4 py-2 ${
                        blocked ? "bg-gray-50 text-gray-400" : "hover:bg-blue-50 cursor-pointer"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={blocked}
                        onChange={() => onToggleMahasiswa(m.id)}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{m.nama}</p>
                        <p className="text-xs">{m.nim}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">
                          {ambil + (checked ? sksBaru : 0)} / {max} SKS
                        </p>
                        {alasan && <p className="text-xs text-red-500">{alasan}</p>}
                      </div>
                    </label>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg">
              Batal
            </button>
            <button type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default KelasModal;