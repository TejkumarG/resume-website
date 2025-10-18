'use client';

import { useState } from 'react';

export default function Projects() {
  const projects = [
    {
      title: "Cyberpod",
      role: "Backend Lead",
      period: "Apr 2024 - Oct 2025",
      technologies: ["FastAPI", "Python", "LLMs (RunPods)", "Neo4j", "MongoDB", "MinIO", "Milvus", "JWT", "DAG"],
      description: "Developed an AI-powered cybersecurity assistant for Law Enforcement Agencies and Enterprises, enabling teams to track, analyze, and secure massive volumes of operational data.",
      highlights: [
        "Built core backend engine using fine-tuned LLMs for high-accuracy security query resolution",
        "Integrated vector search (Milvus) for instant retrieval of sensitive documents",
        "Deployed on RunPods with auto-scaling to ensure reliability across varying workloads",
        "Implemented JWT authentication with role-based access controls for enterprise-grade security"
      ]
    },
    {
      title: "CDAT",
      role: "Lead",
      period: "Mar 2025 - Sep 2025",
      technologies: ["FastAPI", "Dask", "Prefect", "DAG", "MCP", "MinIO", "ClickHouse", "DuckDB", "Neo4j", "OpenAI API", "Polars", "Python"],
      description: "Built an enterprise data intelligence platform to analyze massive unstructured datasets and extract actionable insights.",
      highlights: [
        "Designed distributed data pipelines with Prefect and Dask, processing 1+ terabyte of data daily",
        "Improved performance by 30% over previous systems",
        "Integrated GPT APIs to enable natural language queries on complex datasets",
        "Created Neo4j knowledge graph with over 5 million interconnected entities for pattern detection"
      ]
    },
    {
      title: "RP-Sensor",
      role: "AI Developer",
      period: "Oct 2023 - Apr 2024",
      technologies: ["FastAPI", "Celery", "MongoDB", "Telegram API", "Python"],
      description: "Developed a government compliance monitoring system to detect suspicious activities across communication platforms.",
      highlights: [
        "Built high-performance FastAPI backend to monitor Telegram channels in real time",
        "Implemented automated Celery workers for continuous monitoring",
        "Created intelligent alerting system backed by MongoDB to flag suspicious patterns",
        "Enabled investigation by government agencies through comprehensive logging"
      ]
    },
    {
      title: "Wash For Me",
      role: "Full Stack Developer",
      period: "Jan 2023 - Sep 2023",
      technologies: ["Django", "PostgreSQL", "Python", "Numpy", "Pandas", "AWS (EC2, S3, Lambda, SQS)", "Twilio"],
      description: "Built a complete laundry service platform connecting customers with laundry providers.",
      highlights: [
        "Implemented secure SMS-based two-factor authentication using Twilio",
        "Developed intelligent booking system with real-time pickup and delivery tracking",
        "Integrated AWS S3 with CloudFront CDN for efficient image storage and fast loading",
        "Enabled seamless digital payments through RazorPay gateway integration"
      ]
    },
    {
      title: "Shoutout",
      role: "Full Stack Developer",
      period: "Sep 2022 - Dec 2022",
      technologies: ["Python", "Django", "NoSQL", "JSON:API", "Pandas", "Channels"],
      description: "Developed an employee recognition platform to improve workplace engagement and morale.",
      highlights: [
        "Designed points-based reward system for employee recognition",
        "Implemented real-time chat and notifications with Django Channels and WebSockets",
        "Created intuitive interface for peer recognition and reward redemption"
      ]
    },
    {
      title: "Trader & Arena",
      role: "Backend Developer",
      period: "Apr 2021 - Dec 2022",
      technologies: ["Python", "Django", "Flask", "React", "Numpy", "Pandas", "MySQL", "RabbitMQ", "HTML5"],
      description: "Created an algorithmic trading platform for automated stock market trading across Indian exchanges (NSE/BSE).",
      highlights: [
        "Architected microservices-based system achieving sub-millisecond latency",
        "Implemented trading algorithms with Pandas for real-time market data analysis",
        "Built WebSocket connections for live market data streaming",
        "Developed React dashboards for portfolio monitoring and performance visualization"
      ]
    }
  ];

  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Enterprise-grade solutions from AI platforms to data pipelines
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 overflow-hidden hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedProject(expandedProject === index ? null : index)}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                      {project.role}
                    </p>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400 font-medium mt-2 md:mt-0 text-sm">
                    {project.period}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-medium border border-indigo-100 dark:border-indigo-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {expandedProject === index && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 animate-slide-up">
                    <h4 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                      <div className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-blue-500 rounded-full mr-2"></div>
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="flex items-start">
                          <span className="text-indigo-500 mr-2 mt-1 text-sm">▸</span>
                          <span className="text-gray-600 dark:text-gray-300">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button className="mt-3 text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center text-sm">
                  {expandedProject === index ? (
                    <>Show less <span className="ml-1">▲</span></>
                  ) : (
                    <>Show more <span className="ml-1">▼</span></>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
