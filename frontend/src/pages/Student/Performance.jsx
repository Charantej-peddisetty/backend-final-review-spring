import React, { useState, useEffect } from 'react';
import { 
  Award, 
  TrendingUp, 
  Target,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import DashboardCard from '../../components/DashboardCard';
import ProgressBar from '../../components/ProgressBar';
import { reportService } from '../../services/api';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const StudentPerformance = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await reportService.getStudent(user.id);
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch performance data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  const radarData = {
    labels: Object.keys(stats?.subjectPerformance || {}),
    datasets: [
      {
        label: 'My Performance',
        data: Object.values(stats?.subjectPerformance || {}),
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(102, 126, 234, 1)',
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20 }
      }
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">My Performance</h2>
        <p className="text-gray-500">Detailed analysis of your learning outcomes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Strong Areas" 
          value={stats?.strongAreas?.length || 0} 
          icon={Award} 
          color="bg-green-500" 
          subtitle={stats?.strongAreas?.join(', ') || 'Keep working hard!'}
        />
        <DashboardCard 
          title="Areas to Improve" 
          value={stats?.improveAreas?.length || 0} 
          icon={Target} 
          color="bg-orange-500" 
          subtitle={stats?.improveAreas?.join(', ') || 'Excellent progress!'}
        />
        <DashboardCard 
          title="Overall Progress" 
          value={`${stats?.overallAverage || 0}%`} 
          icon={TrendingUp} 
          color="bg-blue-500" 
          subtitle="All subjects combined"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Subject Comparison</h3>
          <div className="h-80 flex items-center justify-center">
            {Object.keys(stats?.subjectPerformance || {}).length >= 3 ? (
              <Radar data={radarData} options={radarOptions} />
            ) : (
              <div className="text-center text-gray-400 italic">
                <AlertTriangle size={48} className="mx-auto mb-4 opacity-20" />
                Need assessments in at least 3 subjects for radar comparison.
              </div>
            )}
          </div>
        </div>

        {/* Detailed Progress Bars */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Detailed Progress</h3>
          <div className="space-y-6">
            {Object.entries(stats?.subjectPerformance || {}).map(([subject, score]) => (
              <div key={subject} className="group cursor-pointer">
                <ProgressBar label={subject} percentage={Math.round(score)} />
                <div className="flex items-center justify-end text-xs text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  View Detailed History <ChevronRight size={14} />
                </div>
              </div>
            ))}
            {Object.entries(stats?.subjectPerformance || {}).length === 0 && (
              <div className="py-12 text-center text-gray-400 italic">No performance data available yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPerformance;
