import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  PieChart,
  Bell,
  Zap
} from 'lucide-react';
import { cn } from '../../utils/cn';
import styles from './Sidebar.module.css';
import { useAuthStore } from '../../store/authStore';

interface SidebarProps {
  isOpen: boolean;
  toggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggle }) => {
  const logout = useAuthStore((state) => state.logout);
  const [isHovered, setIsHovered] = useState(false);

  const isEffectiveOpen = isOpen || isHovered;

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
    { icon: <Zap size={20} />, label: 'Features', path: '/features' },
    { icon: <PieChart size={20} />, label: 'Analytics', path: '/analytics' },
    { icon: <Users size={20} />, label: 'Team', path: '/team' },
    { icon: <Bell size={20} />, label: 'Notifications', path: '/notifications' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside 
      className={cn(styles.sidebar, !isEffectiveOpen && styles.closed)}
      onMouseEnter={() => !isOpen && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoBox}>L</div>
          {isEffectiveOpen && <span className={styles.logoText}>Lazcore</span>}
        </div>
        <button onClick={toggle} className={styles.toggleBtn}>
          <ChevronLeft size={18} style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: '0.3s' }} />
        </button>
      </div>

      <nav className={styles.nav}>
        <div className={styles.group}>
          {isEffectiveOpen && <span className={styles.groupTitle}>MAIN MENU</span>}
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                styles.navLink, 
                isActive && styles.active,
                !isEffectiveOpen && styles.navLinkClosed
              )}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {isEffectiveOpen && <span className={styles.navLabel}>{item.label}</span>}
            </NavLink>
          ))}
        </div>

        <div className={styles.group} style={{ marginTop: 'auto' }}>
          <NavLink to="/support" className={cn(styles.navLink, !isEffectiveOpen && styles.navLinkClosed)}>
            <span className={styles.navIcon}><HelpCircle size={20} /></span>
            {isEffectiveOpen && <span className={styles.navLabel}>Support</span>}
          </NavLink>
          <button onClick={logout} className={cn(styles.navLink, styles.logout, !isEffectiveOpen && styles.navLinkClosed)}>
            <span className={styles.navIcon}><LogOut size={20} /></span>
            {isEffectiveOpen && <span className={styles.navLabel}>Logout</span>}
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
