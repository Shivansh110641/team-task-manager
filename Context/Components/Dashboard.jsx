import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, token, logout } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return navigate('/');
    fetch('http://localhost:5000/api/projects', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setProjects(Array.isArray(data) ? data : []));
  }, [token, navigate]);

  return (
    <div className="p-8">
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
        <button onClick={() => { logout(); navigate('/'); }} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>
      {user?.role === 'ADMIN' && <button className="bg-blue-600 text-white px-4 py-2 rounded mb-6">+ Create Project</button>}
      <div className="grid grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.id} className="p-4 border rounded shadow">
            <h2 className="font-bold">{p.name}</h2>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}