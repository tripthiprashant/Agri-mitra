import { Sprout } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sprout className="h-6 w-6" />
              <span className="text-lg font-bold">AgriMitra</span>
            </div>
            <p className="text-primary-100">
              Smart Crop Advisory System empowering farmers with AI-driven insights.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-primary-100">
              <li>Crop Advisory</li>
              <li>Disease Detection</li>
              <li>Weather Information</li>
              <li>Farming Recommendations</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <p className="text-primary-100">
              AgriMitra is designed to help farmers make informed decisions using modern technology and agricultural expertise.
            </p>
          </div>
        </div>
        
        <div className="border-t border-primary-800 mt-8 pt-6 text-center text-primary-200">
          <p>&copy; 2024 AgriMitra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
