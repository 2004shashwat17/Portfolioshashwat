import React from 'react';
import { Code, Server, Database, Settings, TestTube, Palette, Zap, Layers } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend",
      color: "from-blue-400 via-cyan-400 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "React.js", "Next.js"]
    },
    {
      icon: Server,
      title: "Backend",
      color: "from-green-400 via-emerald-400 to-green-600",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      skills: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "Sockets", "PHP", ".NET Framework"]
    },
    {
      icon: Database,
      title: "Database",
      color: "from-purple-400 via-violet-400 to-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-50",
      skills: ["SQL", "MongoDB", "Firebase"]
    },
    {
      icon: Settings,
      title: "DevOps & Tools",
      color: "from-orange-400 via-red-400 to-orange-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
      skills: ["Git", "Netlify", "Render", "Docker", "Azure", "CI/CD Pipelines", "Postman"]
    },
    {
      icon: TestTube,
      title: "Languages & Testing",
      color: "from-teal-400 via-cyan-400 to-teal-600",
      bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50",
      skills: ["Java", "Python", "TypeScript", "JavaScript", "C++", "C#", "Jest"]
    },
    {
      icon: Palette,
      title: "UI/UX",
      color: "from-pink-400 via-rose-400 to-pink-600",
      bgColor: "bg-gradient-to-br from-pink-50 to-rose-50",
      skills: ["Figma", "Responsive Design", "User Experience", "Prototyping"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50/50"></div>
      <div className="absolute top-20 left-10 opacity-10">
        <Layers size={150} className="text-blue-400" />
      </div>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                <Zap className="text-white" size={32} />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></div>
            </div>
          </div>
          {/* <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            💻 Tech Stack
          </h2>
          <p className="text-xl purple-600 max-w-4xl mx-auto font-medium">
            Comprehensive skill set covering full-stack development, DevOps, and modern web technologies
          </p> */}
         <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 text-gray-900">
  TECH STACK
</h1>

<p className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mx-auto">
  Comprehensive skill set covering full-stack development, DevOps, and modern web technologies
</p>


        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className={`${category.bgColor} p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-110 border-2 border-white/50 group cursor-pointer relative overflow-hidden backdrop-blur-sm`}
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
                <div className={`w-20 h-20 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 group-hover:scale-125 transition-transform duration-300 shadow-xl`}>
                  <IconComponent className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full text-sm font-semibold border-2 border-gray-100 hover:shadow-xl hover:scale-110 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-blue-200 transition-all duration-300 cursor-pointer"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-10 rounded-3xl border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Zap className="text-blue-500" size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🚀 Always Learning
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed">
              Constantly exploring new technologies and frameworks to stay current with industry trends 
              and deliver cutting-edge solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;