export const Slider = () => {
  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-500 text-white py-1.5">
      <div className="flex whitespace-nowrap animate-marquee items-center text-sm sm:text-base font-medium">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="mr-3">Click here to get Aptitude Questions</span>
            <button className="bg-white text-orange-600 font-semibold px-3 py-1 rounded-full shadow-md hover:bg-orange-100 transition text-sm">
              Get
            </button>
          </div>
        ))}
      </div>

      {/* Marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 10s linear infinite;
        }
      `}</style>
    </div>
  );
};
