import { useEffect, useState } from "react";
import axios from "axios";
import KhutbahCard from "../components/KhutbahCard";
import BackButton from "../components/BackButton";

function Khutbahs() {

  const [khutbahs, setKhutbahs] = useState([]);
  
    const fetchKhutbahs = async () => {
      const response = await axios.get(
        "http://localhost:5000/api/khutbahs"
      );
  
      setKhutbahs(response.data);
    };

  useEffect(() => {
    fetchKhutbahs();
  }, []);

  return (
    <div>

      {/* <BackButton /> */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {khutbahs.map((khutbah) => (
        <KhutbahCard
          key={khutbah.id}
          khutbah={khutbah}
        />
      ))}
    </div>
    </div>

  );
}

export default Khutbahs;