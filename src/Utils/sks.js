export const DEFAULT_MAX_SKS_DOSEN = 12;
export const DEFAULT_MAX_SKS_MAHASISWA = 24;

export const sama = (a, b) => String(a) === String(b);

export const sksMataKuliah = (mataKuliah, id) =>
  Number(mataKuliah.find((m) => sama(m.id, id))?.sks ?? 0);

export const maxSksDosen = (d) => Number(d?.maxSks ?? DEFAULT_MAX_SKS_DOSEN);
export const maxSksMahasiswa = (m) => Number(m?.maxSks ?? DEFAULT_MAX_SKS_MAHASISWA);

// total SKS yang diampu dosen (dihitung per kelas)
export const sksDosenTerpakai = (kelas, mataKuliah, dosenId, excludeId = null) =>
  kelas
    .filter((k) => sama(k.dosenId, dosenId) && k.id !== excludeId)
    .reduce((t, k) => t + sksMataKuliah(mataKuliah, k.mataKuliahId), 0);

// kelas yang diikuti seorang mahasiswa
export const kelasMahasiswa = (kelas, mahasiswaId, excludeId = null) =>
  kelas.filter(
    (k) =>
      k.id !== excludeId &&
      (k.mahasiswaIds ?? []).some((id) => sama(id, mahasiswaId))
  );

// total SKS yang sudah diambil mahasiswa
export const sksMahasiswaTerambil = (kelas, mataKuliah, mahasiswaId, excludeId = null) =>
  kelasMahasiswa(kelas, mahasiswaId, excludeId).reduce(
    (t, k) => t + sksMataKuliah(mataKuliah, k.mataKuliahId),
    0
  );

// dosen yang sudah mengampu mata kuliah ini (aturan 1 MK = 1 dosen)
export const dosenTerkunci = (kelas, mataKuliahId, excludeId = null) =>
  kelas.find((k) => k.id !== excludeId && sama(k.mataKuliahId, mataKuliahId))
    ?.dosenId ?? "";

// mengembalikan pesan error, atau null kalau semua aturan terpenuhi
export const validasiKelas = ({ form, editId, kelas, mataKuliah, dosen, mahasiswa }) => {
  const mk = mataKuliah.find((m) => sama(m.id, form.mataKuliahId));
  const sksBaru = sksMataKuliah(mataKuliah, form.mataKuliahId);

  // aturan 1: satu mata kuliah hanya boleh satu dosen
  const terkunci = dosenTerkunci(kelas, form.mataKuliahId, editId);
  if (terkunci && !sama(terkunci, form.dosenId)) {
    const nama = dosen.find((d) => sama(d.id, terkunci))?.nama ?? "dosen lain";
    return `Mata kuliah ${mk?.nama} sudah diampu ${nama}. Satu mata kuliah hanya boleh 1 dosen.`;
  }

  // aturan 2: batas SKS dosen
  const d = dosen.find((x) => sama(x.id, form.dosenId));
  const terpakai = sksDosenTerpakai(kelas, mataKuliah, form.dosenId, editId);
  if (terpakai + sksBaru > maxSksDosen(d)) {
    return `SKS ${d?.nama} melebihi batas (${terpakai} + ${sksBaru} > ${maxSksDosen(d)} SKS).`;
  }

  // aturan 3: batas SKS tiap mahasiswa + tidak boleh ambil MK yang sama dua kali
  for (const id of form.mahasiswaIds) {
    const m = mahasiswa.find((x) => sama(x.id, id));
    if (!m) continue;

    const dobel = kelasMahasiswa(kelas, id, editId).some((k) =>
      sama(k.mataKuliahId, form.mataKuliahId)
    );
    if (dobel) return `${m.nama} sudah mengambil mata kuliah ${mk?.nama} di kelas lain.`;

    const ambil = sksMahasiswaTerambil(kelas, mataKuliah, id, editId);
    if (ambil + sksBaru > maxSksMahasiswa(m)) {
      return `SKS ${m.nama} melebihi batas (${ambil} + ${sksBaru} > ${maxSksMahasiswa(m)} SKS).`;
    }
  }

  return null;
};