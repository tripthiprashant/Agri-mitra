import { Link } from 'react-router-dom';
import { Leaf, Bug, Cloud, BookOpen, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const features = [
    {
      icon: <Leaf className="h-12 w-12 text-primary-600" />,
      title: 'Crop Advisory',
      description: 'Get personalized crop recommendations based on soil type, location, and season.',
      link: '/crop-advisory',
      color: 'bg-primary-50'
    },
    {
      icon: <Bug className="h-12 w-12 text-red-600" />,
      title: 'Disease Detection',
      description: 'Upload crop leaf images to detect diseases and receive treatment recommendations.',
      link: '/disease-detection',
      color: 'bg-red-50'
    },
    {
      icon: <Cloud className="h-12 w-12 text-blue-600" />,
      title: 'Weather Information',
      description: 'Access real-time weather data and farming advice based on current conditions.',
      link: '/weather',
      color: 'bg-blue-50'
    },
    {
      icon: <BookOpen className="h-12 w-12 text-earth-600" />,
      title: 'Farming Recommendations',
      description: 'Receive expert guidance on fertilizers, irrigation, and crop management.',
      link: '/recommendations',
      color: 'bg-earth-100'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to AgriMitra
        </h1>
        <p className="text-xl md:text-2xl text-primary-100 mb-6">
          Your Smart Agricultural Companion
        </p>
        <p className="text-lg text-primary-50 max-w-3xl">
          Empowering farmers with AI-driven insights for better crop management, 
          disease detection, and smart farming decisions.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="card group hover:scale-105 transition-transform duration-200"
            >
              <div className={`${feature.color} rounded-lg p-4 inline-block mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <div className="flex items-center text-primary-600 font-medium group-hover:translate-x-2 transition-transform duration-200">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose AgriMitra?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">AI-Powered</div>
            <p className="text-gray-600">Advanced disease detection and crop recommendations</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">Real-Time</div>
            <p className="text-gray-600">Live weather updates and farming advice</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">Expert</div>
            <p className="text-gray-600">Research-backed agricultural guidance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
