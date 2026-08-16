import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Users,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Store,
  FileText,
  Image as ImageIcon,
  Grid,
  Layers,
  Play,
  Boxes,
  ChevronDown
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, user, hasPermission, isSuperAdmin }) => {
  const location = useLocation();

  const allProductsSubmenu = [
    {
      name: 'Shop by Category',
      href: '/admin/categories',
      icon: Grid,
      show: hasPermission('manage_products')
    },
    {
      name: 'Banners',
      href: '/admin/banners',
      icon: Layers,
      show: hasPermission('manage_products')
    },
    {
      name: 'Videos',
      href: '/admin/videos',
      icon: Play,
      show: hasPermission('manage_products')
    },
    {
      name: 'The Suit Set Edition',
      href: '/admin/suit-set-edition',
      icon: Layers,
      show: hasPermission('manage_products')
    }
  ].filter(item => item.show);

  const isChildActive = allProductsSubmenu.some(
    subItem => location.pathname === subItem.href || (subItem.href !== '/admin' && location.pathname.startsWith(subItem.href))
  );

  const [isAllProductsExpanded, setIsAllProductsExpanded] = useState(isChildActive);

  useEffect(() => {
    if (isChildActive) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAllProductsExpanded(true);
    }
  }, [location.pathname, isChildActive]);

  const handleParentClick = (e) => {
    e.preventDefault();
    if (!isOpen) {
      toggleSidebar();
      setIsAllProductsExpanded(true);
    } else {
      setIsAllProductsExpanded(!isAllProductsExpanded);
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, show: true },
    {
      name: 'Products',
      href: '/admin/products',
      icon: Package,
      show: hasPermission('view_products')
    },
    {
      name: 'All Product Listing',
      icon: Boxes,
      show: allProductsSubmenu.length > 0,
      submenu: allProductsSubmenu
    },
    {
      name: 'Media Manager',
      href: '/admin/media-manager',
      icon: ImageIcon,
      show: hasPermission('view_products')
    },
    {
      name: 'Add Product',
      href: '/admin/products/add',
      icon: PlusCircle,
      show: hasPermission('manage_products')
    },
    {
      name: 'Orders',
      href: '/admin/orders',
      icon: ShoppingCart,
      show: hasPermission('view_orders')
    },
    {
      name: 'Admin Management',
      href: '/admin/management',
      icon: ShieldCheck,
      show: hasPermission('manage_admins')
    },
    {
      name: 'Users',
      href: '/admin/users',
      icon: Users,
      show: hasPermission('view_users')
    },
    {
      name: 'Activity Logs',
      href: '/admin/activity-logs',
      icon: FileText,
      show: isSuperAdmin()
    }
  ].filter(item => item.show);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-surface-200 transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-20'
        } md:relative`}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-surface-200">
        <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'justify-center w-full'}`}>
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/30">
            <Store className="text-white w-6 h-6" />
          </div>
          {isOpen && (
            <span className="text-lg font-bold tracking-tight text-surface-900 whitespace-nowrap">
              TaraTara <span className="text-primary-600">Admin</span>
            </span>
          )}
        </div>
        <button
          onClick={toggleSidebar}
          className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-surface-100 text-surface-500 transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {navigation.map((item) => {
          if (item.submenu) {
            return (
              <div key={item.name} className="space-y-1">
                <button
                  onClick={handleParentClick}
                  className={`w-full sidebar-link cursor-pointer text-left ${
                    isChildActive ? 'sidebar-link-active' : 'sidebar-link-inactive'
                  } ${!isOpen && 'justify-center px-0'}`}
                  title={!isOpen ? item.name : ''}
                >
                  <item.icon size={22} className={isChildActive ? 'text-primary-600' : ''} />
                  {isOpen && (
                    <div className="flex items-center justify-between flex-1">
                      <span>{item.name}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          isAllProductsExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  )}
                  {!isOpen && isChildActive && (
                    <div className="absolute left-0 w-1 h-6 bg-primary-600 rounded-r-full" />
                  )}
                </button>

                {/* Submenu wrapper with height animation */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen && isAllProductsExpanded ? 'max-h-96 opacity-100 pb-1' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="pl-4 ml-6 border-l border-surface-200 space-y-1">
                    {item.submenu.map((subItem) => {
                      const isSubActive = location.pathname === subItem.href || (subItem.href !== '/admin' && location.pathname.startsWith(subItem.href));
                      return (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            isSubActive
                              ? 'text-primary-600 bg-primary-50/50'
                              : 'text-surface-500 hover:text-surface-900 hover:bg-surface-100'
                          }`}
                        >
                          <subItem.icon size={18} className={isSubActive ? 'text-primary-600' : ''} />
                          <span>{subItem.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          }

          const isActive = location.pathname === item.href || (item.href !== '/admin' && location.pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'
                } ${!isOpen && 'justify-center px-0'}`}
              title={!isOpen ? item.name : ''}
            >
              <item.icon size={22} className={isActive ? 'text-primary-600' : ''} />
              {isOpen && <span>{item.name}</span>}
              {!isOpen && isActive && <div className="absolute left-0 w-1 h-6 bg-primary-600 rounded-r-full" />}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-surface-200">
        <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm border-2 border-white shadow-sm flex-shrink-0">
            {user?.name?.charAt(0) || 'A'}
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-surface-900 truncate">{user?.name}</p>
              <p className="text-xs text-surface-500 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
