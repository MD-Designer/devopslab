import { useEffect, useState } from "react";
import { BiChevronLeft, BiChevronRight, BiStar } from "react-icons/bi";

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    price: 120,
    guests: 2,
    city: "Istanbul",
    type: "Double",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
  },
  {
    id: 2,
    name: "Family Room",
    price: 180,
    guests: 4,
    city: "Antalya",
    type: "Family",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
  },
  {
    id: 3,
    name: "Luxury Suite",
    price: 250,
    guests: 3,
    city: "Istanbul",
    type: "Suite",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  },
  {
    id: 4,
    name: "Standard Room",
    price: 90,
    guests: 2,
    city: "Izmir",
    type: "Double",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
  },
  {
    id: 5,
    name: "Executive Room",
    price: 200,
    guests: 2,
    city: "Ankara",
    type: "Executive",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843",
  },
  {
    id: 6,
    name: "Presidential Suite",
    price: 450,
    guests: 5,
    city: "Bodrum",
    type: "Suite",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
  },
  {
    id: 7,
    name: "Sea View Room",
    price: 160,
    guests: 2,
    city: "Antalya",
    type: "Double",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
  },
  {
    id: 8,
    name: "Modern Suite",
    price: 280,
    guests: 3,
    city: "Istanbul",
    type: "Suite",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061",
  },
  {
    id: 9,
    name: "Cozy Room",
    price: 110,
    guests: 2,
    city: "Izmir",
    type: "Double",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7",
  },
  {
    id: 10,
    name: "Royal Family Suite",
    price: 350,
    guests: 5,
    city: "Bodrum",
    type: "Family",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6",
  },
];

const PopularHotel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);

  // تعداد کارت‌ها بر اساس صفحه
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.ceil(rooms.length / itemsPerView) - 1;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="py-14 bg-emerald-50/20 mt-15">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-emerald-600 font-semibold mb-2">
              Popular Hotels
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Popular Hotels
            </h2>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="
                w-11 h-11
                rounded-full
                border border-gray-300
                bg-white
                flex items-center justify-center
                hover:bg-gray-100
                transition
              "
            >
              <BiChevronLeft size={22} />
            </button>

            <button
              onClick={nextSlide}
              className="
                w-11 h-11
                rounded-full
                border border-gray-300
                bg-white
                flex items-center justify-center
                hover:bg-gray-100
                transition
              "
            >
              <BiChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {rooms.map((room) => (
              <div
                key={room.id}
                className="
                  min-w-full
                  md:min-w-[50%]
                  lg:min-w-[33.333%]
                  p-2
                "
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
                  {/* Image */}
                  <div className="relative h-62 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="
                        w-full
                        h-full
                        object-cover
                        hover:scale-105
                        transition-all
                        duration-300
                      "
                    />

                    {/* Rating */}
                    <div
                      className="
                      absolute
                      top-4
                      right-4
                      bg-white
                      px-3
                      py-1.5
                      rounded-full
                      flex
                      items-center
                      gap-1
                      shadow
                    "
                    >
                      <BiStar
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      <span className="font-semibold text-sm">
                        {room.rating}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {room.name}
                      </h3>

                      <span className="text-sm text-gray-500">{room.city}</span>
                    </div>

                    <p className="text-gray-500 text-sm mb-4">
                      {room.type} • {room.guests} Guests
                    </p>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-gray-900">
                          ${room.price}
                        </span>

                        <span className="text-gray-500 text-sm">/night</span>
                      </div>

                      <button
                        className="
                        bg-emerald-600
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        hover:bg-emerald-700
                        transition
                      "
                      >
                        View Room
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                h-2.5
                rounded-full
                transition-all
                ${
                  currentIndex === index
                    ? "w-8 bg-emerald-600"
                    : "w-2.5 bg-gray-300"
                }
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularHotel;

