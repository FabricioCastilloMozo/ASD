'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { PanelEstudiante } from '@/components/panel-estudiante';
import { PanelProfesor } from '@/components/panel-profesor';
import { EncabezadoPanel } from '@/components/encabezado-panel';

export default function Home() {
  const { user: usuario, isUserLoading: cargandoUsuario } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [rol, setRol] = useState<string | null>(null);
  const [cargandoRol, setCargandoRol] = useState(true);

  useEffect(() => {
    if (!cargandoUsuario && !usuario) {
      router.push('/login');
    } else if (usuario && firestore) {
      const obtenerRolUsuario = async () => {
        const docRefUsuario = doc(firestore, 'usuarios', usuario.uid);
        const docUsuario = await getDoc(docRefUsuario);
        if (docUsuario.exists()) {
          setRol(docUsuario.data().rol);
        } else {
          console.error("Documento de usuario no encontrado");
          // Este es un caso problemático, el documento debería existir.
          // Forzar cierre de sesión para intentar de nuevo.
          // Idealmente, aquí se podría tener una página de error o un reintento.
          router.push('/login'); 
        }
        setCargandoRol(false);
      };
      obtenerRolUsuario();
    }
  }, [usuario, cargandoUsuario, router, firestore]);

  if (cargandoUsuario || cargandoRol) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <EncabezadoPanel />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {rol === 'estudiante' && <PanelEstudiante />}
        {rol === 'profesor' && <PanelProfesor />}
      </main>
    </div>
  );
}
