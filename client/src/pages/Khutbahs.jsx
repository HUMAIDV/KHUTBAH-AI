import { useEffect, useState } from "react";
import axios from "axios";
import KhutbahCard from "../components/KhutbahCard";
import BackButton from "../components/BackButton";
import Loader from "../components/Loader";

function Khutbahs() {

  const [khutbahs, setKhutbahs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  
  const fetchKhutbahs = async () => {
      setIsLoading(true);
      const response = await axios.get(
        "http://localhost:5000/api/khutbahs"
      );
  
      setKhutbahs(response.data);
      setIsLoading(false)
    };

 useEffect(() => {
  // Always run on initial page load
  if (khutbahs.length === 0 && isLoading === false) {
    fetchKhutbahs();
  }

  // Check if any record in the current state is still pending
  const hasPending = khutbahs.some(k => k.transcript_status === "pending");

  if (hasPending) {
    const timer = setTimeout(() => {
      fetchKhutbahs();
    }, 10000); // Checks every 10 seconds

    return () => clearTimeout(timer);
  }
}, [khutbahs]); // Runs again whenever the data list updates

if (isLoading) {
    return (
      <Loader />
    );
  }
  return (
    <div>

      {/* <BackButton /> */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {khutbahs.map((khutbah) => (
        <KhutbahCard
          key={khutbah.id}
          khutbah={khutbah}
          isLoading={isLoading}
        />
      ))}
    </div>
    </div>

  );
}

export default Khutbahs;