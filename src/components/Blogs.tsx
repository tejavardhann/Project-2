import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

const Blogs: React.FC = () => {
  const mediumUrl = 'https://medium.com/@reddytejvardhan';

  const samplePosts = [
    {
      title: 'Implementing Zero-Downtime Deployments with Kubernetes',
      excerpt: 'Learn how to achieve zero-downtime deployments using rolling updates and blue-green strategies in Kubernetes.',
      readTime: '8 min read'
    },
    {
      title: 'Infrastructure as Code Best Practices with Terraform',
      excerpt: 'Discover essential patterns and practices for managing cloud infrastructure using Terraform modules.',
      readTime: '6 min read'
    },
    {
      title: 'Monitoring and Observability in DevOps',
      excerpt: 'A comprehensive guide to implementing effective monitoring solutions using modern observability tools.',
      readTime: '10 min read'
    }
  ];

  return (
    <section id="blogs" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Insights
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {samplePosts.map((post, index) => (
            <article
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{post.readTime}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center">
          <a
            href={mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            View All on Medium
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blogs;