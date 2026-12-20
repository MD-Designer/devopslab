import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    destination: "",
    date: "",
    guests: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!formData.destination.trim() || !formData.date || !formData.guests) return;

    const params = new URLSearchParams({
      destination: formData.destination,
      date: formData.date,
      guests: formData.guests,
    });
    navigate(`/hotels/search?${params.toString()}`);
  };
  return (
    <section className="relative min-h-[750px] md:min-h-[550px] flex items-center justify-center overflow-visible">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
        alt="Luxury hotel"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55 md:bg-black/50"></div>

      {/* Extra Mobile Blur */}
      <div className="absolute inset-0 backdrop-blur-[2px] md:backdrop-blur-0"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-5 max-w-3xl -mt-64 md:mt-0">
        <p className="text-emerald-400 font-semibold mb-3">
          Welcome to Miro Hotel
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-5">
          Find Your Perfect Stay
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8">
          Discover comfortable rooms, beautiful destinations, and unforgettable
          experiences.
        </p>

        <Link
          to="/hotels"
          className="inline-block bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-semibold transition"
        >
          Explore Rooms
        </Link>
      </div>

      {/* Search Box */}
      <form onSubmit={handleSearchSubmit}>
        <div className="absolute z-20 left-4 right-4 bottom-6 w-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:left-1/2 md:right-auto md:bottom-[-40px] md:-translate-x-1/2 md:w-[90%] md:max-w-6xl md:bg-white md:backdrop-blur-0 md:rounded-full md:p-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {/* Destination */}
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Where are you going?"
              className="w-full border border-gray-200 rounded-full px-4 py-3 outline-none text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-500 transition"
            />

            {/* Date */}
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-full px-4 py-3 outline-none text-gray-800 focus:ring-2 focus:ring-emerald-500 transition"
            />

            {/* Guests */}
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              id="guests"
              className="w-full border border-gray-200 rounded-full px-4 py-3 outline-none text-gray-800 bg-white focus:ring-2 focus:ring-emerald-500 transition"
            >
              <option value="">Number of guests</option>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
            </select>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-4 py-3 font-semibold transition"
            >
              Search Hotels
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default HeroSection;
