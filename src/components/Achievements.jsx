import React from 'react';
import { Trophy, Award, Medal, Target, Star, Crown } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "1st Prize – Ideathon 2.0",
      subtitle: "Bennett University",
      date: "April 18, 2024",
      color: "from-yellow-400 via-orange-400 to-red-500",
      bgColor: "https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/Ideathon%202.0%20Symbiosis.png",
      special: true
    },
    {
      icon: Medal,
      title: "4th Rank – SIH 2024",
      subtitle: "Out of 450+ teams",
      date: "2024",
      color: "from-blue-400 via-purple-400 to-indigo-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-purple-50",
      special: true,
      link: "https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/smart%20india%20hackathon.pdf"
    },
    {
      icon: Award,
      title: "Maharaja Agresan Hackathon",
      subtitle: "Cleared 2 rounds",
      date: "2024",
      color: "from-green-400 via-teal-400 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-50 to-teal-50",
      link:"https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/Mait_Shashwat.PDF"
    },
    {
      icon: Target,
      title: "GeeksforGeeks Hackathon",
      subtitle: "Participated",
      date: "2024",
      color: "from-purple-400 via-pink-400 to-rose-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      link: "https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/geeksforgeeks.jpg"
    },
    {
      icon: Target,
      title: "TechArena Project Showcase",
      subtitle: "Participated",
      date: "2024",
      color: "from-purple-400 via-pink-400 to-rose-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      link: "https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/techarena.pdf"
    },
    {
      icon: Award,
      title: "Teachnook Internship",
      subtitle: "As a Junior Full Stack Developer",
      date: "2023",
      color: "from-green-400 via-teal-400 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-50 to-teal-50",
      link:"https://github.com/2004shashwat17/achievements-Certificates/blob/main/Achievements/Internship%20Certificate.pdf"
    },
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      <div className="absolute top-10 right-10 opacity-10">
        <Crown size={200} className="text-yellow-400" />
      </div>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                <Crown className="text-white" size={32} />
              </div>
              <div className="absolute -top-2 -right-2">
                <Star className="text-yellow-400 animate-spin-slow" size={20} />
              </div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
            🏆 Achievements & Experience's
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto font-medium">
            Recognition and success in various hackathons and competitive programming events
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <a
  key={index}
  href={achievement.link}
  target="_blank"
  rel="noopener noreferrer"
  className={`${achievement.bgColor} p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-110 border-2 ${achievement.special ? 'border-yellow-200' : 'border-gray-100'} group cursor-pointer relative overflow-hidden block`}
>
  {achievement.special && (
    <div className="absolute top-2 right-2">
      <Star className="text-yellow-400 animate-pulse" size={16} />
    </div>
  )}
  <div className={`w-20 h-20 bg-gradient-to-r ${achievement.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 group-hover:scale-125 transition-transform duration-300 shadow-xl`}>
    <IconComponent className="text-white" size={28} />
  </div>
  <h3 className="text-xl font-bold text-center mb-3 text-gray-800">
    {achievement.title}
  </h3>
  <p className="text-gray-600 text-center mb-3 font-semibold text-lg">
    {achievement.subtitle}
  </p>
  <p className="text-sm text-gray-500 text-center font-medium">
    {achievement.date}
  </p>
</a>

            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 p-10 rounded-3xl border-2 border-yellow-200 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Trophy className="text-yellow-500" size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
              🎯 Multiple Hackathons & Ideathons Winner
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed">
              Consistently participating and winning in various technical competitions, 
              demonstrating problem-solving skills and innovative thinking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;