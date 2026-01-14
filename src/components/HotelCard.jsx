import { useNavigate } from "react-router-dom";

export default function HotelCard({ hotel }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <img
        src={hotel.image_url}
        alt={hotel.nom}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <p className="text-sm text-orange-600">{hotel.adresse}</p>

        <h2
          className="text-xl font-semibold cursor-pointer hover:underline"
          onClick={() => navigate(`/hotels/${hotel.id}`)}
        >
          {hotel.nom}
        </h2>

        <p className="text-gray-600 mt-1">
          {hotel.prix} XOF par nuit
        </p>
      </div>
    </div>
  );
}

