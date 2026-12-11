import { Target, Zap, Users, Award } from 'lucide-react';

const About = () => {
  const objectives = [
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: 'Smart Crop Advisory',
      description: 'Provide farmers with intelligent crop recommendations based on soil type, location, and season.'
    },
    {
      icon: <Zap className="h-8 w-8 text-primary-600" />,
      title: 'Disease Detection',
      description: 'Enable early detection of crop diseases through AI-powered image analysis for timely intervention.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: 'Expert Guidance',
      description: 'Deliver research-backed farming recommendations for fertilizers, irrigation, and crop management.'
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: 'Sustainable Farming',
      description: 'Promote sustainable agricultural practices through data-driven insights and expert knowledge.'
    }
  ];

  const features = [
    'Real-time crop health monitoring',
    'Personalized farming recommendations',
    'Disease identification and treatment guidance',
    'Weather-based farming advice',
    'Soil-specific cultivation tips',
    'Integrated pest management strategies'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About AgriMitra</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering farmers with technology-driven agricultural solutions for better crop management and increased productivity.
        </p>
      </div>

      {/* Mission Statement */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white mb-12">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-lg text-primary-50 leading-relaxed">
          AgriMitra aims to bridge the gap between traditional farming practices and modern technology. 
          We provide farmers with accessible, accurate, and actionable agricultural insights to help them 
          make informed decisions, increase crop yields, and adopt sustainable farming practices.
        </p>
      </div>

      {/* Objectives */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Project Objectives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {objectives.map((objective, index) => (
            <div key={index} className="card hover:shadow-xl transition-shadow">
              <div className="bg-primary-50 rounded-lg p-3 inline-block mb-4">
                {objective.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{objective.title}</h3>
              <p className="text-gray-600">{objective.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="card mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start">
              <div className="bg-primary-100 rounded-full p-1 mr-3 mt-1">
                <div className="bg-primary-600 rounded-full w-2 h-2"></div>
              </div>
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="card bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Technology Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Frontend</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• React.js with Vite</li>
              <li>• Tailwind CSS</li>
              <li>• React Router</li>
              <li>• Axios for API communication</li>
              <li>• Lucide React icons</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Backend</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Python FastAPI</li>
              <li>• SQLAlchemy ORM</li>
              <li>• SQLite Database</li>
              <li>• Pydantic validation</li>
              <li>• Uvicorn ASGI server</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Impact */}
      <div className="mt-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Making a Difference</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          AgriMitra is committed to supporting farmers with innovative solutions that combine 
          agricultural expertise with modern technology. Our goal is to contribute to food security, 
          sustainable farming, and improved livelihoods for farming communities.
        </p>
      </div>
    </div>
  );
};

export default About;
