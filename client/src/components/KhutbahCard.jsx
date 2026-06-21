function KhutbahCard({ khutbah }) {
  return (
    // <div className="bg-red rounded-2xl shadow-xl p-5 hover:shadow-2xl transition">
    <div className="bg-white rounded-2xl shadow-xl p-5 hover:shadow-2xl transition duration-300">

      <h2 className="text-xl font-semibold mb-2">
        {khutbah.title}
      </h2>

      <p className="text-gray-500 text-sm mb-4">
        {new Date(khutbah.created_at).toLocaleDateString()}
      </p>

      <audio controls className="w-full mb-4">
        <source src={khutbah.audio_url} />
      </audio>

      <div className="flex justify-between items-center">
        <span className="text-sm">
          Status: Pending
        </span>

        <button className="bg-black text-white px-4 py-2 rounded-lg">
          View
        </button>
      </div>

    </div>
  );
}

export default KhutbahCard;