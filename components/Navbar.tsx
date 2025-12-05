
import React from 'react';
import { UserRole } from '../types';
import { LogOut, GraduationCap, UserCircle, UserPlus } from 'lucide-react';

interface NavbarProps {
  userRole: UserRole | null;
  userName: string;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ userRole, userName, onLogout, onNavigate, currentPage }) => {
  if (!userRole) return null;

  const navItemClass = (page: string) => 
    `cursor-pointer px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      currentPage === page 
        ? 'bg-indigo-700 text-white' 
        : 'text-indigo-100 hover:bg-indigo-600'
    }`;

  return (
    <nav className="bg-indigo-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <GraduationCap className="h-8 w-8 text-white" />
            <span className="text-white text-xl font-bold tracking-tight">SmartCollege</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button onClick={() => onNavigate('dashboard')} className={navItemClass('dashboard')}>Dashboard</button>
              <button onClick={() => onNavigate('notices')} className={navItemClass('notices')}>Notices</button>
              <button onClick={() => onNavigate('assignments')} className={navItemClass('assignments')}>Assignments</button>
              <button onClick={() => onNavigate('attendance')} className={navItemClass('attendance')}>Attendance</button>
              <button onClick={() => onNavigate('marks')} className={navItemClass('marks')}>Marks</button>
              
              {userRole === UserRole.ADMIN && (
                <button 
                  onClick={() => onNavigate('approvals')} 
                  className={`${navItemClass('approvals')} flex items-center gap-1 bg-indigo-900 border border-indigo-600`}
                >
                  <UserPlus className="h-4 w-4" /> Approvals
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              <UserCircle className="h-5 w-5" />
              <span className="text-sm font-medium">{userName} <span className="text-indigo-300 text-xs">({userRole})</span></span>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
