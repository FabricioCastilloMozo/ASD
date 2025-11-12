import React, { useState } from 'react';
import { login, createTestUser } from '../services/api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister(e) {
    e.preventDefault();
    try {
      await createTestUser(email, password);
      alert('Usuario Django creado. Ahora inicie sesión.');
    } catch (err) {
      console.error(err);
      alert('Error creando usuario (revisa consola).');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await login(email, password);
      onLogin(data.access);
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width: '100%', padding: 8, marginBottom: 8}} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width: '100%', padding: 8, marginBottom: 8}} />
        <button type="submit" style={{padding: '8px 16px'}}>Entrar</button>
      </form>

      <hr style={{margin: '1rem 0'}} />

      <h3>Registrar (dev)</h3>
      <form onSubmit={handleRegister}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width: '100%', padding: 8, marginBottom: 8}} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width: '100%', padding: 8, marginBottom: 8}} />
        <button type="submit" style={{padding: '8px 16px'}}>Crear cuenta</button>
      </form>
    </div>
  );
}
