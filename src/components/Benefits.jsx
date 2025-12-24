import { FaChartLine, FaStar, FaUserGraduate } from "react-icons/fa";
import { FaGem } from "react-icons/fa";

const Benefits = () => {
  const benefits = [
    {
      id: 1,
      icon: <FaUserGraduate />,
      title: "Student-First Approach",
      description: "Built specifically for students and early-career professionals, focusing on real growth and opportunities.",
    },
    {
      id: 2,
      icon: <FaGem className="text-blue-400" />,
      title: "Transparent Hiring",
      description: "Clear job descriptions, salary insights, and verified company information for confident decisions.",
    },
    {
      id: 3,
      icon: <FaStar className="text-orange-300" />,
      title: "Curated Opportunities",
      description: "Hand-picked internships and roles from companies that genuinely value learning and talent.",
    },
    {
      id: 4,
      icon: <FaChartLine className="text-blue-400" />,
      title: "Career-Focused Growth",
      description: "Access mentorship, skill-building resources, and tools designed to accelerate your career.",
    },
  ];

  return (
    <section className="py-20 bg-dark-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.1),transparent_50%)]"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Why Choose Us?
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            More than a platform — we're your long-term partner in building a successful career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-xl border border-purple-500/20 p-8 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-purple-500/20 transition-all">
                  {benefit.icon}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
