import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('access') || null);

  const onLogin = (access) => {
    setToken(access);
    localStorage.setItem('access', access);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('access');
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={onLogin} />} />
      <Route path="/" element={token ? <Dashboard token={token} onLogout={logout} /> : <Navigate to="/login" />} />
    </Routes>
  );
}
