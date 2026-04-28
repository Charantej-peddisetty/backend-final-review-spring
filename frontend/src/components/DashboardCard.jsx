import React from 'react';

const DashboardCard = ({ title, value, icon: Icon, color, subtitle }) => {
  return (
    <div className="bg-white rounded-2xl p-6 card-shadow flex items-center gap-4">
      <div className={`p-4 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};

export default DashboardCard;
