import { useNavigate, useParams } from "react-router-dom";
import HotelCardDetails from "../components/HotelCardDetails";

const hotels = [
  {
    id: 1,
    name: "Miro Hotel Istanbul",
    city: "Istanbul",
    country: "Turkey",
    price: 120,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description:
      "A beautiful luxury hotel in the heart of Istanbul with comfortable rooms and modern facilities.",
  },
  {
    id: 2,
    name: "Grand Antalya Hotel",
    city: "Antalya",
    country: "Turkey",
    price: 150,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    description:
      "Enjoy a relaxing stay with beautiful views, comfortable rooms and excellent service.",
  },
  {
    id: 3,
    name: "Luxury Istanbul Hotel",
    city: "Istanbul",
    country: "Turkey",
    price: 220,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    description:
      "A premium hotel offering luxury rooms, great location and unforgettable experiences.",
  },
];

const HotelDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const hotel = hotels.find(
    (hotel) => hotel.id === Number(id)
  );

  if (!hotel) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl font-semibold text-gray-700">
          Hotel not found
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-6">
      <div className="mx-auto max-w-6xl">

        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center rounded-full border border-gray-200 bg-white px-5 py-2.5 font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 hover:shadow-md"
          >
            ← Back
          </button>
        </div>

        <HotelCardDetails hotel={hotel} />

      </div>
    </div>
  );
};

export default HotelDetails;