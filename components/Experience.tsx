export default function Experience() {
  const careerTimeline = [
    {
      role: "Team Lead & Generative AI Engineer",
      period: "2023 - Present",
      description: "Leading AI initiatives and managing cross-functional teams of 10+ developers. Architecting LLM-powered platforms, implementing multi-agent systems, and driving adoption of cutting-edge AI technologies.",
      highlights: ["Team management (10+ people)", "GenAI platform architecture", "Multi-agent systems"]
    },
    {
      role: "Team Lead",
      period: "2022 - 2023",
      description: "Promoted to Team Lead, managing development teams and overseeing project delivery. Led technical decisions and mentored junior developers while maintaining hands-on development.",
      highlights: ["Team leadership", "Project management", "Technical mentorship"]
    },
    {
      role: "Python Developer",
      period: "2021 - 2022",
      description: "Transitioned to backend development with Python. Built scalable microservices using Django, FastAPI, and Flask. Developed data pipelines and RESTful APIs for enterprise applications.",
      highlights: ["Microservices architecture", "Data pipelines", "API development"]
    },
    {
      role: "Android Developer",
      period: "Nov 2020 - May 2021 (6 months)",
      description: "Developed mobile applications using Java and Kotlin. Built user interfaces, integrated APIs, and implemented core app functionality for client projects.",
      highlights: ["Mobile app development", "Java & Kotlin", "API integration"]
    },
    {
      role: "Software Trainee",
      period: "Nov 2020 - Jan 2021 (3 months)",
      description: "Started career as a trainee, learning software development fundamentals, coding best practices, and enterprise development workflows.",
      highlights: ["Foundation training", "Code quality", "Team collaboration"]
    }
  ];

  return (
    <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Career Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Professional Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Progressive growth from trainee to team lead and AI engineer
          </p>
        </div>

        <div className="mb-12 text-center p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Soft Suave Technologies
          </h3>
          <p className="text-indigo-600 dark:text-indigo-400 font-medium">
            Chennai, Tamil Nadu, India
          </p>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            November 2020 - Present
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-blue-500"></div>

          <div className="space-y-8">
            {careerTimeline.map((role, index) => (
              <div
                key={index}
                className="relative pl-20 animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 border-4 border-gray-50 dark:border-gray-800"></div>

                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      {role.role}
                    </h3>
                    <span className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-1 md:mt-0">
                      {role.period}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {role.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {role.highlights.map((highlight, hIndex) => (
                      <span
                        key={hIndex}
                        className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium border border-indigo-100 dark:border-indigo-800"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
              Academic Background
            </p>
            <h3 className="text-3xl font-bold gradient-text">
              Education
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-700 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white">
                Bachelor of Engineering (B.E.)
              </h4>
              <span className="text-indigo-600 dark:text-indigo-400 font-medium mt-2 md:mt-0">
                2016 - 2020
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Prathyusha Engineering College, Anna University
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
