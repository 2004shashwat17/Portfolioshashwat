import React from 'react';
import { ExternalLink, Github, Users, Gamepad2, Brain, Rocket, Star, Code2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      icon: Users,
      title: "Rommie",
      description: "A comprehensive roommate-finder web application that connects students and professionals looking for compatible living arrangements.",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT Token", "Bycrypt Library", "Material UI","Microsoft Azure", "Render"],
      color: "from-blue-400 via-cyan-400 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      featured: true,
       codeLink: "https://github.com/2004shashwat17/Rommie",
        liveLink: "https://orange-meadow-027571e0f.2.azurestaticapps.net/"
    },
    {
      icon: Gamepad2,
      title: "Multiplayer Pong Game",
      description: "Real-time multiplayer Pong game with smooth gameplay, live scoring, and interactive user experience using websockets.",
      tech: ["HTML", "CSS", "Node.js", "Express.js","Socket.io", "Canvas.js", "Render", "Netlify"],
      color: "from-green-400 via-emerald-400 to-green-600",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
       codeLink: "https://github.com/2004shashwat17/Multiplayerpong",
      liveLink: "https://multiplayerpong.onrender.com/"
    },
    {
      icon: Brain,
      title: "Brain Domain",
      description: "Smart India Hackathon (SIH)  web-based game named as brain domain designed to be inclusive and educational for both specially-abled children and typically developing children. ",
      tech: ["React.js", "Node.js", "Express.js","Stripe Payment Gateway" , "ChatBase.co(Chatbot)", "Social Login Auth0", "Machine Learning", "Render"],
      color: "from-purple-400 via-violet-400 to-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-50",
      featured: true,
       codeLink: "https://github.com/2004shashwat17/domain",
        liveLink: "https://braindomain.onrender.com/"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-br from-white via-gray-50/30 to-blue-50/30 relative overflow-hidden">
      <div className="absolute top-10 right-10 opacity-10">
        <Code2 size={200} className="text-blue-400" />
      </div>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                <Rocket className="text-white" size={32} />
              </div>
              <div className="absolute -top-2 -right-2">
                <Star className="text-yellow-400 animate-spin-slow" size={20} />
              </div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            🚀 Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto font-medium">
            Showcasing innovative solutions built with modern technologies and creative problem-solving
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <div
                key={index}
                className={`${project.bgColor} p-10 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-110 border-2 ${project.featured ? 'border-blue-200' : 'border-gray-100'} group cursor-pointer relative overflow-hidden backdrop-blur-sm`}
              >
                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <Star className="text-yellow-400 animate-pulse" size={20} />
                  </div>
                )}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-12 translate-x-12"></div>
                <div className={`w-20 h-20 bg-gradient-to-r ${project.color} rounded-full flex items-center justify-center mb-8 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 shadow-xl`}>
                  <IconComponent className="text-white" size={28} />
                </div>
                
                <h3 className="text-2xl font-bold mb-6 text-gray-800">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full text-sm font-semibold border-2 border-gray-100 group-hover:bg-gradient-to-r group-hover:from-blue-50 group-hover:to-purple-50 group-hover:border-blue-200 group-hover:scale-105 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
  <a
    href={project.codeLink}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
  >
    <Github size={16} />
    <span>Code</span>
  </a>

  <a
    href={project.liveLink}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 px-6 py-3 border-2 border-gray-800 text-gray-800 rounded-xl hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-900 hover:text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
  >
    <ExternalLink size={16} />
    <span>Live</span>
  </a>
</div>

              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-10 rounded-3xl border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Rocket className="text-white" size={28} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🔨 More Projects Coming Soon
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mb-8">
              Currently working on several exciting projects that will be showcased here soon. 
              Each project represents a unique challenge and learning opportunity.
            </p>
            <a
  href="https://github.com/2004shashwat17?tab=repositories"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 inline-block"
>
  View All Projects
</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;