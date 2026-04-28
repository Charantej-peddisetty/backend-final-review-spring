import React, { useState, useEffect } from 'react';
import { BookOpen, FileText, TrendingUp, Award } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import ProgressBar from '../../components/ProgressBar';
import { reportService, assessmentService } from '../../services/api';

const StudentDashboard = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportRes, assessmentRes] = await Promise.all([
          reportService.getStudent(user.id),
          assessmentService.getAll(user.id)
        ]);
        setStats(reportRes.data);
        setAssessments(assessmentRes.data.slice(-5).reverse());
      } catch (err) {
        console.error('Failed to fetch student data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-2">
        <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white text-2xl font-bold">
          {user.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome back, {user.name}!</h2>
          <p className="text-gray-500">Track your progress and stay ahead in your learning journey.</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Overall Average" 
          value={`${stats?.overallAverage || 0}%`} 
          icon={Award} 
          color="bg-purple-500" 
          subtitle="All assessments"
        />
        <DashboardCard 
          title="Assessments" 
          value={stats?.totalAssessments || 0} 
          icon={FileText} 
          color="bg-blue-500" 
          subtitle="Completed so far"
        />
        <DashboardCard 
          title="Subjects" 
          value={Object.keys(stats?.subjectPerformance || {}).length} 
          icon={BookOpen} 
          color="bg-green-500" 
          subtitle="Enrolled subjects"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Subject Performance */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Subject Performance</h3>
          <div className="space-y-2">
            {Object.entries(stats?.subjectPerformance || {}).length > 0 ? (
              Object.entries(stats.subjectPerformance).map(([subject, score]) => (
                <ProgressBar key={subject} label={subject} percentage={Math.round(score)} />
              ))
            ) : (
              <div className="py-8 text-center text-gray-400 italic">No assessment data available for subjects</div>
            )}
          </div>
        </div>

        {/* Recent Assessments */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Assessments</h3>
          <div className="space-y-4">
            {assessments.length > 0 ? assessments.map((assessment) => (
              <div key={assessment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all border border-transparent hover:border-blue-100">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${
                    assessment.score >= 70 ? 'bg-green-500' : assessment.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}>
                    {assessment.score}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{assessment.subject}</p>
                    <p className="text-xs text-gray-500">{assessment.type} • {new Date(assessment.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                  assessment.score >= 70 ? 'bg-green-100 text-green-700' : assessment.score >= 50 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {assessment.score >= 70 ? 'Excellent' : assessment.score >= 50 ? 'Average' : 'Needs Improve'}
                </div>
              </div>
            )) : (
              <div className="py-8 text-center text-gray-400 italic">No recent assessments</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
