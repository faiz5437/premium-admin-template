import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './AuthLayout.module.css';
import { cn } from '../utils/cn';

const AuthLayout: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.container}>
        <div className={cn(styles.card, 'glass')}>
          <div className={styles.content}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};


export default AuthLayout;
