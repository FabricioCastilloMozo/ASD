'use client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Estudiante } from '@/lib/datos';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TarjetaListaEstudiantesProps {
  estudiantes: Estudiante[];
  selectedStudentId: string;
  onSelectStudent: (estudiante: Estudiante) => void;
}

export function TarjetaListaEstudiantes({ estudiantes, selectedStudentId, onSelectStudent }: TarjetaListaEstudiantesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lista de Estudiantes</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px]">
          <ul className="space-y-1 pr-4">
            {estudiantes.map((estudiante) => {
              const avatar = PlaceHolderImages.find(p => p.id === estudiante.idAvatar);
              return (
              <li key={estudiante.id}>
                <button
                  onClick={() => onSelectStudent(estudiante)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-lg p-2 text-left transition-colors",
                    selectedStudentId === estudiante.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                  )}
                  aria-pressed={selectedStudentId === estudiante.id}
                >
                  <Avatar>
                    <AvatarImage src={avatar?.imageUrl} alt={estudiante.nombre} data-ai-hint={avatar?.imageHint}/>
                    <AvatarFallback>{estudiante.nombre.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 truncate">
                    <p className="font-semibold">{estudiante.nombre}</p>
                    <p className={cn("text-sm", selectedStudentId === estudiante.id ? "text-primary-foreground/80" : "text-muted-foreground")}>
                      Promedio: {Math.round((estudiante.rendimiento.oral + estudiante.rendimiento.escritura + estudiante.rendimiento.lectura) / 3)}
                    </p>
                  </div>
                </button>
              </li>
            )})}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
