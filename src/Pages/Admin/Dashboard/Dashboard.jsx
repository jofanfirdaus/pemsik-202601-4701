import { useMemo } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Card from "@/Pages/Admin/Components/Card";
import { useMahasiswa } from "@/Utils/Hooks/useMahasiswa";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useKelas } from "@/Utils/Hooks/useKelas";

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#7c3aed", "#0891b2"];
const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const ChartCard = ({ title, subtitle, children }) => (
  <Card className="min-w-0 !p-6">
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
    <div className="w-full h-72">{children}</div>
  </Card>
);

const Dashboard = () => {
  const { data: mahasiswa = [], isLoading: l1 } = useMahasiswa();
  const { data: dosen = [], isLoading: l2 } = useDosen();
  const { data: mataKuliah = [], isLoading: l3 } = useMataKuliah();
  const { data: kelas = [], isLoading: l4 } = useKelas();

  const isLoading = l1 || l2 || l3 || l4;

  // 1. Bar chart: jumlah data per kategori
  const ringkasan = useMemo(
    () => [
      { name: "Mahasiswa", jumlah: mahasiswa.length },
      { name: "Dosen", jumlah: dosen.length },
      { name: "Mata Kuliah", jumlah: mataKuliah.length },
      { name: "Kelas", jumlah: kelas.length },
    ],
    [mahasiswa, dosen, mataKuliah, kelas]
  );

  // 2. Pie chart: sebaran SKS mata kuliah
  const sebaranSks = useMemo(() => {
    const count = {};
    mataKuliah.forEach((mk) => {
      count[mk.sks] = (count[mk.sks] || 0) + 1;
    });
    return Object.keys(count)
      .sort((a, b) => a - b)
      .map((sks) => ({ name: `${sks} SKS`, value: count[sks] }));
  }, [mataKuliah]);

  // 3. Line chart: jumlah mata kuliah per semester
  const perSemester = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        semester: `Smt ${i + 1}`,
        jumlah: mataKuliah.filter((mk) => Number(mk.semester) === i + 1).length,
      })),
    [mataKuliah]
  );

  // 4. Bar chart: jumlah kelas per hari
  const kelasPerHari = useMemo(
    () =>
      HARI.map((hari) => ({
        hari,
        jumlah: kelas.filter((k) => k.hari === hari).length,
      })),
    [kelas]
  );

  const cards = [
    { label: "Mahasiswa", value: mahasiswa.length, icon: "🎓", color: "bg-blue-100 text-blue-700" },
    { label: "Dosen", value: dosen.length, icon: "👨‍🏫", color: "bg-green-100 text-green-700" },
    { label: "Mata Kuliah", value: mataKuliah.length, icon: "📚", color: "bg-amber-100 text-amber-700" },
    { label: "Kelas", value: kelas.length, icon: "🏫", color: "bg-purple-100 text-purple-700" },
  ];

  if (isLoading) return <p className="text-gray-500">Loading...</p>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Selamat Datang di Dashboard</h2>

      {/* Kartu ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${c.color}`}>
              {c.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">Total {c.label}</p>
              <p className="text-3xl font-bold text-gray-800">{c.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartCard title="Ringkasan Data" subtitle="Jumlah data per kategori (Bar Chart)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ringkasan}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="jumlah" name="Jumlah" radius={[6, 6, 0, 0]}>
                {ringkasan.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sebaran SKS" subtitle="Proporsi mata kuliah berdasarkan SKS (Pie Chart)">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sebaranSks}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label={({ name, value }) => `${name}: ${value}`}
              >
                {sebaranSks.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Mata Kuliah per Semester" subtitle="Jumlah mata kuliah di tiap semester (Line Chart)">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={perSemester}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="jumlah"
                name="Mata Kuliah"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Jadwal Kelas per Hari" subtitle="Jumlah kelas di setiap hari (Bar Chart)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={kelasPerHari}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hari" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="jumlah" name="Kelas" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;