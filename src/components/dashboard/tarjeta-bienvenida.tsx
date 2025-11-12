import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function TarjetaBienvenida({ nombre, mensaje }: { nombre: string; mensaje: string; }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">¡Bienvenido/a de nuevo, {nombre}!</CardTitle>
        <CardDescription>{mensaje}</CardDescription>
      </CardHeader>
    </Card>
  );
}
