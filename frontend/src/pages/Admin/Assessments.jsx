import React, { useState, useEffect } from 'react';
import { PlusCircle, FileText, Filter } from 'lucide-react';
import { assessmentService, studentService } from '../../services/api';

const AdminAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    studentId: '',
    subject: 'Mathematics',
    type: 'Quiz',
    score: 0
  });

  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Computer Science'];
  const types = ['Quiz', 'Test', 'Exam', 'Assignment', 'Project'];

  const fetchData = async () => {
    try {
      const [assessRes, studentRes] = await Promise.all([
        assessmentService.getAll(),
        studentService.getAll()
      ]);
      setAssessments(assessRes.data.reverse());
      setStudents(studentRes.data);
      if (studentRes.data.length > 0 && !formData.studentId) {
        setFormData(prev => ({ ...prev, studentId: studentRes.data[0].id }));
      }
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await assessmentService.create({
        ...formData,
        score: parseInt(formData.score)
      });
      fetchData();
      setFormData(prev => ({ ...prev, score: 0 }));
      alert('Assessment added successfully!');
    } catch (err) {
      alert('Failed to add assessment');
    }
  };

  const getStudentName = (id) => students.find(s => s.id === id)?.name || 'Unknown';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Assessments</h2>
        <p className="text-gray-500">Record and track student performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Assessment Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 card-shadow">
            <div className="flex items-center gap-2 mb-6">
              <PlusCircle className="text-blue-600" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Add Assessment</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Select Student</label>
                <select 
                  required
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
                <select 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Score (0-100)</label>
                <input 
                  required
                  type="number" 
                  min="0" 
                  max="100"
                  value={formData.score}
                  onChange={(e) => setFormData({...formData, score: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-4 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button 
                type="submit"
                disabled={students.length === 0}
                className="w-full gradient-bg text-white py-3 rounded-xl font-bold mt-4 shadow-lg hover:shadow-blue-200 transition-all disabled:opacity-50"
              >
                Record Assessment
              </button>
            </form>
          </div>
        </div>

        {/* Recent Assessments List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 card-shadow h-full">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <FileText className="text-purple-600" size={24} />
                <h3 className="text-xl font-bold text-gray-800">Recent Records</h3>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600"><Filter size={20} /></button>
            </div>
            
            <div className="space-y-4">
              {loading ? (
                <p className="text-center py-8 text-gray-400">Loading...</p>
              ) : assessments.length > 0 ? assessments.map((assessment) => (
                <div key={assessment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all border border-transparent hover:border-blue-100">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${
                      assessment.score >= 70 ? 'bg-green-500' : assessment.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      {assessment.score}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{getStudentName(assessment.studentId)}</p>
                      <p className="text-xs text-gray-500">{assessment.subject} • {assessment.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-400">{new Date(assessment.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              )) : (
                <div className="py-12 text-center text-gray-400 italic">No assessment records found</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAssessments;
