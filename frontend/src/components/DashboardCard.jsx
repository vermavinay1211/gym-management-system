function DashboardCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#22c55e]">
      <h2 className="text-gray-500 text-lg">
        {title}
      </h2>

      <h1 className="text-3xl font-bold mt-2">
        {value}
      </h1>
    </div>
  );
}

export default DashboardCard;