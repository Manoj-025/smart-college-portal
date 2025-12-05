import React, { useEffect, useState } from 'react';
import { User, UserRole, StudentAttendance } from '../types';
import { getAllAttendanceAPI, markAttendanceAPI } from '../services/mockBackend';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';

interface Props {
  user: User;
}

const Attendance: React.FC<Props> = ({ user }) => {
  const [data, setData] = useState<StudentAttendance[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getAllAttendanceAPI();
    setData(res);
  };

  const handleMark = async (studentId: string, status: 'Present' | 'Absent') => {
    await markAttendanceAPI(studentId, status, selectedDate);
    loadData();
  };

  // Student View
  if (user.role === UserRole.STUDENT) {
    const myRecord = data.find(d => d.studentId === user._id);
    const total = myRecord?.records.length || 0;
    const present = myRecord?.records.filter(r => r.status === 'Present').length || 0;
    const percentage = total === 0 ? 100 : Math.round((present / total) * 100);

    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Calendar className="h-6 w-6 text-indigo-600" /> My Attendance
        </h1>
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <span className="text-lg font-medium text-gray-700">Overall Attendance</span>
             <span className={`text-2xl font-bold ${percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>{percentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className={`h-2.5 rounded-full ${percentage >= 75 ? 'bg-green-600' : 'bg-red-600'}`} style={{ width: `${percentage}%` }}></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {myRecord?.records.slice().reverse().map((r, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{r.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${r.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Admin View
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <CheckCircle className="h-6 w-6 text-indigo-600" /> Mark Attendance
        </h1>
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
          <label className="text-sm font-medium text-gray-700">Date:</label>
          <input 
            type="date" 
            className="border-none focus:ring-0 text-gray-600 font-medium"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((student) => {
              const todayRecord = student.records.find(r => r.date === selectedDate);
              const status = todayRecord ? todayRecord.status : 'Not Marked';
              
              return (
                <tr key={student.studentId}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{student.studentName}</div>
                    <div className="text-xs text-gray-500">{student.studentId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      status === 'Present' ? 'bg-green-100 text-green-800' : 
                      status === 'Absent' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2">
                    <button 
                      onClick={() => handleMark(student.studentId, 'Present')}
                      className={`p-1 rounded-md transition-colors ${status === 'Present' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-green-200'}`}
                    >
                      <CheckCircle className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={() => handleMark(student.studentId, 'Absent')}
                      className={`p-1 rounded-md transition-colors ${status === 'Absent' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-red-200'}`}
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;