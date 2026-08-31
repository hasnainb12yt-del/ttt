import React, { useState } from 'react';
import { 
  GraduationCap, 
  Bell, 
  UserCircle2, 
  Menu, 
  X, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  UserCheck 
} from 'lucide-react';
import { NavTab } from '../types';

interface TopNavBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  unreadCount: number;
  onOpenNotifications: () => void;
  currentUser: { name: string; role: 'student' | 'staff'; grade: string };
  onToggleUserRole: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeTab,
  onSelectTab,
  unreadCount,
  onOpenNotifications,
  currentUser,
  onToggleUserRole
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'my-complaints', label: 'My Complaints' },
    { id: 'report-issue', label: 'Report Issue' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'all-reports', label: 'All Reports' }
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header 
      id="top-navbar-header"
      className="bg-[#f7f9ff] border-b border-[#c1c6d6]/60 w-full sticky top-0 z-40 shadow-sm/50"
    >
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-3.5 max-w-[1200px] mx-auto">
        {/* Brand Logo */}
        <div 
          id="brand-logo-btn"
          onClick={() => handleNavClick('home')}
          className="text-xl md:text-2xl font-bold text-[#005bbf] flex items-center gap-2.5 cursor-pointer select-none transition-transform active:scale-[0.98]"
        >
          <div className="w-8 h-8 rounded-lg bg-[#005bbf]/10 flex items-center justify-center text-[#005bbf]">
            <GraduationCap className="w-5 h-5 fill-current" />
          </div>
          <span className="tracking-tight">School Complaint Portal</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav-links" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeTab === item.id || (item.id === 'dashboard' && activeTab === 'all-reports');
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm transition-all duration-200 cursor-pointer pb-1 relative font-medium ${
                  isActive
                    ? 'text-[#005bbf] font-bold border-b-2 border-[#005bbf]'
                    : 'text-[#414754] hover:text-[#005bbf]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Trailing Controls & Icons */}
        <div className="flex items-center gap-2 md:gap-3 text-[#005bbf]">
          {/* Notifications Button */}
          <button
            id="notifications-nav-btn"
            aria-label="Notifications"
            onClick={onOpenNotifications}
            className="p-2 rounded-full text-[#414754] hover:text-[#005bbf] hover:bg-[#ebeef4] transition-colors relative cursor-pointer"
            title="View recent updates"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#005bbf] rounded-full ring-2 ring-[#f7f9ff]" />
            )}
          </button>

          {/* Profile & Role Switcher */}
          <div className="relative">
            <button
              id="account-profile-btn"
              aria-label="Account"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="p-2 rounded-full text-[#414754] hover:text-[#005bbf] hover:bg-[#ebeef4] transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Account profile"
            >
              <UserCircle2 className="w-5 h-5" />
            </button>

            {/* Profile Popover */}
            {showProfileMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowProfileMenu(false)}
                />
                <div 
                  id="profile-dropdown-menu"
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-level-2 border border-[#c1c6d6]/60 p-4 z-50 animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="flex items-center gap-3 pb-3 border-b border-[#ebeef4]">
                    <div className="w-10 h-10 rounded-full bg-[#005bbf]/10 text-[#005bbf] flex items-center justify-center font-bold">
                      {currentUser.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#181c20]">{currentUser.name}</div>
                      <div className="text-xs text-[#727785]">{currentUser.grade}</div>
                    </div>
                  </div>

                  <div className="py-2.5">
                    <div className="text-[11px] font-bold text-[#727785] uppercase tracking-wider mb-2">
                      Active Portal Role
                    </div>
                    <div className="flex items-center justify-between bg-[#f1f4fa] p-2 rounded-lg text-xs">
                      <span className="font-medium text-[#181c20] capitalize">
                        {currentUser.role === 'staff' ? 'Staff / Admin Reviewer' : 'Student Submitter'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        currentUser.role === 'staff' 
                          ? 'bg-[#1a73e8] text-white' 
                          : 'bg-[#86f898]/30 text-[#006e2c]'
                      }`}>
                        {currentUser.role.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <button
                    id="switch-role-btn"
                    onClick={() => {
                      onToggleUserRole();
                      setShowProfileMenu(false);
                    }}
                    className="w-full mt-1 text-xs font-semibold py-2 px-3 rounded-lg border border-[#c1c6d6] hover:bg-[#f1f4fa] text-[#005bbf] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    Switch to {currentUser.role === 'student' ? 'Staff Admin Mode' : 'Student Mode'}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            id="mobile-hamburger-btn"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#414754] hover:bg-[#ebeef4] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer-nav"
          className="md:hidden border-t border-[#c1c6d6]/60 bg-[#f7f9ff] px-6 py-4 space-y-2 shadow-lg"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#005bbf]/10 text-[#005bbf] font-bold'
                    : 'text-[#414754] hover:bg-[#ebeef4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
