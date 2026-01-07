import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Users, 
  Settings, 
  LogOut,
  Store,
  TrendingUp,
  ShoppingCart,
  MessageSquare,
  X
} from 'lucide-react';
import authService from '../../Services/authService';

const AdminSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: LayoutDashboard,
      description: 'Overview & Analytics'
    },
    {
      name: 'Products',
      path: '/admin/products',
      icon: Package,
      description: 'Manage Products'
    },
    {
      name: 'Blogs',
      path: '/admin/blogs',
      icon: FileText,
      description: 'Manage Blog Posts'
    },
    {
      name: 'Users',
      path: '/admin/users',
      icon: Users,
      description: 'Manage Users'
    },
    {
      name: 'Orders',
      path: '/admin/orders',
      icon: ShoppingCart,
      description: 'View Orders'
    },
    {
      name: 'Settings',
      path: '/admin/settings',
      icon: Settings,
      description: 'System Settings'
    }
  ];

  return (
    <>
      {/* Mobile Close Button */}
      <div
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Store className="h-6 w-6 text-blue-400" />
            <h1 className="text-lg font-bold">Xtore Admin</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Logo/Brand - Desktop */}
        <div className="hidden lg:block p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <Store className="h-8 w-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">Xtore Admin</h1>
            <p className="text-gray-400 text-sm">Management Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
              onClick={() => setSidebarOpen(false)} // Close sidebar on mobile when clicking nav item
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{item.name}</div>
                <div className="text-xs text-gray-400 group-hover:text-gray-300 truncate">
                {item.description}
              </div>
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-700">
        <button
            onClick={() => {
              handleLogout();
              setSidebarOpen(false);
            }}
          className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200 group"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="p-4 border-t border-gray-700">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <MessageSquare className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-gray-300">Quick Info</span>
          </div>
          <div className="text-xs text-gray-400 space-y-1">
            <p>Version: 2.0.0</p>
            <p>Database: MySQL</p>
            <p>Status: <span className="text-green-400">Online</span></p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AdminSidebar;
