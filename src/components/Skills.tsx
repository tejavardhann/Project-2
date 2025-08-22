import React from 'react';
import { Cloud, Code, Settings, Database, Eye, Shield } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Cloud Platforms',
      icon: Cloud,
      skills: ['AWS', 'Azure']
    },
    {
      title: 'IaC & Automation',
      icon: Code,
      skills: ['Terraform', 'CloudFormation', 'Ansible', 'Python', 'Bash']
    },
    {
      title: 'CI/CD',
      icon: Settings,
      skills: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'SonarQube', 'Argo CD']
    },
    {
      title: 'Containers & K8s',
      icon: Settings,
      skills: ['Docker', 'EKS', 'AKS']
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['RDS', 'MySQL', 'PostgreSQL', 'Elasticsearch', 'Redis']
    },
    {
      title: 'Observability',
      icon: Eye,
      skills: ['Datadog', 'ELK', 'Prometheus', 'Grafana', 'CloudWatch']
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Expertise
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;