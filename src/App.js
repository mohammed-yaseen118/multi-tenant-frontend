// import React from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import Register from './pages/Register';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import './App.css';

// function App() {
//   return (
//     <BrowserRouter>
//       <nav style={{ padding: '1rem', background: '#f0f0f0' }}>
//         <Link to="/register" style={{ marginRight: '1rem' }}>Register</Link>
//         <Link to="/login">Login</Link>
//       </nav>
//       <div style={{ padding: '2rem' }}>
//         <Routes>
//           <Route path="/register" element={<Register />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/" element={<Login />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <header className="topbar">
          <div className="brand">Multi‑Tenant Auth</div>
          <nav className="nav-links">
            <NavLink to="/login" className="nav-link">Login</NavLink>
            <NavLink to="/register" className="nav-link nav-primary">Register</NavLink>
          </nav>
        </header>

        <main className="main-area">
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
