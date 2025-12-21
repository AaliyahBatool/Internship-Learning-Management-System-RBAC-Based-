import { useState } from 'react';
import Login from './auth/Login';
import Register from './auth/Register';
import StudentDashboard from './dashboards/StudentDashboard';
import MentorDashboard from './dashboards/MentorDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

export default function App() {
  const [role, setRole] = useState<string | null>(null);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  console.log('CURRENT ROLE:', role);

  if (!role) {
    return (
      <div>
        {mode === 'login' ? (
          <>
            <Login onLogin={(r: string) => setRole(r)} />
            <p>
              Don’t have an account?{' '}
              <button onClick={() => setMode('register')}>Register</button>
            </p>
          </>
        ) : (
          <>
            <Register />
            <p>
              Already have an account?{' '}
              <button onClick={() => setMode('login')}>Login</button>
            </p>
          </>
        )}
      </div>
    );
  }

  if (role === 'student') return <StudentDashboard />;
  if (role === 'mentor') return <MentorDashboard />;
  if (role === 'admin') return <AdminDashboard />;

  // 🚨 Safety net
  return <div>Unknown role: {role}</div>;
}
