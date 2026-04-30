import { FaVideo, FaQuestionCircle, FaRobot, FaChartBar, FaBookReader, FaUserClock } from "react-icons/fa";

export const About = () => {
  return (
    <section
      id="About"
      className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-2 flex flex-col items-center justify-center text-center transition-all duration-500"
    >
      {/* Section Title */}
      <h2 className="text-4xl sm:text-3xl font-extrabold bg-gradient-to-r from-orange-600 to-yellow-500 text-transparent bg-clip-text mb-6">
        Why Choose Us
      </h2>

      {/* Intro Text */}
      <div className="max-w-5xl text-gray-700 dark:text-gray-300 mb-6 text-base sm:text-lg leading-relaxed px-4">
        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-5xl mb-12 px-4">
  <span className="font-semibold text-orange-600 dark:text-yellow-400">PragyaPrep</span> is a smart web-based aptitude platform that combines 
  <span className="font-semibold text-orange-600 dark:text-yellow-400"> conceptual learning</span>, 
  <span className="font-semibold text-orange-600 dark:text-yellow-400"> guided video explanations</span>, 
  and <span className="font-semibold text-orange-600 dark:text-yellow-400"> real-time practice</span> in one interactive space.  
  Unlike static websites, it adapts to users with a <span className="font-semibold text-orange-600 dark:text-yellow-400">daily aptitude agent</span> 
   that delivers personalized questions and a <span className="font-semibold text-orange-600 dark:text-yellow-400">dashboard</span> tracking progress and accuracy.  
  Plus, its <span className="font-semibold text-orange-600 dark:text-yellow-400">Word & Idiom of the Day</span> features help users strengthen verbal skills — 
  making aptitude learning engaging and effective.
</p>

      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl w-full">
        {/* Feature 1 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaVideo className="text-4xl text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Conceptual Learning</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Every section begins with a short video that simplifies core concepts before moving to hands-on practice.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaQuestionCircle className="text-4xl text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Interactive Practice</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Reinforce learning through instant practice questions after each concept video.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaRobot className="text-4xl text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Daily Aptitude Agent</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Receive two daily questions automatically based on your past performance and progress.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaChartBar className="text-4xl text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Personalized Dashboard</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Track solved questions, accuracy, and topic-wise progress with real-time analytics.
          </p>
        </div>

        {/* Feature 5 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaBookReader className="text-4xl text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Language Skills Boost</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Learn something new every day with “Word of the Day” and “Idiom of the Day.”
          </p>
        </div>

        {/* Feature 6 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-orange-400">
          <FaUserClock className="text-4xl text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Continuous Engagement</h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Keep learners active with smart reminders, challenges, and adaptive learning paths.
          </p>
        </div>
      </div>
    </section>
  );
};
