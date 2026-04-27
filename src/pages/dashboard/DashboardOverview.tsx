import React from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { cn } from '../../utils/cn';
import styles from './DashboardOverview.module.css';
import DataTable from '../../components/ui/DataTable';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
];

const userData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Pending' },
  { id: 3, name: 'Robert Brown', email: 'robert@example.com', role: 'Viewer', status: 'Active' },
  { id: 4, name: 'Alice Wilson', email: 'alice@example.com', role: 'Admin', status: 'Inactive' },
];

const DashboardOverview: React.FC = () => {
  const stats = [
    { label: 'Total Revenue', value: '$124,592', icon: <DollarSign size={20} />, color: 'var(--primary)', trend: '+12.5%', isUp: true },
    { label: 'Active Users', value: '14,292', icon: <Users size={20} />, color: 'var(--secondary)', trend: '+3.2%', isUp: true },
    { label: 'New Signups', value: '+423', icon: <TrendingUp size={20} />, color: 'var(--success)', trend: '+18.1%', isUp: true },
    { label: 'Avg. Engagement', value: '64%', icon: <Activity size={20} />, color: 'var(--accent)', trend: '-2.4%', isUp: false },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard Overview</h1>
          <p className={styles.subtitle}>Welcome back! Here's what's happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className={styles.exportBtn}>Today</button>
          <button className={styles.exportBtn} style={{ background: 'var(--primary)', border: 'none', color: 'white' }}>Download Report</button>
        </div>
      </header>

      <div className={styles.grid}>
        {stats.map((stat, i) => (
          <div key={i} className={cn(styles.card)}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox} style={{ border: '1px solid black', color: 'black' }}>
                {stat.icon}
              </div>
              <div className={cn(styles.trendBadge, stat.isUp ? styles.positive : styles.negative)} style={{ border: '1px solid black', background: stat.isUp ? 'black' : 'transparent', color: stat.isUp ? 'white' : 'black' }}>
                {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statValue}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.mainGrid}>
        <div className={cn(styles.chartCard, 'glass')}>
          <div className={styles.cardTitleBox}>
            <h3 className={styles.sectionTitle}>Revenue Growth</h3>
            <button className={styles.iconBtn}><MoreVertical size={18} /></button>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#000000', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #000000', borderRadius: '0' }}
                  itemStyle={{ color: '#000000' }}
                />
                <Area type="monotone" dataKey="value" stroke="#000000" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={cn(styles.chartCard)}>
          <div className={styles.cardTitleBox}>
            <h3 className={styles.sectionTitle}>User Activities</h3>
            <button className={styles.iconBtn}><MoreVertical size={18} /></button>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#000000', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #000000', borderRadius: '0' }}
                  cursor={{fill: 'rgba(0,0,0,0.05)'}}
                />
                <Bar dataKey="value" fill="#000000" radius={[0, 0, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={cn(styles.tableCard, 'glass')}>
        <div className={styles.cardTitleBox} style={{ padding: '1.5rem' }}>
          <h3 className={styles.sectionTitle}>Recent Users</h3>
          <button className={styles.exportBtn} style={{ fontSize: '0.8125rem' }}>View All</button>
        </div>
        <DataTable
          data={userData}
          columns={[
            { header: 'User', accessor: (u) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
                  {u.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{u.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</div>
                </div>
              </div>
            )},
            { header: 'Role', accessor: 'role' },
            { header: 'Status', accessor: (u) => (
              <span className={cn(styles.statusBadge, styles[u.status.toLowerCase()])}>
                {u.status}
              </span>
            )},
            { header: 'Action', accessor: () => (
              <button style={{ color: 'var(--text-muted)' }}><MoreVertical size={16} /></button>
            ), className: styles.textRight },
          ]}
        />
      </div>
    </div>
  );
};


export default DashboardOverview;
