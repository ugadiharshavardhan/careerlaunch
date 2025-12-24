const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineering Intern',
      company: 'Tech Corp',
      feedback: 'CareerLaunch helped me land my dream internship at a top tech company. The platform is intuitive and the opportunities are genuinely verified!',
    },
    {
      name: 'Rahul Verma',
      role: 'Marketing Intern',
      company: 'Creative Studios',
      feedback: 'I found the perfect remote internship that fit my schedule as a student. The skill-based matching really works!',
    },
    {
      name: 'Ananya Patel',
      role: 'Data Science Intern',
      company: 'Analytics Pro',
      feedback: 'The mentorship feature is incredible. I got personalized guidance that helped me improve my resume and interview skills significantly.',
    },
    {
      name: 'Arjun Singh',
      role: 'Design Intern',
      company: 'Design Hub',
      feedback: 'As a design student, finding relevant opportunities was always challenging. This platform made it so much easier to connect with companies looking for creative talent.',
    },
    {
      name: 'Meera Krishnan',
      role: 'Finance Intern',
      company: 'FinTech Solutions',
      feedback: 'The transparency in job descriptions and company reviews helped me make an informed decision. Now I\'m working at an amazing fintech startup!',
    },
    {
      name: 'Vikram Malhotra',
      role: 'Content Writing Intern',
      company: 'Media House',
      feedback: 'Found multiple opportunities that matched my interests perfectly. The application tracking feature kept me organized throughout the process.',
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-dark-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Success Stories
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Hear from students who launched their careers with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-dark-700 to-dark-800 rounded-xl border border-purple-500/20 p-6 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 transition-all"
            >
              <div className="flex items-start gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-purple-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                "{testimonial.feedback}"
              </p>

              <div className="border-t border-purple-500/20 pt-4">
                <h4 className="font-semibold text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-400">
                  {testimonial.role}
                </p>
                <p className="text-xs text-purple-400 font-medium">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
