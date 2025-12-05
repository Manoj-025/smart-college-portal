import React, { useEffect, useState } from 'react';
import { User, AttendanceRecord, StudentAttendance } from '../types';
import { getAllAttendanceAPI, getAssignmentsAPI, getNoticesAPI } from '../services/mockBackend';
import { PieChart, Clock, AlertCircle } from 'lucide-react';

interface Props {
  user: User;
}

const StudentDashboard: React.FC<Props> = ({ user }) => {
  const [attendancePct, setAttendancePct] = useState(0);
  const [pendingAssignments, setPendingAssignments] = useState(0);
  const [recentNotices, setRecentNotices] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      // Calc Attendance
      const allAtt = await getAllAttendanceAPI();
      const myAtt = allAtt.find(a => a.studentId === user._id);
      if (myAtt && myAtt.records.length > 0) {
        const present = myAtt.records.filter(r => r.status === 'Present').length;
        setAttendancePct(Math.round((present / myAtt.records.length) * 100));
      } else {
        setAttendancePct(100); // Default to 100 if no records
      }

      // Calc Assignments & Notices
      const assigns = await getAssignmentsAPI();
      const notices = await getNoticesAPI();
      setPendingAssignments(assigns.length);
      setRecentNotices(notices.length);
    };
    fetchData();
  }, [user._id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Attendance Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center">
          <div className="text-gray-500 font-medium mb-2 flex items-center gap-2">
            <PieChart className="w-5 h-5" /> Attendance
          </div>
          <div className="relative w-32 h-32 flex items-center justify-center">
             <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={attendancePct > 75 ? "#10b981" : "#ef4444"}
                  strokeWidth="3"
                  strokeDasharray={`${attendancePct}, 100`}
                />
             </svg>
             <span className="absolute text-2xl font-bold text-gray-800">{attendancePct}%</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">Overall Attendance</p>
        </div>

        {/* Assignments Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-orange-100 rounded-lg text-orange-600">
                    <Clock className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-2xl font-bold text-gray-900">{pendingAssignments}</div>
                    <div className="text-sm text-gray-500">Active Assignments</div>
                </div>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-2/3"></div>
            </div>
            <p className="mt-4 text-sm text-gray-600">Check the assignments tab for details.</p>
        </div>

        {/* Notices Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                    <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-2xl font-bold text-gray-900">{recentNotices}</div>
                    <div className="text-sm text-gray-500">Recent Notices</div>
                </div>
            </div>
            <p className="text-sm text-gray-600">Stay updated with the latest college announcements.</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;