import React, { useState, useEffect } from 'react';
import { Users, FileText, TrendingUp, Clock } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import { reportService, studentService } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentStudents, setRecentStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportRes, studentRes] = await Promise.all([
          reportService.getOverall(),
          studentService.getAll()
        ]);
        setStats(reportRes.data);
        setRecentStudents(studentRes.data.slice(-5).reverse());
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Total Students" 
          value={stats?.totalStudents || 0} 
          icon={Users} 
          color="bg-blue-500" 
          subtitle="Registered students"
        />
        <DashboardCard 
          title="Total Assessments" 
          value={stats?.totalAssessments || 0} 
          icon={FileText} 
          color="bg-purple-500" 
          subtitle="Across all subjects"
        />
        <DashboardCard 
          title="Average Performance" 
          value={`${stats?.overallAverage || 0}%`} 
          icon={TrendingUp} 
          color="bg-green-500" 
          subtitle="Current student average"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Students Table */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">Recent Students</h3>
            <button className="text-blue-600 text-sm font-semibold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <th className="pb-4">Student</th>
                  <th className="pb-4">Grade</th>
                  <th className="pb-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentStudents.length > 0 ? recentStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-700">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-500">{student.grade}</td>
                    <td className="py-4 text-sm text-gray-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-gray-400 italic">No students registered yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Chart Placeholder */}
        <div className="bg-white rounded-2xl p-6 card-shadow flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <TrendingUp size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Performance Overview</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-xs">
            Add more assessment data to see the performance trends across different subjects.
          </p>
          <div className="w-full h-48 bg-gray-50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-100">
            <span className="text-gray-300 text-sm font-medium italic">Chart visualization will appear here</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
