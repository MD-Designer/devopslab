import { BiLocationPlus, BiStar } from "react-icons/bi";

const HotelItem = ({ room }) => {
  return (
    <div className="border hover:shadow-md transition duration-300 shadow-emerald-500 relative border-emerald-600 rounded-xl overflow-hidden">
      <div>
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-48 object-cover"
        />
      </div>

      <div className="p-4">
        <h2 className="font-bold text-lg">{room.name}</h2>

        <p className="flex-col flex ">
          Location: {room.city}
          <span className="flex items-center text-xs font-medium">
            <BiLocationPlus className="mr-1" />
            3.70 miles
          </span>
        </p>

        <div className="flex justify-end">
          <p className="">
            <span className="text-xs font-bold">From *</span> ${room.price}
          </p>
        </div>
        <p>{room.type}</p>

        <p>Guests: {room.guests}</p>

        <div className="flex justify-end">
          <button className="bg-emerald-700 text-white text-sm font-bold px-3 py-1 rounded">Select Date</button>
        </div>
      </div>

      <div className="absolute top-2 left-3 rounded-full px-2 py-1 bg-amber-400 text-yellow-100 flex items-center gap-1">
        <BiStar size={16} />
        <span>{room.rating}</span>
      </div>
    </div>
  );
};

export default HotelItem;
