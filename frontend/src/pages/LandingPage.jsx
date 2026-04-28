import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, Shield, BarChart2, Users } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-bg py-24 px-8 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white border-opacity-30">
              <GraduationCap size={40} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Elevate Learning Outcomes with <span className="text-blue-200">SLOMS</span>
          </h1>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            A comprehensive educational platform designed to track performance, 
            analyze data, and empower both students and administrators.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/login" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center gap-2">
              Get Started <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="mt-12 p-4 bg-white bg-opacity-10 rounded-xl inline-block backdrop-blur-sm border border-white border-opacity-10">
            <p className="text-sm font-medium">Demo Admin: tej3066@gmail.com | Charantej07@#</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-8 rounded-3xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Student Management</h3>
            <p className="text-gray-500 leading-relaxed">
              Easily manage student profiles, tracks attendance, and monitor individual progress throughout the academic year.
            </p>
          </div>
          
          <div className="p-8 rounded-3xl border border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <BarChart2 size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Performance Analytics</h3>
            <p className="text-gray-500 leading-relaxed">
              Visualize learning outcomes with dynamic charts and detailed reports. Identify trends and areas for improvement.
            </p>
          </div>
          
          <div className="p-8 rounded-3xl border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Role-Based Access</h3>
            <p className="text-gray-500 leading-relaxed">
              Secure environment with separate dashboards for administrators and students, ensuring data privacy and relevance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
