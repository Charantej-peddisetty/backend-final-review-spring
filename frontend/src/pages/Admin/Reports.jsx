import React, { useState, useEffect } from 'react';
import { 
  BarChart2, 
  TrendingUp, 
  Users, 
  FileText,
  Download,
  Filter
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import DashboardCard from '../../components/DashboardCard';
import ProgressBar from '../../components/ProgressBar';
import { reportService, studentService } from '../../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AdminReports = () => {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportRes, studentRes] = await Promise.all([
          reportService.getOverall(),
          studentService.getAll()
        ]);
        setStats(reportRes.data);
        setStudents(studentRes.data);
      } catch (err) {
        console.error('Failed to fetch report data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  const chartData = {
    labels: Object.keys(stats?.subjectPerformance || {}),
    datasets: [
      {
        label: 'Average Score (%)',
        data: Object.values(stats?.subjectPerformance || {}),
        backgroundColor: 'rgba(102, 126, 234, 0.6)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: { beginAtZero: true, max: 100 }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Reports & Analytics</h2>
          <p className="text-gray-500">Comprehensive overview of student learning outcomes</p>
        </div>
        <button className="bg-white text-gray-700 px-6 py-3 rounded-xl font-bold border border-gray-200 flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
          <Download size={20} /> Export Report
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard title="Total Students" value={stats?.totalStudents} icon={Users} color="bg-blue-500" />
        <DashboardCard title="Total Assessments" value={stats?.totalAssessments} icon={FileText} color="bg-purple-500" />
        <DashboardCard title="Overall Average" value={`${stats?.overallAverage}%`} icon={TrendingUp} color="bg-green-500" />
        <DashboardCard title="Subjects" value={Object.keys(stats?.subjectPerformance || {}).length} icon={BarChart2} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Subject Performance Distribution</h3>
          <div className="h-64">
            {Object.keys(stats?.subjectPerformance || {}).length > 0 ? (
              <Bar data={chartData} options={chartOptions} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 italic">No data available</div>
            )}
          </div>
        </div>

        {/* Subject Progress Bars */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Subject Breakdown</h3>
          <div className="space-y-1">
            {Object.entries(stats?.subjectPerformance || {}).map(([subject, score]) => (
              <ProgressBar key={subject} label={subject} percentage={Math.round(score)} />
            ))}
            {Object.entries(stats?.subjectPerformance || {}).length === 0 && (
              <div className="py-8 text-center text-gray-400 italic">Add assessments to see subject breakdown</div>
            )}
          </div>
        </div>
      </div>

      {/* Student Summary Table */}
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Student Performance Summary</h3>
          <button className="p-2 text-gray-400 hover:text-gray-600"><Filter size={20} /></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="pb-4">Student</th>
                <th className="pb-4">Grade</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {students.map((student) => (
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
                  <td className="py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
