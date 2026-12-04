const SksProgress = ({ used, max }) => {
  const percent = Math.min(100, Math.round((used / (max || 1)) * 100));
  const color =
    percent >= 100 ? "bg-red-500" : percent >= 75 ? "bg-amber-500" : "bg-green-500";

  return (
    <div className="min-w-32">
      <p className="text-sm">
        {used} / {max} SKS
      </p>
      <div className="h-2 bg-gray-200 rounded-full mt-1">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default SksProgress;