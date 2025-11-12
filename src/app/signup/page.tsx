'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function SignupPage() {
  const [correoElectronico, setCorreoElectronico] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rol, setRol] = useState<'estudiante' | 'profesor' | ''>('');
  const [pendiente, setPendiente] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const manejarRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rol) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Por favor, selecciona un rol.',
      });
      return;
    }
    setPendiente(true);
    try {
      const credencialUsuario = await createUserWithEmailAndPassword(auth, correoElectronico, contrasena);
      const usuario = credencialUsuario.user;

      const datosUsuario = {
        id: usuario.uid,
        correoElectronico: usuario.email,
        nombres,
        apellidos,
        rol,
        nombreUsuario: correoElectronico.split('@')[0],
      };

      const docRef = doc(firestore, 'usuarios', usuario.uid);
      
      await setDoc(docRef, datosUsuario);
      
      router.push('/');

    } catch (error: any) {
      console.error("Error durante el registro o la creación del documento:", error);
      
      if (error.code && error.code.startsWith('auth/')) {
         toast({
          variant: 'destructive',
          title: 'Error al registrarse',
          description: error.message,
        });
      } else {
        const permissionError = new FirestorePermissionError({
            path: `usuarios/${auth.currentUser?.uid || 'desconocido'}`,
            operation: 'create',
            requestResourceData: {
              id: auth.currentUser?.uid,
              rol: rol
            },
          });
        errorEmitter.emit('permission-error', permissionError);
         toast({
            variant: 'destructive',
            title: 'Error de base de datos',
            description: 'No se pudo guardar la información del usuario.',
          });
      }
      setPendiente(false);
    } 
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">Regístrate</CardTitle>
          <CardDescription>Ingresa tu información para crear una cuenta.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={manejarRegistro} className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="nombres">Nombre</Label>
                <Input id="nombres" placeholder="Max" required value={nombres} onChange={(e) => setNombres(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="apellidos">Apellido</Label>
                <Input id="apellidos" placeholder="Robinson" required value={apellidos} onChange={(e) => setApellidos(e.target.value)} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="nombre@ejemplo.com"
                required
                value={correoElectronico}
                onChange={(e) => setCorreoElectronico(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" required value={contrasena} onChange={(e) => setContrasena(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="rol">Rol</Label>
              <Select onValueChange={(value) => setRol(value as any)} value={rol}>
                <SelectTrigger id="rol">
                  <SelectValue placeholder="Selecciona tu rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estudiante">Estudiante</SelectItem>
                  <SelectItem value="profesor">Profesor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={pendiente}>
              {pendiente ? 'Creando cuenta...' : 'Crear una cuenta'}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            ¿Ya tienes una cuenta?{' '}
            <Link href="/login" className="underline">
              Iniciar sesión
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
