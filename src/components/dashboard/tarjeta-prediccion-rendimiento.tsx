'use client';
import { useState, useTransition, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, RefreshCw } from 'lucide-react';
import { obtenerPrediccionRendimiento } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import type { Estudiante } from '@/lib/datos';
import type { PrediccionRendimientoOutput } from '@/ai/flows/prediccion-rendimiento';
import { Badge } from '@/components/ui/badge';

interface TarjetaPrediccionRendimientoProps {
  estudiante: Estudiante;
}

const varianteRiesgoMapa: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  Bajo: 'default',
  Medio: 'secondary',
  Alto: 'destructive',
};

export function TarjetaPrediccionRendimiento({ estudiante }: TarjetaPrediccionRendimientoProps) {
  const [prediccion, setPrediccion] = useState<PrediccionRendimientoOutput | null>(null);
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
                {prediccion.areasParaMejorar.map((area, i) => <li key={i}>{area}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Intervenciones Sugeridas:</h4>
              <ul className="list-disc pl-5 text-muted-foreground">
                {prediccion.intervencionesSugeridas.map((intervencion, i) => <li key={i}>{intervencion}</li>)}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
