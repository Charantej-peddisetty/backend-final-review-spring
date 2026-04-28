import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  PieChart, 
  UserCircle,
  GraduationCap
} from 'lucide-react';

const Sidebar = ({ role }) => {
  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/students', icon: Users, label: 'Students' },
    { to: '/admin/assessments', icon: FileText, label: 'Assessments' },
    { to: '/admin/reports', icon: PieChart, label: 'Reports' },
    { to: '/admin/profile', icon: UserCircle, label: 'Profile' },
  ];

  const studentLinks = [
    { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/student/performance', icon: PieChart, label: 'Performance' },
    { to: '/student/profile', icon: UserCircle, label: 'Profile' },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 bg-white h-screen border-r border-gray-100 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white">
          <GraduationCap size={24} />
        </div>
        <span className="text-xl font-bold gradient-text bg-clip-text text-transparent bg-gradient-to-r from-primary-start to-primary-end">
          SLOMS
        </span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
              ${isActive 
                ? 'bg-blue-50 text-blue-600 shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}
            `}
          >
            <link.icon size={20} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 text-white">
          <p className="text-sm font-semibold mb-1">Need help?</p>
          <p className="text-xs opacity-80 mb-3">Check out our documentation or contact support.</p>
          <button className="bg-white text-blue-600 text-xs font-bold py-2 px-4 rounded-lg w-full">
            Contact Us
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
