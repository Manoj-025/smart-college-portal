import React, { useEffect, useState } from 'react';
import { User, UserRole, Assignment } from '../types';
import { getAssignmentsAPI, addAssignmentAPI } from '../services/mockBackend';
import { FileText, Link as LinkIcon, Plus } from 'lucide-react';

interface Props {
  user: User;
}

const Assignments: React.FC<Props> = ({ user }) => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newAssign, setNewAssign] = useState({ title: '', description: '', link: '', dueDate: '' });

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    const data = await getAssignmentsAPI();
    setAssignments(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addAssignmentAPI({
      ...newAssign,
      postedBy: user.name
    });
    setNewAssign({ title: '', description: '', link: '', dueDate: '' });
    setIsAdding(false);
    loadAssignments();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <FileText className="h-6 w-6 text-indigo-600" /> Assignments
        </h1>
        {user.role === UserRole.ADMIN && (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus className="h-4 w-4" /> Add Assignment
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input type="text" className="mt-1 block w-full border p-2 rounded-md" required 
                value={newAssign.title} onChange={e => setNewAssign({...newAssign, title: e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea className="mt-1 block w-full border p-2 rounded-md" rows={2} required 
                value={newAssign.description} onChange={e => setNewAssign({...newAssign, description: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Reference Link</label>
              <input type="url" className="mt-1 block w-full border p-2 rounded-md" placeholder="https://..." 
                value={newAssign.link} onChange={e => setNewAssign({...newAssign, link: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Due Date</label>
              <input type="date" className="mt-1 block w-full border p-2 rounded-md" required 
                value={newAssign.dueDate} onChange={e => setNewAssign({...newAssign, dueDate: e.target.value})} />
            </div>
            <div className="md:col-span-2 flex justify-end gap-2 mt-2">
              <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-600">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Create</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map((assign) => (
          <div key={assign._id} className="bg-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{assign.title}</h3>
                <span className="text-sm text-red-500 font-medium">Due: {assign.dueDate}</span>
              </div>
              <p className="mt-2 text-gray-600 text-sm">{assign.description}</p>
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between items-center">
              <span className="text-xs text-gray-400">By: {assign.postedBy}</span>
              {assign.link && (
                <a href={assign.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-indigo-600 hover:underline text-sm font-medium">
                  <LinkIcon className="h-4 w-4" /> View Resource
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;