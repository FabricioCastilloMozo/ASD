import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import type { Estudiante } from '@/lib/datos';
import { ScrollArea } from '../ui/scroll-area';

export function TarjetaListaTareas({ tareas }: { tareas: Estudiante['tareas'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tareas Pendientes</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-40">
          <ul className="space-y-4">
            {tareas.map((tarea) => (
              <li key={tarea.id} className="flex items-start gap-4">
                <Checkbox id={tarea.id} checked={tarea.completada} className="mt-1" />
                <div className="grid gap-1.5">
                  <label htmlFor={tarea.id} className={`font-medium ${tarea.completada ? 'line-through text-muted-foreground' : ''}`}>
                    {tarea.titulo}
                  </label>
                  {!tarea.completada && <Badge variant="outline">Vence en {tarea.fechaVencimiento}</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
