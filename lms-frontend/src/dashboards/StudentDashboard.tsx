import { useEffect, useState } from 'react';
import { apiFetch } from '../api/api';

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    apiFetch('/students/courses').then(setCourses);
    apiFetch('/students/certificates').then(setCerts);
  }, []);

  return (
    <div>
      <h2>Student Dashboard</h2>

      <h3>My Courses</h3>
      {courses.map((c: any) => (
        <div key={c.courseId}>{c.title}</div>
      ))}

      <h3>My Certificates</h3>
      {certs.map((c: any) => (
        <div key={c.certificateId}>
          {c.course} (v{c.version})
          <a href={`http://localhost:3000/api/certificates/${c.certificateId}/pdf`}>
            Download PDF
          </a>
        </div>
      ))}
    </div>
  );
}
