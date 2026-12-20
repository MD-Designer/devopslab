const HotelCardDetails = ({ hotel }) => {
  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl">

      {/* Image */}
      <div className="relative h-[420px] w-full">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Hotel Name */}
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl font-bold md:text-4xl">
            {hotel.name}
          </h1>

          <p className="mt-2 text-sm text-gray-200">
            {hotel.city}, {hotel.country}
          </p>
        </div>

        {/* Rating */}
        <div className="absolute right-6 top-6 rounded-xl bg-white px-4 py-2 font-semibold text-gray-900 shadow-lg">
          ⭐ {hotel.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">

        {/* Description */}
        <div className="mb-8">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            About this hotel
          </h2>

          <p className="max-w-3xl leading-7 text-gray-600">
            {hotel.description}
          </p>
        </div>

        {/* Info */}
        <div className="grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">

          <div className="rounded-2xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">
              Location
            </p>

            <p className="mt-1 font-semibold text-gray-900">
              {hotel.city}, {hotel.country}
            </p>
          </div>

          <div className="rounded-2xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">
              Rating
            </p>

            <p className="mt-1 font-semibold text-gray-900">
              ⭐ {hotel.rating} / 5
            </p>
          </div>

          <div className="rounded-2xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">
              Price
            </p>

            <p className="mt-1 text-2xl font-bold text-emerald-600">
              ${hotel.price}
              <span className="ml-1 text-sm font-normal text-gray-500">
                / night
              </span>
            </p>
          </div>

        </div>

        {/* Booking */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-gray-900 p-5 sm:flex-row">

          <div>
            <p className="text-sm text-gray-400">
              Starting from
            </p>

            <p className="text-2xl font-bold text-white">
              ${hotel.price}
              <span className="ml-1 text-sm font-normal text-gray-400">
                / night
              </span>
            </p>
          </div>

          <button className="w-full rounded-full bg-emerald-600 px-8 py-3 font-semibold text-white transition hover:bg-emerald-700 sm:w-auto">
            Book Now
          </button>

        </div>

      </div>
    </div>
  );
};

export default HotelCardDetails;