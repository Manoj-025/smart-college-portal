import React, { useEffect, useState } from 'react';
import { Users, FileText, CheckSquare, BarChart2 } from 'lucide-react';
import { getUsersAPI, getNoticesAPI, getAssignmentsAPI } from '../services/mockBackend';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({ students: 0, notices: 0, assignments: 0 });

  useEffect(() => {
    const loadStats = async () => {
      const [users, notices, assignments] = await Promise.all([
        getUsersAPI(),
        getNoticesAPI(),
        getAssignmentsAPI()
      ]);
      setStats({
        students: users.length,
        notices: notices.length,
        assignments: assignments.length
      });
    };
    loadStats();
  }, []);

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-center">
          <div className={`flex-shrink-0 p-3 rounded-md ${color}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="text-2xl font-bold text-gray-900">{value}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Students" value={stats.students} icon={Users} color="bg-blue-500" />
        <StatCard title="Active Notices" value={stats.notices} icon={FileText} color="bg-green-500" />
        <StatCard title="Assignments" value={stats.assignments} icon={CheckSquare} color="bg-purple-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-indigo-500"/> Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg bg-gray-50 text-sm text-gray-600">
                Use the navigation bar to manage Notices, Assignments, Marks, and Attendance.
            </div>
            <div className="p-4 border rounded-lg bg-gray-50 text-sm text-gray-600">
                System status: <span className="text-green-600 font-bold">Operational</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;