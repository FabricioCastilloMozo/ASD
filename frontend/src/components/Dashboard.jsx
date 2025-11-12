import React, { useEffect, useState } from 'react';
import { getUser, upsertUser } from '../services/api';

export default function Dashboard({ token, onLogout }) {
  const [user, setUser] = useState(null);
  const [uid, setUid] = useState(localStorage.getItem('uid') || '');

  useEffect(() => {
    if (uid) {
      getUser(uid, token).then(u => setUser(u)).catch(()=>setUser(null));
    }
  }, [uid, token]);

  async function handleSave() {
    const payload = {
      uid: uid || undefined,
      email: user?.email || '',
      displayName: user?.displayName || '',
      role: user?.role || 'estudiante'
    };
    const saved = await upsertUser(payload, token);
    alert('Usuario guardado');
    setUser(saved);
    if (saved?.uid) {
      setUid(saved.uid);
      localStorage.setItem('uid', saved.uid);
    }
  }

  return (
    <div style={{padding: 24}}>
      <button onClick={onLogout} style={{float: 'right'}}>Cerrar sesión</button>
      <h1>Dashboard</h1>

      <div style={{marginBottom: 12}}>
        <label>UID (para buscar usuario): </label>
        <input value={uid} onChange={e=>setUid(e.target.value)} style={{marginLeft: 8}} />
        <button onClick={()=>localStorage.setItem('uid', uid)} style={{marginLeft: 8}}>Usar UID</button>
      </div>

      {!user && <div>No se encontró usuario. Puedes crear/guardar uno.</div>}

      {user && (
        <div>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Nombre:</b> {user.displayName}</p>
          <p><b>Rol:</b> {user.role}</p>
        </div>
      )}

      <button onClick={handleSave} style={{marginTop: 12}}>Guardar Usuario</button>
    </div>
  );
}
