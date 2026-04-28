import React, { useState } from 'react';
import { User, Mail, Lock, Save, Camera, CheckCircle } from 'lucide-react';
import { studentService } from '../../services/api';

const StudentProfile = ({ user: initialUser }) => {
  const [profile, setProfile] = useState({
    name: initialUser.name,
    email: initialUser.email,
    password: initialUser.password || '',
    grade: initialUser.grade
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    try {
      await studentService.update(initialUser.id, profile);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      localStorage.setItem('user', JSON.stringify({ ...initialUser, ...profile }));
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>
        <p className="text-gray-500">Manage your personal information and account security</p>
      </div>

      <div className="bg-white rounded-3xl p-8 card-shadow">
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl gradient-bg flex items-center justify-center text-white text-3xl font-bold mb-4">
              {profile.name.charAt(0)}
            </div>
            <button className="absolute -right-2 -bottom-2 p-2 bg-white rounded-xl shadow-lg text-blue-600 hover:text-blue-700 transition-all border border-gray-100">
              <Camera size={20} />
            </button>
          </div>
          <h3 className="text-xl font-bold text-gray-800">{profile.name}</h3>
          <p className="text-gray-500">{profile.grade}</p>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-xl flex items-center gap-3 text-green-600 animate-in fade-in slide-in-from-top-2">
            <CheckCircle size={20} />
            <p className="text-sm font-medium">Profile updated successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">New Password (leave blank to keep current)</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                value={profile.password}
                onChange={(e) => setProfile({...profile, password: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full gradient-bg text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {saving ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><Save size={20} /> Save Changes</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;
