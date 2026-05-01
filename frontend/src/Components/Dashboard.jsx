import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export const Dashboard = () => {
  const progressData = [
    { day: "Mon", score: 40 },
    { day: "Tue", score: 60 },
    { day: "Wed", score: 55 },
    { day: "Thu", score: 70 },
    { day: "Fri", score: 80 },
    { day: "Sat", score: 75 },
  ];

  const topicData = [
    { topic: "Quant", questions: 40 },
    { topic: "Logical", questions: 25 },
    { topic: "Verbal", questions: 35 },
  ];

  const accuracyData = [
    { name: "Correct", value: 70 },
    { name: "Wrong", value: 30 },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">

        {/* 🔷 Header */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
          SilentVoice Dashboard
        </h1>
        <p className="text-gray-600 mb-8">
          Your personalized AI-powered learning analytics
        </p>

        {/* 🔶 Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { title: "Questions Solved", value: "120", color: "text-blue-600" },
            { title: "Accuracy", value: "70%", color: "text-green-600" },
            { title: "Time Spent", value: "5h", color: "text-purple-600" },
            { title: "Streak", value: "7 Days", color: "text-orange-500" },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-sm text-gray-500">{card.title}</h3>
              <p className={`text-2xl font-bold ${card.color}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* 🔷 Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* 📈 Progress Line Chart */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
               Weekly Progress
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#f97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 📊 Topic-wise Practice */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Topic-wise Practice
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topicData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="topic" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="questions" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 🥧 Accuracy Pie Chart */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              🎯 Accuracy Distribution
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={accuracyData}
                  dataKey="value"
                  outerRadius={90}
                  label
                >
                  {accuracyData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 🤖 AI Insight Box */}
          <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white p-6 rounded-xl shadow-lg flex flex-col justify-center">
            <h2 className="text-lg font-semibold mb-2">
              🤖 AI Insight
            </h2>
            <p className="text-sm">
              You are performing well in Quantitative Aptitude but need improvement
              in Logical Reasoning. Practice 10 questions daily to boost accuracy.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};