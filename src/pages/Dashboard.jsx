import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StatCard } from "../components/StatCard";
import axios from "axios";

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();


    const fetchHotels = async () => {
    try {
      const response = await axios.get(
        "https://simple-hotel-app.onrender.com/api/hotels/");
      setHotels(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      
      navigate("/login");
    } else {
      setIsLoggedIn(true);
    }
  }, [navigate]);

  if (!isLoggedIn) {
 
    return null;
  }

  return (
    <div className="ml-0 md:ml-70 px-6"> 
      <h1 className="text-2xl font-semibold mb-1">
        Bienvenue sur RED Product
      </h1>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet consectetur
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard icon="📄" value="125" label="Formulaires" />
        <StatCard icon="💬" value="40" label="Messages" />
        <StatCard icon="✉️" value="25" label="E-mails" />
        <StatCard icon="🏨" value={hotels.length} label="Hôtels" />
      </div>
    </div>
  );
}
