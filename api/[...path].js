import fs from "fs";
import path from "path";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const cwd = process.cwd();
  const kandidat = [
    path.join(cwd, "db.json"),
    path.join(cwd, "api", "db.json"),
    path.join(cwd, "..", "db.json"),
  ];

  const hasil = kandidat.map((p) => ({ p, ada: fs.existsSync(p) }));

  let isi = null;
  const ketemu = hasil.find((h) => h.ada);
  if (ketemu) {
    try {
      const data = JSON.parse(fs.readFileSync(ketemu.p, "utf-8"));
      isi = { keys: Object.keys(data), jumlahUsers: data.users?.length };
    } catch (e) {
      isi = { error: String(e) };
    }
  }

  res.status(200).json({
    versi: "tes-2",
    cwd,
    daftarFileCwd: fs.readdirSync(cwd),
    hasil,
    isi,
  });
}