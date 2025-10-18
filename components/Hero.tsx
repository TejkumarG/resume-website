'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Profile Photo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Tej Kumar G"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="mb-6 animate-slide-up">
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
                Backend Developer & AI Engineer
              </p>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="gradient-text">Tej Kumar G</span>
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">5+ years</span> building scalable backend systems, AI platforms, and data pipelines
            </p>

            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              From <span className="font-medium">trainee to team lead</span>, managing cross-functional teams and architecting enterprise solutions that process <span className="font-semibold text-indigo-600 dark:text-indigo-400">terabytes of data daily</span>
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <a
                href="mailto:tej.gangineni@gmail.com"
                className="group px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Get in Touch</span>
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="https://linkedin.com/in/tej-kumar-71a397147"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-indigo-600 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg font-medium transition-all duration-300"
              >
                LinkedIn
              </a>
              <a
                href="tel:+918886568119"
                className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-indigo-600 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg font-medium transition-all duration-300"
              >
                Call Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
