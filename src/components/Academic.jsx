import React from 'react';
import { BookOpen, Award, Users, Coffee } from 'lucide-react';

const Academic = () => {
  const subjects = [
    "Data Structures & Algorithms (C++)",
    "Operating Systems",
    "Database Management Systems",
    "Computer Networks",
    "Object-Oriented Programming",
    "Aptitude & Problem-Solving"
  ];

  const interests = [
    {
      icon: Coffee,
      title: "Coffee Enthusiast",
      description: "Certified Coffee Lover ☕ - Always exploring new brewing methods and coffee cultures"
    },
    {
      icon: Users,
      title: "Theatre Artist",
      description: "Passionate Actor bringing creativity and storytelling to both stage and software"
    },
    {
      icon: Award,
      title: "Tech Volunteer",
      description: "Active Tech Fest Volunteer & Mediator, contributing to community events"
    }
  ];

  return (
    <section id="academic" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            📚 Academic & Personal
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strong foundation in computer science fundamentals with diverse interests beyond technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Academic Background */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <BookOpen className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Academic Background</h3>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Currently pursuing B.Tech in Computer Science Engineering at Bennett University, 
              with a strong foundation in core CS subjects and practical problem-solving skills.
            </p>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800 mb-3">Core Subjects Studied:</h4>
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">{subject}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Interests */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">☕ Beyond Tech</h3>
            
            {interests.map((interest, index) => {
              const IconComponent = interest.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${
                      index === 0 ? 'from-amber-400 to-amber-600' :
                      index === 1 ? 'from-purple-400 to-purple-600' :
                      'from-green-400 to-green-600'
                    } rounded-full flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">
                        {interest.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                🌟 Always Up for a Challenge!
              </h4>
              <p className="text-gray-600 leading-relaxed">
                I love exploring new technologies, pushing boundaries, and taking on exciting challenges 
                that help me grow both personally and professionally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academic;