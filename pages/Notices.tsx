import React, { useEffect, useState } from 'react';
import { User, UserRole, Notice } from '../types';
import { getNoticesAPI, addNoticeAPI } from '../services/mockBackend';
import { Plus, Bell } from 'lucide-react';

interface Props {
  user: User;
}

const Notices: React.FC<Props> = ({ user }) => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '' });

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    const data = await getNoticesAPI();
    setNotices(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;

    await addNoticeAPI({
      title: newNotice.title,
      content: newNotice.content,
      date: new Date().toISOString().split('T')[0],
      postedBy: user.name
    });
    setNewNotice({ title: '', content: '' });
    setIsAdding(false);
    loadNotices();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Bell className="h-6 w-6 text-indigo-600" /> Notices Board
        </h1>
        {user.role === UserRole.ADMIN && (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus className="h-4 w-4" /> Post Notice
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100">
          <h3 className="text-lg font-medium mb-4">Create New Notice</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                value={newNotice.title}
                onChange={e => setNewNotice({...newNotice, title: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                rows={3}
                value={newNotice.content}
                onChange={e => setNewNotice({...newNotice, content: e.target.value})}
                required
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Post</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {notices.map((notice) => (
          <div key={notice._id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{notice.date}</span>
            </div>
            <p className="mt-2 text-gray-600 whitespace-pre-wrap">{notice.content}</p>
            <div className="mt-4 text-xs text-gray-400">Posted by: {notice.postedBy}</div>
          </div>
        ))}
        {notices.length === 0 && (
          <div className="text-center py-10 text-gray-500">No notices found.</div>
        )}
      </div>
    </div>
  );
};

export default Notices;