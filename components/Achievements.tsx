export default function Achievements() {
  const achievements = [
    {
      title: "Led Critical Transition",
      description: "Successfully led team transition from Android to Python microservices architecture, working directly with CEO to hand over a full-fledged microservices application",
      number: "01"
    },
    {
      title: "Government AI Platform",
      description: "Pioneered cybersecurity AI platform deployed for state police, processing massive volumes of sensitive operational data",
      number: "02"
    },
    {
      title: "Excellence Recognition",
      description: "Received 3 consecutive annual awards for outstanding performance and contributions (2023, 2024, 2025)",
      number: "03"
    }
  ];

  return (
    <section className="py-24 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Highlights
          </p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Key Achievements
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Significant milestones that showcase impact and leadership
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-xl animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-6 right-6 text-6xl font-bold text-gray-100 dark:text-gray-700/30 group-hover:text-indigo-100 dark:group-hover:text-indigo-900/30 transition-colors">
                {achievement.number}
              </div>

              <div className="relative z-10">
                <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 mb-6 rounded-full"></div>

                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                  {achievement.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
