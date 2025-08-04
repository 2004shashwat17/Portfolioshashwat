import React from 'react';
import { User, Heart, Theater, Code, Sparkles, Coffee } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50"></div>
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="text-white" size={28} />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto font-medium">
            A passionate developer and creative soul from Delhi, currently pursuing B.Tech CSE at Bennett University
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Background */}
            <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-blue-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                  <User className="text-blue-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Background</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                Ex-VJPS, Delhi student now at Bennett University, passionate about building innovative solutions 
                and constantly learning new technologies to solve real-world problems.
              </p>
            </div>

            {/* What I Do */}
            <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-purple-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                  <Code className="text-purple-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">What I Do</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                I specialize in full-stack development, creating end-to-end solutions from beautiful user interfaces 
                to robust backend systems, with a focus on performance and user experience.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Creative Side */}
            <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-green-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                  <Theater className="text-green-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Creative Side</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                Beyond coding, I'm a passionate Theatre Artist and Actor, bringing creativity and storytelling 
                skills to both stage and software development.
              </p>
            </div>

            {/* Passions */}
            <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-amber-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                  <Heart className="text-amber-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Passions</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                I love exploring new technologies, mentoring juniors, and sharing knowledge through talks and workshops. 
                I'm also into design, animations, and grabbing a great cup of coffee ☕.
              </p>
            </div>
          </div>
        </div>

        {/* Coffee Footer */}
        <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-8 rounded-3xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 mt-12">
          <div className="flex items-center gap-3 mb-4">
            <Coffee className="text-amber-500" size={24} />
            <h4 className="text-xl font-bold text-gray-800">
              Fueled by Code, Coffee, and Creativity ☕
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
