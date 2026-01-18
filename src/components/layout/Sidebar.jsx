import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  BarChart3,
  Calendar,
  BookOpen,
  Shield,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const studentMenu = [
  { path: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/student/exams', label: 'My Exams', icon: BookOpen },
  { path: '/student/results', label: 'Results', icon: BarChart3 },
  { path: '/student/history', label: 'History', icon: Calendar },
];

const instructorMenu = [
  { path: '/instructor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/instructor/exams', label: 'Exams', icon: FileText },
  { path: '/instructor/students', label: 'Students', icon: Users },
  { path: '/instructor/analytics', label: 'Analytics', icon: BarChart3 },
];

const adminMenu = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/admin/users', label: 'Users', icon: Users },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { user } = useAuthStore();

  const getMenu = () => {
    if (user?.role === 'student') return studentMenu;
    if (user?.role === 'instructor') return instructorMenu;
    if (user?.role === 'admin') return adminMenu;
    return [];
  };

  const menu = getMenu();
  const basePath = `/${user?.role}`;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <nav className="p-4 space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

