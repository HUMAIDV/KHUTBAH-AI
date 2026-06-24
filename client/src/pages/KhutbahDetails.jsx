import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function KhutbahDetails() {
  const { id } = useParams();

  const [khutbah, setKhutbah] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const navigate = useNavigate();

  const fetchKhutbah = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/khutbahs/${id}`);

      setKhutbah(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKhutbah();
  }, []);

  const deleteKhutbah = async () => {
    // const confirmDelete = window.confirm(
    //   "Are you sure you want to delete this khutbah?"
    // );

    // if (!confirmDelete) return;

    try {
      //   await supabase.storage
      // .from("khutbah-audio")
      // .remove([file_name]);

      await axios.delete(`http://localhost:5000/api/khutbahs/${id}`);

      toast.success("Khutbah deleted successfully");

      navigate("/khutbahs");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete khutbah");
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <Loader />
      </div>
    );
  }

  if (!khutbah) {
    return (
      <div className="p-6">
        {" "}
        <h2 className="text-xl font-semibold text-red-500">
          Khutbah not found{" "}
        </h2>{" "}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {" "}
      <div className="bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-bold mb-4">{khutbah.title}</h1>
        <div className="mb-4">
          <span className="font-semibold">Status:</span>{" "}
          {khutbah.transcript_status === "completed" && (
            <span className="text-green-600 font-semibold">Transcribed</span>
          )}
          {khutbah.transcript_status === "pending" && (
            <span className="text-yellow-600 font-semibold">Processing</span>
          )}
          {khutbah.transcript_status === "failed" && (
            <span className="text-red-600 font-semibold">Failed</span>
          )}
        </div>
        <div className="mb-6">
          <audio controls className="w-full">
            <source src={khutbah.audio_url} type="audio/mpeg" />
            Your browser does not support audio.
          </audio>
        </div>
        <hr className="mb-6" />
        <h2 className="text-2xl font-semibold mb-2">Transcript</h2>
        {khutbah.arabic_transcript ? (
          <div className="bg-gray-50 rounded-xl p-4 whitespace-pre-wrap leading-8 text-lg">
            {khutbah.arabic_transcript}
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
            Transcription is in progress...
          </div>
        )}
        <hr className="mb-6" />

        <button
          onClick={() => setShowDeleteModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Delete Khutbah
        </button>

        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
              <h2 className="text-xl font-bold mb-3">Delete Khutbah</h2>

              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this khutbah? This action cannot
                be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  onClick={deleteKhutbah}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
