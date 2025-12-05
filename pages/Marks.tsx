import React, { useEffect, useState } from 'react';
import { User, UserRole, StudentMarks, User as UserType } from '../types';
import { getMarksAPI, getUsersAPI, addMarkAPI } from '../services/mockBackend';
import { Award, PlusCircle } from 'lucide-react';

interface Props {
  user: User;
}

const Marks: React.FC<Props> = ({ user }) => {
  const [marksData, setMarksData] = useState<StudentMarks[]>([]);
  const [students, setStudents] = useState<UserType[]>([]);
  
  // Admin Form State
  const [selectedStudent, setSelectedStudent] = useState('');
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState('');
  const [maxScore, setMaxScore] = useState('100');

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (user.role === UserRole.ADMIN) {
      const [m, s] = await Promise.all([getMarksAPI(), getUsersAPI()]);
      setMarksData(m);
      setStudents(s);
      if (s.length > 0) setSelectedStudent(s[0]._id);
    } else {
      const m = await getMarksAPI(user._id);
      setMarksData(m);
    }
  };

  const handleAddMark = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMarkAPI(selectedStudent, subject, Number(score), Number(maxScore));
    setSubject('');
    setScore('');
    loadData();
  };

  if (user.role === UserRole.STUDENT) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Award className="h-6 w-6 text-indigo-600" /> My Results
        </h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {marksData[0]?.records.map((record, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-indigo-500">
              <div className="text-lg font-semibold text-gray-900">{record.subject}</div>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-4xl font-bold text-indigo-600">{record.score}</span>
                <span className="text-gray-400 font-medium mb-1">/ {record.maxScore}</span>
              </div>
            </div>
          ))}
          {(!marksData[0] || marksData[0].records.length === 0) && (
            <div className="col-span-full text-center text-gray-500 py-8">No marks uploaded yet.</div>
          )}
        </div>
      </div>
    );
  }

  // Admin View
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Award className="h-6 w-6 text-indigo-600" /> Manage Marks
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100">
        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
          <PlusCircle className="h-5 w-5" /> Upload Marks
        </h3>
        <form onSubmit={handleAddMark} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Student</label>
            <select 
              className="mt-1 block w-full border p-2 rounded-md"
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
            >
              {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Subject</label>
            <input type="text" className="mt-1 block w-full border p-2 rounded-md" required 
              value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. Mathematics" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Score</label>
            <input type="number" className="mt-1 block w-full border p-2 rounded-md" required 
              value={score} onChange={e => setScore(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Max Score</label>
            <input type="number" className="mt-1 block w-full border p-2 rounded-md" required 
              value={maxScore} onChange={e => setMaxScore(e.target.value)} />
          </div>
          <div>
            <button type="submit" className="w-full bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700">
              Save
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {marksData.map((studentData) => 
              studentData.records.map((record, idx) => (
                <tr key={`${studentData.studentId}-${idx}`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{studentData.studentId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.score} / {record.maxScore}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Marks;