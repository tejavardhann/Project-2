import React, { useEffect, useState } from 'react';
import { Download, MessageCircle, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, TECH_BADGES } from '../data/constants';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const fullText = `hello, I'm ${PERSONAL_INFO.name}`;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [fullText]);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 dark:from-black dark:via-blue-950 dark:to-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <p className="text-lg sm:text-xl text-blue-400 mb-4 font-mono">
            {displayText}
            {isTyping && <span className="animate-pulse">|</span>}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            DevOps Engineer —{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              shipping reliable, automated cloud platforms
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            3+ years | AWS & Azure | Terraform | Kubernetes | CI/CD | Observability
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href={PERSONAL_INFO.resume}
            className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            download
          >
            <Download className="w-5 h-5 mr-2" />
            Download Resume
          </a>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Contact Me
          </button>
        </div>

        <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
          {TECH_BADGES.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-gray-800/50 border border-gray-700 text-gray-300 rounded-full text-sm font-medium hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;