import path from "path";
import fs from "fs";

const load = () => {
  const raw = fs.readFileSync(path.join(process.cwd(), "db.json"), "utf-8");
  const { $schema, ...data } = JSON.parse(raw);
  return data;
};

// disimpan di memori selama instance function masih hidup
let db = load();

const newId = () => Math.random().toString(36).slice(2, 13);
const same = (a, b) => String(a) === String(b);

export default function handler(req, res) {
  // ... isi handler sama persis seperti sebelumnya
}