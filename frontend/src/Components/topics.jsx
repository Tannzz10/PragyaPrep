import { Brain, MessageSquareText, BarChart3, Layers } from "lucide-react";

export const Topics = () => {
  const topics = [
    {
      title: "Quantitative Aptitude",
      description:
        "Sharpen your problem-solving with arithmetic, algebra, geometry, and data interpretation challenges.",
      icon: <BarChart3 className="w-10 h-10 text-orange-500" />,
      gradient: "from-orange-100 via-yellow-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800",
    },
    {
      title: "Verbal Ability",
      description:
        "Enhance comprehension, grammar, and vocabulary through interactive exercises and language practice.",
      icon: <MessageSquareText className="w-10 h-10 text-yellow-500" />,
      gradient: "from-yellow-100 via-orange-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800",
    },
    {
      title: "Logical Reasoning",
      description:
        "Build analytical thinking with puzzles, sequences, and logic-based questions to boost reasoning power.",
      icon: <Brain className="w-10 h-10 text-orange-400" />,
      gradient: "from-orange-100 via-yellow-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800",
    },
    {
      title: "Non-Verbal Reasoning",
      description:
        "Train your visual thinking with pattern recognition, mirror images, and figure-based problem sets.",
      icon: <Layers className="w-10 h-10 text-yellow-400" />,
      gradient: "from-yellow-100 via-orange-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800",
    },
  ];

  return (
    <section
      id="topics"
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-6 py-16 flex flex-col items-center transition-all duration-500"
    >
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-orange-500 to-yellow-400 text-transparent bg-clip-text mb-10 text-center">
        Explore Aptitude Topics
      </h1>

      <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg text-center max-w-3xl mb-12">
        Choose from a variety of aptitude topics — each designed with conceptual videos, interactive practice,
        and personalized tracking to make your preparation smart and effective.
      </p>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full max-w-6xl">
        {topics.map((topic, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300 bg-gradient-to-br ${topic.gradient}`}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-white dark:bg-gray-700 p-4 rounded-full shadow-md">{topic.icon}</div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{topic.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">{topic.description}</p>
              <button className="mt-4 px-5 py-2 bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-semibold rounded-full shadow-md hover:scale-105 transition-transform">
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
