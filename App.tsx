
import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import Notices from './pages/Notices';
import Assignments from './pages/Assignments';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import StudentRegistration from './pages/StudentRegistration';
import PendingApprovals from './pages/PendingApprovals';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('login');

  useEffect(() => {
    // Check local storage for session
    const storedUser = localStorage.getItem('scp_user_session');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('scp_user_session', JSON.stringify(loggedInUser));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('scp_user_session');
    setCurrentPage('login');
  };

  const renderPage = () => {
    // Public Page: Registration
    if (currentPage === 'register') {
      return <StudentRegistration onBack={() => setCurrentPage('login')} />;
    }

    // Public Page: Login
    if (!user) {
      return <Login onLogin={handleLogin} onNavigateRegister={() => setCurrentPage('register')} />;
    }

    // Protected Pages
    switch (currentPage) {
      case 'dashboard':
        return user.role === UserRole.ADMIN ? <AdminDashboard /> : <StudentDashboard user={user} />;
      case 'notices':
        return <Notices user={user} />;
      case 'assignments':
        return <Assignments user={user} />;
      case 'attendance':
        return <Attendance user={user} />;
      case 'marks':
        return <Marks user={user} />;
      case 'approvals':
        return user.role === UserRole.ADMIN ? <PendingApprovals /> : <StudentDashboard user={user} />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {user && (
        <Navbar 
          userRole={user.role} 
          userName={user.name} 
          onLogout={handleLogout} 
          onNavigate={setCurrentPage}
          currentPage={currentPage}
        />
      )}
      <main className={`${user ? 'max-w-7xl mx-auto py-6 sm:px-6 lg:px-8' : ''}`}>
        <div className={`${user ? 'px-4 py-6 sm:px-0' : ''}`}>
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
