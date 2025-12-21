import { useEffect, useState } from 'react';
import { apiFetch } from '../api/api';

export default function MentorDashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    apiFetch('/mentors/courses').then(setCourses);
  }, []);

  return (
    <div>
      <h2>Mentor Dashboard</h2>
      {courses.map((c: any) => (
        <div key={c.courseId}>
          {c.title} (v{c.version})
        </div>
      ))}
    </div>
  );
}
