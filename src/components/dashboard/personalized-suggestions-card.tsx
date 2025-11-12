'use client';
import { useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';
import { obtenerSugerenciasPersonalizadas } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

interface PersonalizedSuggestionsCardProps {
  nombreEstudiante: string;
  debilidades: string;
  estiloAprendizaje: string;
}

export function PersonalizedSuggestionsCard({ nombreEstudiante, debilidades, estiloAprendizaje }: PersonalizedSuggestionsCardProps) {
  const [suggestions, setSuggestions] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleGetSuggestions = () => {
    startTransition(async () => {
      setError('');
      setSuggestions('');
      const result = await obtenerSugerenciasPersonalizadas({ nombreEstudiante, debilidades, estiloAprendizaje });
      if (result.success && result.data) {
        setSuggestions(result.data.sugerencias);
      } else {
        setError(result.error || 'Ocurrió un error desconocido.');
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          Sugerencias Personalizadas (IA)
        </CardTitle>
        <CardDescription>Obtén recomendaciones de estudio generadas por IA para mejorar tus puntos débiles.</CardDescription>
      </CardHeader>
      <CardContent>
        {!suggestions && !isPending && !error && (
          <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-8 text-center">
            <p className="text-sm text-muted-foreground">Haz clic para que la IA genere un plan de estudio para ti.</p>
            <Button onClick={handleGetSuggestions} disabled={isPending}>
              {isPending ? 'Generando...' : 'Generar Sugerencias'}
            </Button>
          </div>
        )}
        {isPending && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
            <Button onClick={handleGetSuggestions} variant="link" className="mt-2 text-destructive-foreground">Intentar de nuevo</Button>
          </Alert>
        )}
        {suggestions && (
          <div className="space-y-2 rounded-lg border bg-muted/30 p-4 text-sm">
            <h4 className="font-semibold">Plan de Estudio Sugerido:</h4>
            <ul className="list-disc space-y-1 pl-5">
              {suggestions.split('- ').filter(s => s.trim() !== '').map((suggestion, index) => (
                <li key={index}>{suggestion.trim().replace(/\.$/, '')}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
