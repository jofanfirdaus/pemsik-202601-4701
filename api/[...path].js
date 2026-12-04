import fs from "fs";
import path from "path";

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
  res.setHeader("Cache-Control", "no-store");

  const url = new URL(req.url, "http://localhost");
  const [resource, rawId] = url.pathname
    .replace(/^\/api\/?/, "")
    .split("/")
    .filter(Boolean);
  const id = rawId ? decodeURIComponent(rawId) : undefined;

  if (!resource || !Array.isArray(db[resource])) {
    return res.status(404).json({ message: "Resource tidak ditemukan" });
  }

  let body = req.body ?? {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const list = db[resource];

  // /api/<resource>
  if (id === undefined) {
    if (req.method === "GET") {
      let result = list;
      url.searchParams.forEach((value, key) => {
        if (key.startsWith("_")) return;
        if (key === "path" || key === "...path") return; // parameter bawaan Vercel
        result = result.filter((item) => String(item[key]) === value);
      });
      return res.status(200).json(result);
    }

    if (req.method === "POST") {
      const item = { ...body, id: newId() };
      list.push(item);
      return res.status(201).json(item);
    }

    return res.status(405).json({ message: "Method tidak didukung" });
  }

  // /api/<resource>/<id>
  const index = list.findIndex((item) => same(item.id, id));
  if (index === -1) {
    return res.status(404).json({ message: "Data tidak ditemukan" });
  }

  if (req.method === "GET") {
    return res.status(200).json(list[index]);
  }

  if (req.method === "PUT") {
    list[index] = { ...body, id: list[index].id };
    return res.status(200).json(list[index]);
  }

  if (req.method === "PATCH") {
    list[index] = { ...list[index], ...body, id: list[index].id };
    return res.status(200).json(list[index]);
  }

  if (req.method === "DELETE") {
    list.splice(index, 1);
    return res.status(200).json({});
  }

  return res.status(405).json({ message: "Method tidak didukung" });
}