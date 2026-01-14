import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import axios from "axios";
import { FiLogOut } from "react-icons/fi";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [currentPage, setCurrentPage] = useState(1);
  const hotelsPerPage = 6; 
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access");
    setIsLoggedIn(!!token);
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await axios.get(
        "https://simple-hotel-app.onrender.com/api/hotels/"
      );
      setHotels(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setIsLoggedIn(false);
    navigate("/login");
  };

  
  const filteredHotels = hotels.filter((hotel) =>
    hotel.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const indexOfLastHotel = currentPage * hotelsPerPage;
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
  const paginatedHotels = filteredHotels.slice(indexOfFirstHotel, indexOfLastHotel);
  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);

  return (
    <div className="ml-0 md:ml-70 px-6">

      <div className="sticky top-0 bg-white p-6 mb-10 w-full flex flex-col md:flex-row md:justify-between items-center gap-4">

        <div className="hidden md:block">
          <h1 className="text-3xl font-bold pb-2">Liste des hôtels</h1>
          <h2 className="text-2xl text-gray-700">
            Hôtels <span className="text-gray-400">{hotels.length}</span>
          </h2>
        </div>

        <div className="w-full md:w-1/3">
          <input
            type="text"
            placeholder="Rechercher un hôtel..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); 
            }}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring focus:ring-black-50"
          />
        </div>

        <div className="block md:hidden">
          <Link
            to="/dashboard"
            className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            Dashboard
          </Link>
        </div>

        <div className="flex gap-4">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="
                flex items-center gap-2 px-4 py-2 
                text-black md:text-white 
                md:bg-black 
                rounded 
                md:hover:bg-red-600 
                transition
              "
            >
              <FiLogOut className="text-lg" />
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-black rounded hover:bg-black hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {paginatedHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded border ${
                currentPage === idx + 1
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-gray-200"
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
