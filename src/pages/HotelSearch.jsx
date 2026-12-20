import { FiEye } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";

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

const HotelSearch = () => {
  const [searchParams] = useSearchParams();

  const destination = searchParams.get("destination");
  const date = searchParams.get("date");
  const guests = searchParams.get("guests");

  const filteredHotels = hotels.filter(
    (hotel) => hotel.city.toLowerCase() === destination?.toLowerCase(),
  );

  return (
    <section className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">
        {/* Search Info */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Hotels in {destination}
          </h1>

          <div className="mt-3 flex flex-wrap gap-4 text-gray-600">
            <p>📅 {date}</p>
            <p>👤 {guests} Guests</p>
            <p>🏨 {filteredHotels.length} Hotels Found</p>
          </div>
        </div>

        {filteredHotels.length > 0 ? (
          <div className="space-y-5">
            {filteredHotels.map((hotel) => (
              <div
                key={hotel.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-lg md:flex-row"
              >
                {/* Image */}
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="h-64 w-full object-cover hover:scale-105 transition duration-200 md:h-56 md:w-72"
                />

                {/* Information */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-2xl font-bold text-gray-900">
                        {hotel.name}
                      </h2>

                      <span className="shrink-0 rounded-lg bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                        ★ {hotel.rating}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                      {hotel.city}, {hotel.country}
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-600">
                      {hotel.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        ${hotel.price}
                      </span>

                      <span className="text-sm text-gray-500"> / night</span>
                    </div>

                    <Link
                      to={`/hotels/${hotel.id}`}
                      className="rounded-full group relative inline-flex items-center gap-2 bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      <span className="relative z-10">View Details</span>
                      <FiEye className="h-4 w-4 relative" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <h2 className="text-2xl font-bold text-gray-900">
              No hotels found
            </h2>

            <p className="mt-2 text-gray-500">
              We couldn't find any hotels in {destination}.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HotelSearch;
