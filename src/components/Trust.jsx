const Trust = () => {
  const colleges = [
    'IIT Delhi', 'NIT Trichy', 'BITS Pilani', 'VIT Vellore', 'SRM University', 'IIIT Hyderabad'
  ];

  return (
    <section className="py-16 bg-dark-800 border-y border-dark-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <p className="text-lg text-gray-300">
            Trusted by students from <span className="font-semibold text-purple-400">500+ colleges</span> across India
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {colleges.map((college) => (
              <div
                key={college}
                className="flex items-center justify-center p-4 bg-gradient-to-br from-dark-700 to-dark-800 rounded-lg border border-purple-500/20 hover:border-purple-500/60 transition-all hover:shadow-lg hover:shadow-purple-500/20"
              >
                <p className="text-sm font-medium text-gray-300 text-center">{college}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-12 pt-4 flex-wrap text-center">
            <div>
              <div className="text-2xl font-bold text-white">50K+</div>
              <div className="text-sm text-gray-400">Applications</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">2K+</div>
              <div className="text-sm text-gray-400">Internships</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-sm text-gray-400">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
