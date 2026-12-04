import dbData from "../db.json";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const keys = Object.keys(dbData || {});
  res.status(200).json({
    versi: "tes-1",
    url: req.url,
    keys,
    jumlahUsers: Array.isArray(dbData.users) ? dbData.users.length : "bukan array",
  });
}