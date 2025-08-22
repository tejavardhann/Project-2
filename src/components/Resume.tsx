import React from 'react';
import { Download, ExternalLink, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data/constants';

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Resume & Links
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Get My Complete Resume
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Download my full resume with detailed experience, projects, and technical skills.
            </p>
            
            <a
              href={PERSONAL_INFO.resume}
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-lg"
              download
            >
              <Download className="w-6 h-6 mr-3" />
              Download Resume (PDF)
            </a>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Professional Links
            </h4>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg transition-all duration-300"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn Profile
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-all duration-300"
              >
                <Github className="w-5 h-5 mr-2" />
                GitHub Profile
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;