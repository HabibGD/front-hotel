export function StatCard({ icon, value, label }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-purple-500 text-white flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-gray-500">{label}</p>
      </div>
    </div>
  );
}
