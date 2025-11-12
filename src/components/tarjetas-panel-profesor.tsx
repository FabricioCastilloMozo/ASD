'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, RefreshCw } from 'lucide-react';
import { obtenerPrediccionRendimiento } from '@/app/acciones';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/imagenes-placeholder';
import type { Estudiante } from '@/lib/datos';
import { cn } from '@/lib/utils';
import { useState, useTransition, useEffect } from 'react';

// --- TarjetaBienvenida (Reutilizada de estudiante) ---
export { TarjetaBienvenida } from './tarjetas-panel-estudiante';

// --- TarjetaPrediccionRendimiento ---

interface TarjetaPrediccionRendimientoProps {
  estudiante: Estudiante;
}

const varianteRiesgoMapa: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  Bajo: 'default',
  Medio: 'secondary',
  Alto: 'destructive',
};

export function TarjetaPrediccionRendimiento({ estudiante }: TarjetaPrediccionRendimientoProps) {
  const [prediccion, setPrediccion] = useState<any | null>(null);
  const [error, setError] = useState('');
  const [pendiente, startTransition] = useTransition();

  const manejarObtenerPrediccion = () => {
    startTransition(async () => {
      setError('');
      setPrediccion(null);
      const result = await obtenerPrediccionRendimiento({ 
        idEstudiante: estudiante.id,
        datosHistoricos: estudiante.datosHistoricos,
        calificacionesActuales: estudiante.calificacionesActuales,
      });
      if (result.success && result.data) {
        setPrediccion(result.data);
      } else {
        setError(result.error || 'Ocurrió un error desconocido.');
      }
    });
  };
  
  useEffect(() => {
    manejarObtenerPrediccion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estudiante]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="text-primary" />
            Predicción de Rendimiento (IA)
          </div>
          <Button onClick={manejarObtenerPrediccion} disabled={pendiente} size="sm" variant="outline">
            <RefreshCw className={`mr-2 h-4 w-4 ${pendiente ? 'animate-spin' : ''}`} />
            {pendiente ? 'Analizando...' : 'Re-analizar'}
          </Button>
        </CardTitle>
        <CardDescription>Análisis predictivo para {estudiante.nombre} basado en su historial.</CardDescription>
      </CardHeader>
      <CardContent>
        {pendiente && (
          <div className="space-y-4">
            <Skeleton className="h-6 w-1/2" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {prediccion && (
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold">Nivel de Competencia Previsto:</h4>
              <p className="text-muted-foreground">{prediccion.nivelCompetenciaPrevisto}</p>
            </div>
            <div>
              <h4 className="font-semibold">Evaluación de Riesgo:</h4>
              <Badge variant={varianteRiesgoMapa[prediccion.evaluacionRiesgo] || 'default'}>{prediccion.evaluacionRiesgo}</Badge>
            </div>
            <div>
              <h4 className="font-semibold">Áreas a Mejorar:</h4>
              <ul className="list-disc pl-5 text-muted-foreground">
                {prediccion.areasParaMejorar.map((area: string, i: number) => <li key={i}>{area}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Intervenciones Sugeridas:</h4>
              <ul className="list-disc pl-5 text-muted-foreground">
                {prediccion.intervencionesSugeridas.map((intervencion: string, i: number) => <li key={i}>{intervencion}</li>)}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


// --- TarjetaResumenRendimientoClase ---

const chartConfigResumen = {
  prom: { label: "Promedio de Clase" },
  oral: { label: 'Oral', color: 'hsl(var(--chart-1))' },
  escritura: { label: 'Escritura', color: 'hsl(var(--chart-2))' },
  lectura: { label: 'Lectura', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;

export function TarjetaResumenRendimientoClase({ estudiantes }: { estudiantes: Estudiante[] }) {
    if (!estudiantes || estudiantes.length === 0) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>Rendimiento General de la Clase</CardTitle>
            <CardDescription>No hay datos de estudiantes para mostrar.</CardDescription>
          </CardHeader>
          <CardContent className="flex h-[250px] items-center justify-center">
            <p className="text-muted-foreground">Sin datos</p>
          </CardContent>
        </Card>
      );
    }

    const totalEstudiantes = estudiantes.length;
    const promOral = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.oral, 0) / totalEstudiantes);
    const promEscritura = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.escritura, 0) / totalEstudiantes);
    const promLectura = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.lectura, 0) / totalEstudiantes);

    const chartData = [
        { competencia: 'Oral', prom: promOral, key: 'oral' },
        { competencia: 'Escritura', prom: promEscritura, key: 'escritura' },
        { competencia: 'Lectura', prom: promLectura, key: 'lectura' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Rendimiento General de la Clase</CardTitle>
                <CardDescription>Promedio de la clase en cada competencia.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfigResumen} className="h-[250px] w-full">
                    <BarChart data={chartData} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="competencia"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis domain={[0, 20]}/>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="prom" name="Promedio" radius={8}>
                          {chartData.map((entry) => (
                            <Cell key={`cell-${entry.key}`} fill={chartConfigResumen[entry.key as 'oral'|'escritura'|'lectura'].color} />
                          ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}

// --- TarjetaListaEstudiantes ---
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
