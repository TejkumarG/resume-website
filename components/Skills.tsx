'use client';

export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Python", "Java", "JavaScript"]
    },
    {
      category: "Backend Frameworks",
      skills: ["FastAPI", "Flask", "Django", "MCP", "LangChain", "DSpy"]
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "DuckDB", "ClickHouse"]
    },
    {
      category: "Vector Stores & Graph DB",
      skills: ["Milvus", "OpenSearch", "Elasticsearch", "Neo4j"]
    },
    {
      category: "Cloud & Infrastructure",
      skills: ["AWS (EC2, S3, Lambda, Gateway)", "Azure", "Docker", "Jenkins", "MinIO"]
    },
    {
      category: "LLM & AI Tools",
      skills: ["Large Language Models", "Ollama", "vLLM", "RunPods", "LangSmith", "Langfuse", "RAG", "OpenAI", "Multi-agent Systems", "Knowledge Graphs", "MCP"]
    },
    {
      category: "APIs & Communication",
      skills: ["WebSockets", "gRPC", "GraphQL", "REST API", "Socket.IO"]
    },
    {
      category: "Data Engineering",
      skills: ["Prefect", "Dask", "Apache Airflow", "Pandas", "Numpy", "Polars"]
    },
    {
      category: "Message Brokers & Caching",
      skills: ["Redis", "RabbitMQ", "Celery"]
    },
    {
      category: "Development Practices",
      skills: ["Git", "pytest", "TDD", "SOLID", "Microservices", "CI/CD", "DevOps", "System Architecture"]
    }
  ];

  return (
    <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive technology stack for building enterprise solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center mb-5">
                <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-blue-500 rounded-full mr-3"></div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  {category.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-2 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium border border-indigo-100 dark:border-indigo-800 hover:border-indigo-500 dark:hover:border-indigo-400 hover:scale-105 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
