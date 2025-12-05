
import React, { useEffect, useState } from 'react';
import { getPendingStudentsAPI, approveStudentAPI, rejectStudentAPI } from '../services/mockBackend';
import { PendingStudent } from '../types';
import { UserPlus, Check, X, Search, Clock } from 'lucide-react';

const PendingApprovals: React.FC = () => {
  const [pendingStudents, setPendingStudents] = useState<PendingStudent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await getPendingStudentsAPI();
    setPendingStudents(data);
    setLoading(false);
  };

  const handleApprove = async (id: string) => {
    await approveStudentAPI(id);
    loadData();
  };

  const handleReject = async (id: string) => {
    if (window.confirm('Are you sure you want to reject this registration?')) {
      await rejectStudentAPI(id);
      loadData();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Loading pending requests...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <UserPlus className="h-6 w-6 text-indigo-600" /> Pending Registrations
        </h1>
        <div className="text-sm text-gray-500">
          Total Pending: <span className="font-semibold text-gray-900">{pendingStudents.length}</span>
        </div>
      </div>

      {pendingStudents.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center">
          <div className="mx-auto bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Check className="h-8 w-8 text-green-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
          <p className="text-gray-500 mt-2">There are no pending student registrations at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pendingStudents.map((student) => (
            <div key={student._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-indigo-50 px-6 py-3 border-b border-indigo-100 flex justify-between items-center">
                <span className="font-semibold text-indigo-900">{student.name}</span>
                <span className="text-xs text-indigo-600 bg-white px-2 py-1 rounded-full border border-indigo-200">
                    {student.course} - {student.year} Yr
                </span>
              </div>
              <div className="p-6 space-y-3">
                <div className="text-sm">
                  <span className="text-gray-500 w-16 inline-block">Email:</span>
                  <span className="text-gray-900 font-medium">{student.email}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500 w-16 inline-block">Phone:</span>
                  <span className="text-gray-900">{student.phone}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500 w-16 inline-block">Roll No:</span>
                  <span className="text-gray-900">{student.roll}</span>
                </div>
                <div className="text-xs text-gray-400 flex items-center gap-1 pt-2">
                    <Clock className="w-3 h-3" /> Requested: {new Date(student.requestedAt).toLocaleDateString()}
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                    <button 
                        onClick={() => handleReject(student._id)}
                        className="flex-1 flex items-center justify-center gap-1 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                    >
                        <X className="w-4 h-4" /> Reject
                    </button>
                    <button 
                        onClick={() => handleApprove(student._id)}
                        className="flex-1 flex items-center justify-center gap-1 py-2 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm"
                    >
                        <Check className="w-4 h-4" /> Approve
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingApprovals;
