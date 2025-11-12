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

interface PerformancePredictionCardProps {
  estudiante: Estudiante;
}

const riskVariantMap: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  Bajo: 'default',
  Medio: 'secondary',
  Alto: 'destructive',
};

export function PerformancePredictionCard({ estudiante }: PerformancePredictionCardProps) {
  const [prediction, setPrediction] = useState<PrediccionRendimientoOutput | null>(null);
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleGetPrediction = () => {
    startTransition(async () => {
      setError('');
      setPrediction(null);
      const result = await obtenerPrediccionRendimiento({ 
        idEstudiante: estudiante.id,
        datosHistoricos: estudiante.datosHistoricos,
        calificacionesActuales: estudiante.calificacionesActuales,
      });
      if (result.success && result.data) {
        setPrediction(result.data);
      } else {
        setError(result.error || 'Ocurrió un error desconocido.');
      }
    });
  };
  
  useEffect(() => {
    handleGetPrediction();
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
          <Button onClick={handleGetPrediction} disabled={isPending} size="sm" variant="outline">
            <RefreshCw className={`mr-2 h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
            {isPending ? 'Analizando...' : 'Re-analizar'}
          </Button>
        </CardTitle>
        <CardDescription>Análisis predictivo para {estudiante.nombre} basado en su historial.</CardDescription>
      </CardHeader>
      <CardContent>
        {isPending && (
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
        {prediction && (
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold">Nivel de Competencia Previsto:</h4>
              <p className="text-muted-foreground">{prediction.nivelCompetenciaPrevisto}</p>
            </div>
            <div>
              <h4 className="font-semibold">Evaluación de Riesgo:</h4>
              <Badge variant={riskVariantMap[prediction.evaluacionRiesgo] || 'default'}>{prediction.evaluacionRiesgo}</Badge>
            </div>
            <div>
              <h4 className="font-semibold">Áreas a Mejorar:</h4>
              <ul className="list-disc pl-5 text-muted-foreground">
                {prediction.areasParaMejorar.map((area, i) => <li key={i}>{area}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Intervenciones Sugeridas:</h4>
              <ul className="list-disc pl-5 text-muted-foreground">
                {prediction.intervencionesSugeridas.map((intervention, i) => <li key={i}>{intervention}</li>)}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
