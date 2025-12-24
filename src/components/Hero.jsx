import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center
                 bg-gradient-to-br from-black via-purple-950 to-black"
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-block absolute right-130 top-17 px-4 py-2 bg-purple-500/20 backdrop-blur-sm
                            text-purple-300 rounded-full text-sm font-medium
                            border border-purple-500/30 shadow-lg">
              Launch Your Career
            </div>

            <h1 className="text-2xl sm:text-5xl pt-5 md:text-5xl xl:text-6xl
                           font-bold text-white tracking-tight leading-tight">
              Find the Right Internship.
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400
                               bg-clip-text text-transparent">
                Build Your Future.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed">
              Connect with verified internships, build your profile, and kickstart
              your professional journey with opportunities tailored just for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#features"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500
                           text-white font-semibold rounded-lg
                           hover:from-purple-700 hover:to-purple-600
                           transition-all shadow-xl shadow-purple-500/40
                           hover:scale-105 text-center"
              >
                Explore Opportunities
              </a>

              <a
                href="#how-it-works"
                className="px-8 py-4 bg-white/10 backdrop-blur-md
                           text-white font-semibold rounded-lg border border-white/30
                           hover:border-purple-400 hover:bg-white/20
                           transition-all hover:scale-105 text-center"
              >
                How It Works
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-8">
              <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm
                              px-4 py-2.5 rounded-full border border-purple-500/20">
                <span className="text-purple-400 font-bold">✔</span>
                <span className="text-gray-200 font-medium">10,000+ Students</span>
              </div>

              <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm
                              px-4 py-2.5 rounded-full border border-purple-500/20">
                <span className="text-purple-400 font-bold">✔</span>
                <span className="text-gray-200 font-medium">500+ Companies</span>
              </div>
            </div>
          </div>


          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden
                            border border-purple-500/30 shadow-2xl
                            shadow-purple-500/30 bg-black/40 backdrop-blur-md">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                alt="Students working on career growth"
                className="w-auto h-[400px] object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-purple-400/30 rounded-2xl" />
            </div>
          </div>

        </div>
      </div>

      <a
        href="#features"
        className="absolute bottom-8 left-1/2 -translate-x-1/2
                   animate-bounce text-white/60 hover:text-purple-400 transition-colors"
        aria-label="Scroll to features"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  );
};

export default Hero;
