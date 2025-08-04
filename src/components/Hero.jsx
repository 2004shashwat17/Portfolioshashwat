import React from 'react';
import { MapPin, GraduationCap, Coffee, Sparkles, Code2, Rocket } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
      </div>
      
      <div className="container mx-auto text-center">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full p-1 animate-spin-slow">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Code2 className="text-white" size={40} />
                  </div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="text-yellow-400 animate-pulse" size={24} />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="wave inline-block animate-bounce text-6xl">👋</span>
            <span className="ml-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              Hey, I'm Shashwat
            </span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-lg md:text-xl text-gray-600">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-blue-100">
              <GraduationCap className="text-blue-600" size={20} />
              <span>B.Tech CSE Student</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-green-100">
              <MapPin className="text-green-600" size={20} />
              <span>Bennett University</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-amber-100">
              <Coffee className="text-amber-600" size={20} />
              <span>Coffee Lover</span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed font-medium">
            I Build, Deploy, Maintain, Test & Optimize 
            <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Full-Stack Web & App applications </span>
            using modern technologies
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
  href="https://drive.google.com/file/d/1Mueu2XEmK75KCp7LIVsiV_NNAD2LuXZU/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
>
  <span className="relative flex items-center gap-2">
    <Sparkles size={20} />
    My Resume
  </span>
</a>

            <button 
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="group px-10 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-110 transform transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-2">
                <Rocket size={20} />
              View My Work
              </span>
    
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="group px-10 py-4 border-2 border-blue-600 text-blue-600 rounded-full font-semibold text-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white hover:shadow-2xl hover:scale-110 transform transition-all duration-300 relative overflow-hidden"
            >
             <a
  href="https://codolio.com/profile/lpol5UMt"
  target="_blank"
  rel="noopener noreferrer"
  className="relative flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-900 rounded-lg transition-colors duration-200"
>
  <Sparkles size={20} />
  My Coding Profile
</a>


            </button>
          </div>
        </div>

        {/* Enhanced Floating Elements */}
        <div className="absolute top-32 left-16 animate-float hidden lg:block">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30 blur-sm"></div>
        </div>
        <div className="absolute top-48 right-24 animate-float-delayed hidden lg:block">
          <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-30 blur-sm"></div>
        </div>
        <div className="absolute top-72 left-1/4 animate-float hidden lg:block">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-30 blur-sm"></div>
        </div>
        <div className="absolute bottom-32 right-1/3 animate-float-delayed hidden lg:block">
          <div className="w-14 h-14 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-30 blur-sm"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;