import { Link } from "react-router-dom";


function KhutbahCard({ khutbah }) {
  
  return (
    <Link to={`/khutbahs/${khutbah.id}`}>

    {/* // <div className="bg-red rounded-2xl shadow-xl p-5 hover:shadow-2xl transition"> */}
    <div className="bg-white rounded-2xl shadow-xl p-5 hover:shadow-2xl transition duration-300">

      <h2 className="text-xl font-semibold mb-2">
        {khutbah.title}
      </h2>
      <p className="mt-2 text-sm text-gray-600 mb-2">
        {khutbah.arabic_transcript
          ? "Transcript : " + khutbah.arabic_transcript.slice(0, 33) + "..."
          : "Transcript not available"}
      </p>

      <p className="text-gray-500 text-sm mb-4">
        {new Date(khutbah.created_at).toLocaleDateString()}
      </p>

      <audio controls className="w-full mb-4">
        <source src={khutbah.audio_url} />
      </audio>

      <div className="flex justify-between items-center">
        {/* <span className="text-green-600 font-semibold"> */}
        <span className="text-sm">
          Status: {khutbah.transcript_status === "pending" ? (
              "Transcribing..."
          ):(
              "Transcribed"
          )}
        </span>
{/* 
        <button className="bg-black text-white px-4 py-2 rounded-lg">
          View
        </button> */}
      </div>

    </div>
    </Link>

  );
}

export default KhutbahCard;