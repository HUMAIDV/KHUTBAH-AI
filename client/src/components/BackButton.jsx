import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="ml-5 mt-5 mb-0 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
    >
      ← Back
    </button>
  );
}

export default BackButton;