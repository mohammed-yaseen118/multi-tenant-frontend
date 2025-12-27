// import React, { useEffect, useState } from 'react';
// import api from '../api';

// import { useNavigate } from 'react-router-dom';

// function Dashboard() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const res = await api.get('/auth/me');
//         setUser(res.data.user);
//       } catch (err) {
//         navigate('/login');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchUser();
//   }, [navigate]);

//   const handleLogout = async () => {
//     try {
//       await api.post('/auth/logout');
//       navigate('/login');
//     } catch (err) {
//       console.error('Logout error:', err);
//     }
//   };

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
//         <p><strong>User ID:</strong> {user.userId}</p>
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Mobile:</strong> {user.mobile}</p>
//       </div>
//       <button 
//         onClick={handleLogout}
//         style={{ padding: '0.5rem 1rem', background: '#ff4444', color: 'white', border: 'none' }}
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

// export default Dashboard;



import React, { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } catch {
        navigate('/login');
      }
    };
    loadUser();
  }, [navigate]);

  const handleLogout = async () => {
    await api.post('/auth/logout');
    navigate('/login');
  };

  if (!user) return <p style={{ color: '#e5e7eb' }}>Loading...</p>;

  return (
    <div className="dashboard-card">
      <div className="dashboard-header">
        <div>
          <h2 className="auth-title" style={{ marginBottom: 0 }}>Dashboard</h2>
          <p className="auth-subtitle" style={{ marginBottom: 0 }}>
            Logged in as {user.email}
          </p>
        </div>
        <span className="tag">Active session</span>
      </div>

      <div className="field-row">
        <span className="field-label">User ID: </span>
        <span className="field-value">{user.userId}</span>
      </div>
      <div className="field-row">
        <span className="field-label">Email: </span>
        <span className="field-value">{user.email}</span>
      </div>
      <div className="field-row">
        <span className="field-label">Mobile: </span>
        <span className="field-value">{user.mobile}</span>
      </div>

      <button className="btn-danger" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
