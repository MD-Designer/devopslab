import { FiHome, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

const Compass = () => (
  <svg
    viewBox="0 0 200 200"
    className="h-24 w-24 shrink-0 sm:h-44 sm:w-44"
    fill="none"
  >
    {/* Outer circles */}
    <circle
      cx="100"
      cy="100"
      r="92"
      stroke="#F5F3EE"
      strokeWidth="1"
      opacity="0.25"
    />

    <circle
      cx="100"
      cy="100"
      r="70"
      stroke="#F5F3EE"
      strokeWidth="1"
      opacity="0.4"
    />

    {/* Compass ticks */}
    {[...Array(24)].map((_, i) => {
      const angle = (i * 360) / 24;
      const long = i % 6 === 0;

      return (
        <line
          key={i}
          x1="100"
          y1={long ? "8" : "14"}
          x2="100"
          y2="20"
          stroke="#F5F3EE"
          strokeWidth={long ? "1.5" : "1"}
          opacity={long ? 0.8 : 0.35}
          transform={`rotate(${angle} 100 100)`}
        />
      );
    })}

    {/* Directions */}
    <text
      x="100"
      y="34"
      textAnchor="middle"
      fill="#F5F3EE"
      fontSize="11"
      fontFamily="serif"
      opacity="0.9"
    >
      N
    </text>

    <text
      x="166"
      y="104"
      textAnchor="middle"
      fill="#F5F3EE"
      fontSize="11"
      fontFamily="serif"
      opacity="0.9"
    >
      E
    </text>

    <text
      x="100"
      y="174"
      textAnchor="middle"
      fill="#F5F3EE"
      fontSize="11"
      fontFamily="serif"
      opacity="0.9"
    >
      S
    </text>

    <text
      x="34"
      y="104"
      textAnchor="middle"
      fill="#F5F3EE"
      fontSize="11"
      fontFamily="serif"
      opacity="0.9"
    >
      W
    </text>

    {/* Needle */}
    <g
      className="origin-center animate-[spin_18s_linear_infinite]"
      style={{ transformOrigin: "100px 100px" }}
    >
      <polygon
        points="100,40 108,100 100,160 92,100"
        fill="#B5502C"
        opacity="0.9"
      />

      <polygon
        points="100,40 108,100 92,100"
        fill="#F5F3EE"
      />
    </g>

    {/* Center */}
    <circle
      cx="100"
      cy="100"
      r="5"
      fill="#F5F3EE"
    />
  </svg>
);

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0F172A] px-5">

      {/* Background 404 */}
      <div className="pointer-events-none absolute left-1/2 top-32 flex -translate-x-1/2 -translate-y-1/2 select-none items-center font-mono font-bold leading-none whitespace-nowrap">

        {/* Left 4 */}
        <span className="text-[10rem] tracking-[-0.08em] text-white/[0.035] xs:text-[11rem] sm:text-[22rem]">
          4
        </span>

        {/* Compass */}
        <div className="-mx-1 mt-4 translate-y-3 opacity-90 sm:-mx-3 sm:mt-6 sm:translate-y-4">
          <Compass />
        </div>

        {/* Right 4 */}
        <span className="text-[10rem] tracking-[-0.08em] text-white/[0.035] xs:text-[11rem] sm:text-[22rem]">
          4
        </span>
      </div>

      {/* Green glow */}
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl sm:h-72 sm:w-72" />

      {/* Content */}
      <div className="relative z-10 mt-6 flex flex-col items-center text-center sm:mt-10">

        {/* Error */}
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400 sm:text-xs sm:tracking-[0.25em]">
          Error 404
        </span>

        {/* Title */}
        <h1 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-white sm:mt-4 sm:text-4xl">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="mt-3 max-w-[300px] text-xs leading-5 text-slate-400 sm:max-w-sm sm:text-sm sm:leading-6">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        {/* Back Home */}
        <Link
          to="/"
          className="group relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-emerald-600/90 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-950/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-emerald-500/20 sm:mt-8 sm:px-5"
        >
          {/* Glass shine */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-16 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          {/* Home icon */}
          <FiHome className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />

          {/* Text */}
          <span className="relative z-10">
            بازگشت به خانه
          </span>

          {/* Arrow */}
          <FiArrowLeft className="relative z-10 h-4 w-4 -scale-x-100 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;