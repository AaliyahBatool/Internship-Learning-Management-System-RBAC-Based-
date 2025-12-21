import { useState } from 'react';
import { apiFetch } from '../api/api';

export default function VerifyCertificate() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<any>(null);

  const verify = async () => {
    const res = await apiFetch(`/certificates/verify/${code}`);
    setResult(res);
  };

  return (
    <div>
      <h2>Verify Certificate</h2>
      <input placeholder="Verification Code" onChange={e => setCode(e.target.value)} />
      <button onClick={verify}>Verify</button>

      {result && (
        <div>
          <p>Student: {result.student}</p>
          <p>Course: {result.course}</p>
          <p>Issued By: {result.issuedBy}</p>
        </div>
      )}
    </div>
  );
}