import image from '../assets/image.png';
export const Home = () => {
  return (
    <section
      id="Home"
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center px-2 py-5 transition-all duration-500"
    >
      {/* Top Bar - Word & Idiom of the Day */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 bg-gradient-to-r from-orange-500 to-yellow-400 text-white rounded-xl p-3 mb-6 shadow-lg max-w-5xl text-center">
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-lg sm:text-xl font-semibold">Word of the Day</h2>
          <p className="text-sm sm:text-base italic">"Eloquent" – fluent or persuasive in speaking or writing.</p>
        </div>
        <div className="hidden sm:block h-8 w-[2px] bg-white opacity-60 rounded-lg"></div>
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-lg sm:text-xl font-semibold">Idiom of the Day</h2>
          <p className="text-sm sm:text-base italic">"Beat around the bush" – avoid talking about the main topic.</p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* Left Content */}
        <div className="flex flex-col justify-center items-start space-y-3 text-center md:text-left">
          <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-orange-600 to-yellow-500 text-transparent bg-clip-text">
            Welcome to SilentVoice
          </h1>
          
          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-md">
            Master aptitude the smart way — not your regular aptitude learning platform.Learn, practice, and track your progress all in one place.
           
          </p>
          <button className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform">
            Explore Now
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
         
          <img
           
          src={image}
             alt="Learning Illustration"
             className="w-64 sm:w-80 md:w-96 drop-shadow-lg animate-float"/>
        </div>
      </div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
