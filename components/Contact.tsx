export default function Contact() {
  const contactMethods = [
    {
      type: "Email",
      value: "tej.gangineni@gmail.com",
      href: "mailto:tej.gangineni@gmail.com",
      label: "Send Email"
    },
    {
      type: "LinkedIn",
      value: "tej-kumar-71a397147",
      href: "https://linkedin.com/in/tej-kumar-71a397147",
      label: "Connect on LinkedIn"
    },
    {
      type: "Phone",
      value: "+91 8886568119",
      href: "tel:+918886568119",
      label: "Call Me"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Open to exciting opportunities in AI, backend development, and technical leadership roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((contact, index) => (
            <a
              key={index}
              href={contact.href}
              target={contact.type === "LinkedIn" ? "_blank" : undefined}
              rel={contact.type === "LinkedIn" ? "noopener noreferrer" : undefined}
              className="group relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500 rounded-xl transition-all duration-300 hover:bg-white/10 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-t-xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

              <div className="text-center">
                <h3 className="font-bold text-white mb-2 text-lg">
                  {contact.type}
                </h3>
                <p className="text-gray-300 text-sm mb-4 break-all">
                  {contact.value}
                </p>
                <span className="inline-block text-indigo-400 text-sm font-medium group-hover:text-indigo-300 transition-colors">
                  {contact.label} →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center pt-12 border-t border-white/10">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Tej Kumar G. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
}
