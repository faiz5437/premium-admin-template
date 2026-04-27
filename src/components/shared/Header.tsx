import React from 'react';
import { Menu, Search, Bell, User } from 'lucide-react';
import styles from './Header.module.css';
import { useAuthStore } from '../../store/authStore';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const user = useAuthStore((state) => state.user);

  return (
    <header className={styles.header}>
      <button onClick={toggleSidebar} className={styles.menuBtn}>
        <Menu size={20} />
      </button>

      <div className={styles.search}>
        <Search size={18} className={styles.searchIcon} />
        <input type="text" placeholder="Search anything..." className={styles.searchInput} />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn}>
          <Bell size={20} />
          <span className={styles.badge} />
        </button>
        
        <div className={styles.profile}>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name || 'Admin'}</span>
            <span className={styles.userRole}>{user?.role || 'Developer'}</span>
          </div>
          <div className={styles.avatar}>
            {user?.avatar ? (
              <img src={user.avatar} alt="Avatar" />
            ) : (
              <User size={20} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
