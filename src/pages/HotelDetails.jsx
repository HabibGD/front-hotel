import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function HotelDetails() {
  const { id } = useParams(); 
  const [hotel, setHotel] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(
          `https://simple-hotel-app.onrender.com/api/hotels/${id}/`
        );
        setHotel(response.data);
      } catch (error) {
        console.log(error);
        navigate("/"); 
      }
    };

    fetchHotel();
  }, [id, navigate]);

  if (!hotel)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Chargement...</p>
      </div>
    );

  return (
    <div className="ml-0 md:ml-70 px-4 md:px-6 py-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl ">

        <img
          src={hotel.image_url}
          alt={hotel.nom}
          className="w-full h-64 md:h-96 object-cover"
        />

      
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{hotel.nom}</h1>
          <p className="text-sm text-orange-600 mb-4">{hotel.adresse}</p>

          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Description:</span> {hotel.description}
          </p>
          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Contact:</span> {hotel.contact}
          </p>
          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Prix:</span> {hotel.prix} € / nuit
          </p>

         
          <button
            onClick={() => navigate(-1)}
            className="mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            Retour
          </button>
        </div>
      </div>
    </div>
  );
}
