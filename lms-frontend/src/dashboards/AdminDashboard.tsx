import { useEffect, useState } from 'react';
import { apiFetch } from '../api/api';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const approveMentor = async (id: string) => {
    await apiFetch(`/admin/mentors/${id}/approve`, { method: 'PATCH' });
    alert('Mentor approved');
  };

  useEffect(() => {
    apiFetch('/admin/users').then(setUsers);
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {users.map((u: any) => (
        <div key={u._id}>
          {u.email} — {u.role}
          {u.role === 'mentor' && !u.isApproved && (
            <button onClick={() => approveMentor(u._id)}>Approve</button>
          )}
        </div>
      ))}
    </div>
  );
}
