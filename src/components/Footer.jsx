import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Coffee, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/2004shashwat17", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/shashwat-saxena-2021a6252/", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/shashwat_saxena", label: "Twitter" }
  ];

  const contactInfo = [
    { icon: Mail, text: "shashwats500@gmail.com", href: "mailto:shashwats500@gmail.com" },
    { icon: Phone, text: "+91 828 722 2415", href: "tel:+918287222415" },
    { icon: MapPin, text: "Bennett University, Greater Noida" }
  ];

  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 px-6">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-12">
          {/* Personal Info */}
          <div>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Shashwat Saxena
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Full-stack developer passionate about creating innovative solutions. 
              Always excited to take on new challenges and explore cutting-edge technologies.
            </p>
            <div className="flex items-center gap-2 text-amber-400">
              <Coffee size={20} />
              <span>Fueled by coffee and creativity</span>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Get In Touch</h4>
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                      <IconComponent className="text-blue-400" size={18} />
                    </div>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-gray-300 hover:text-white transition-colors duration-200"
                      >
                        {info.text}
                      </a>
                    ) : (
                      <span className="text-gray-300">{info.text}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Social Links & CTA */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Connect With Me</h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1"
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl">
              <h5 className="font-semibold mb-2">Ready to collaborate?</h5>
              <p className="text-blue-100 text-sm mb-4">
                Let's build something amazing together!
              </p>
              <a
  href="https://github.com/2004shashwat17?tab=repositories"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 inline-block"
>
  Start a Collaboration
</a>

            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Shashwat Saxena. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="text-red-500" size={16} />
              <span>and lots of</span>
              <Coffee className="text-amber-500" size={16} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;